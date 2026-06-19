/* eslint-disable react-hooks/immutability */
import { useCallback, useEffect, useRef, useState } from 'react';
import { synthesizeSpeech, transcribeAudio } from './api';

interface UseVoiceOpts {
  language: string;
  onTranscript: (text: string) => void;
  /** Voice-Activity-Detection: auto-stop recording after sustained silence. */
  autoStop?: boolean;
  /** Silence duration (ms) before auto-stop. Default 1500. */
  silenceMs?: number;
  /** Maximum single recording length (ms). Default 30 000. */
  maxMs?: number;
  onSpeakingEnd?: () => void;
}

type RecordingState = 'idle' | 'recording' | 'processing';

export function useVoice({
  language,
  onTranscript,
  autoStop = false,
  silenceMs = 1500,
  maxMs = 30000,
  onSpeakingEnd,
}: UseVoiceOpts) {
  const [state, setState] = useState<RecordingState>('idle');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  /** Live mic input level 0..1 — useful for waveform visualisation. */
  const [level, setLevel] = useState(0);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // VAD refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const vadRafRef = useRef<number | null>(null);
  const speechDetectedRef = useRef(false);
  const lastSpeechAtRef = useRef<number>(0);
  const startedAtRef = useRef<number>(0);
  /** When false → STT is suppressed after stop (used for cancel). */
  const shouldTranscribeRef = useRef(true);

  const stopTracks = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  const teardownVad = () => {
    if (vadRafRef.current != null) {
      cancelAnimationFrame(vadRafRef.current);
      vadRafRef.current = null;
    }
    if (analyserRef.current) {
      try { analyserRef.current.disconnect(); } catch { /* ignore */ }
      analyserRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => undefined);
    }
    audioCtxRef.current = null;
    setLevel(0);
  };

  const startRecording = useCallback(async () => {
    setVoiceError(null);
    if (state !== 'idle') return;
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setVoiceError('Microphone access is not available in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      streamRef.current = stream;

      const mime = pickMimeType();
      const recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      chunksRef.current = [];
      shouldTranscribeRef.current = true;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        teardownVad();
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        stopTracks();

        if (!shouldTranscribeRef.current || blob.size < 600) {
          setState('idle');
          return;
        }

        setState('processing');
        try {
          const { transcript } = await transcribeAudio(blob, language);
          if (transcript.trim()) onTranscript(transcript.trim());
          else setVoiceError("I couldn't catch that — please try again.");
        } catch (err) {
          setVoiceError((err as Error).message || 'Transcription failed');
        } finally {
          setState('idle');
        }
      };

      recorder.start(150);
      recorderRef.current = recorder;
      setState('recording');
      startedAtRef.current = performance.now();
      speechDetectedRef.current = false;
      lastSpeechAtRef.current = performance.now();

      if (autoStop) startVad(stream, silenceMs, maxMs, () => {
        if (recorderRef.current && recorderRef.current.state !== 'inactive') {
          recorderRef.current.stop();
          recorderRef.current = null;
        }
      });
    } catch (err) {
      setVoiceError((err as Error).message || 'Could not access the microphone');
      setState('idle');
    }
  }, [autoStop, language, maxMs, onTranscript, silenceMs, state]);

  /** Set up Web-Audio analyser and poll the input level. */
  const startVad = (
    stream: MediaStream,
    silenceDurationMs: number,
    maxDurationMs: number,
    onAutoStop: () => void,
  ) => {
    try {
      const AC: typeof AudioContext =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AC();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.6;
      source.connect(analyser);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;

      const buf = new Uint8Array(analyser.fftSize);
      // ~0.025 in 0..1 is a calm room; speech easily exceeds 0.08.
      const SPEECH_THRESHOLD = 0.04;

      const tick = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteTimeDomainData(buf);
        let sumSq = 0;
        for (let i = 0; i < buf.length; i++) {
          const v = (buf[i] - 128) / 128;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / buf.length);
        setLevel(rms);

        const now = performance.now();
        if (rms > SPEECH_THRESHOLD) {
          speechDetectedRef.current = true;
          lastSpeechAtRef.current = now;
        }

        const elapsed = now - startedAtRef.current;
        const silentFor = now - lastSpeechAtRef.current;

        // Auto-stop if the user has spoken and then gone silent long enough.
        if (speechDetectedRef.current && silentFor > silenceDurationMs) {
          onAutoStop();
          return;
        }
        // Hard cap — also stop if no speech ever started after ~6s.
        if (!speechDetectedRef.current && elapsed > 6000) {
          shouldTranscribeRef.current = false;
          onAutoStop();
          return;
        }
        if (elapsed > maxDurationMs) {
          onAutoStop();
          return;
        }
        vadRafRef.current = requestAnimationFrame(tick);
      };
      vadRafRef.current = requestAnimationFrame(tick);
    } catch (err) {
      // VAD is best-effort; fall back to manual stop on failure.
      setVoiceError(
        (err as Error).message
          ? `VAD unavailable: ${(err as Error).message}`
          : 'VAD unavailable',
      );
    }
  };

  const stopRecording = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') rec.stop();
    recorderRef.current = null;
  }, []);

  const cancelRecording = useCallback(() => {
    shouldTranscribeRef.current = false;
    stopRecording();
    stopTracks();
    teardownVad();
    chunksRef.current = [];
    setState('idle');
  }, [stopRecording]);

  const speak = useCallback(
    async (text: string) => {
      if (!text.trim()) return;
      try {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
        const url = await synthesizeSpeech(stripMarkdown(text), language);
        const audio = new Audio(url);
        audioRef.current = audio;
        audio.onplay = () => setIsSpeaking(true);
        audio.onended = () => {
          setIsSpeaking(false);
          URL.revokeObjectURL(url);
          onSpeakingEnd?.();
        };
        audio.onerror = () => {
          setIsSpeaking(false);
          URL.revokeObjectURL(url);
        };
        await audio.play();
      } catch (err) {
        setVoiceError((err as Error).message || 'TTS failed');
      }
    },
    [language, onSpeakingEnd],
  );

  const stopSpeaking = useCallback(() => {
    audioRef.current?.pause();
    audioRef.current = null;
    setIsSpeaking(false);
  }, []);

  useEffect(() => () => {
    cancelRecording();
    stopSpeaking();
  }, [cancelRecording, stopSpeaking]);

  return {
    state,
    voiceError,
    isSpeaking,
    level,
    startRecording,
    stopRecording,
    cancelRecording,
    speak,
    stopSpeaking,
  };
}

function pickMimeType(): string | null {
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
  if (typeof MediaRecorder === 'undefined') return null;
  for (const c of candidates) {
    if (MediaRecorder.isTypeSupported(c)) return c;
  }
  return null;
}

function stripMarkdown(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*?([^*]+)\*\*?/g, '$1')
    .replace(/^[#>\-*]\s+/gm, '')
    .replace(/\n{2,}/g, '. ')
    .trim();
}
