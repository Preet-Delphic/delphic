/**
 * Generate full-color team portraits for hover (Kie.ai GPT-4o Image API).
 * Usage: node scripts/generate-people-color.mjs
 * Requires KIE_API_KEY in .env
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const peopleDir = path.join(root, 'public/assets/people');

function loadApiKey() {
  const envPath = path.join(root, '.env');
  if (!fs.existsSync(envPath)) throw new Error('Missing .env with KIE_API_KEY');
  const env = fs.readFileSync(envPath, 'utf8');
  const match = env.match(/^\s*KIE_API_KEY\s*=\s*(.+)\s*$/m);
  if (!match) throw new Error('KIE_API_KEY not found in .env');
  return match[1].trim();
}

async function uploadToCatbox(filePath) {
  const buffer = fs.readFileSync(filePath);
  const blob = new Blob([buffer], { type: 'image/jpeg' });
  const form = new FormData();
  form.append('reqtype', 'fileupload');
  form.append('fileToUpload', blob, path.basename(filePath));

  const res = await fetch('https://catbox.moe/user/api.php', { method: 'POST', body: form });
  const text = (await res.text()).trim();
  if (!text.startsWith('https://')) throw new Error(`Catbox upload failed: ${text}`);
  return text;
}

async function createTask(apiKey, imageUrl, index) {
  const res = await fetch('https://api.kie.ai/api/v1/gpt4o-image/generate', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt:
        'Convert this professional corporate portrait to full vibrant natural color photography. ' +
        'Realistic skin tones, colorful clothing, sharp focus, same person same pose and framing, ' +
        'studio quality, photorealistic. No text, no watermark.',
      size: '2:3',
      filesUrl: [imageUrl],
      nVariants: 1,
      isEnhance: false,
    }),
  });

  const json = await res.json();
  if (json.code !== 200 || !json.data?.taskId) {
    throw new Error(`Kie create failed for photo-${index}: ${JSON.stringify(json)}`);
  }
  return json.data.taskId;
}

async function pollTask(apiKey, taskId, maxAttempts = 60) {
  for (let i = 0; i < maxAttempts; i++) {
    const res = await fetch(
      `https://api.kie.ai/api/v1/gpt4o-image/record-info?taskId=${encodeURIComponent(taskId)}`,
      { headers: { Authorization: `Bearer ${apiKey}` } },
    );
    const json = await res.json();
    const data = json.data;
    if (data?.successFlag === 1) {
      const urls = data.response?.result_urls ?? data.response?.resultUrls;
      if (urls?.[0]) return urls[0];
      throw new Error(`No result URL in response: ${JSON.stringify(data)}`);
    }
    if (data?.successFlag === 2) {
      throw new Error(`Generation failed: ${data.errorMessage ?? JSON.stringify(data)}`);
    }
    await new Promise((r) => setTimeout(r, 5000));
  }
  throw new Error(`Timeout waiting for task ${taskId}`);
}

async function downloadFile(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${res.status}: ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
}

async function main() {
  const apiKey = loadApiKey();
  const count = 6;
  const start = Number(process.env.PEOPLE_START ?? 0);
  const end = Number(process.env.PEOPLE_END ?? count - 1);

  for (let i = start; i <= end && i < count; i++) {
    const src = path.join(peopleDir, `photo-${i}.jpg`);
    const dest = path.join(peopleDir, `photo-${i}-color.jpg`);

    if (!fs.existsSync(src)) {
      console.warn(`Skip ${src} — source missing`);
      continue;
    }

    if (fs.existsSync(dest) && process.env.SKIP_EXISTING === '1') {
      console.log(`Skip existing ${dest}`);
      continue;
    }

    console.log(`[${i + 1}/${count}] Uploading photo-${i}.jpg…`);
    const publicUrl = await uploadToCatbox(src);

    console.log(`[${i + 1}/${count}] Kie generate…`);
    const taskId = await createTask(apiKey, publicUrl, i);

    console.log(`[${i + 1}/${count}] Waiting for task ${taskId}…`);
    const resultUrl = await pollTask(apiKey, taskId);

    console.log(`[${i + 1}/${count}] Saving ${dest}`);
    await downloadFile(resultUrl, dest);
  }

  console.log('Done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
