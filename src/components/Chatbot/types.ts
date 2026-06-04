export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  streaming?: boolean;
  audioUrl?: string;
}

export interface LanguageOption {
  code: string;        // Sarvam locale e.g. "en-IN"
  label: string;       // English label
  native: string;      // Native script label
  ttsSpeaker?: string; // Optional Bulbul speaker override
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en-IN', label: 'English',  native: 'English' },
  { code: 'hi-IN', label: 'Hindi',    native: 'हिन्दी' },
  { code: 'bn-IN', label: 'Bengali',  native: 'বাংলা' },
  { code: 'mr-IN', label: 'Marathi',  native: 'मराठी' },
  { code: 'gu-IN', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'ta-IN', label: 'Tamil',    native: 'தமிழ்' },
  { code: 'te-IN', label: 'Telugu',   native: 'తెలుగు' },
  { code: 'kn-IN', label: 'Kannada',  native: 'ಕನ್ನಡ' },
  { code: 'ml-IN', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'pa-IN', label: 'Punjabi',  native: 'ਪੰਜਾਬੀ' },
  { code: 'od-IN', label: 'Odia',     native: 'ଓଡ଼ିଆ' },
];
