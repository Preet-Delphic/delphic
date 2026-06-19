const CONTACT_URL =
  (import.meta.env.VITE_GOOGLE_SHEETS_CONTACT_URL as string | undefined)?.trim() || '';
const CAREER_URL =
  (import.meta.env.VITE_GOOGLE_SHEETS_CAREER_URL as string | undefined)?.trim() || '';

export type FormType = 'contact' | 'career';

export interface GoogleSheetsSubmitResponse {
  success: boolean;
  message: string;
}

const ENV_KEYS: Record<FormType, string> = {
  contact: 'VITE_GOOGLE_SHEETS_CONTACT_URL',
  career: 'VITE_GOOGLE_SHEETS_CAREER_URL',
};

function getWebAppUrl(formType: FormType): string {
  const url = formType === 'contact' ? CONTACT_URL : CAREER_URL;
  if (!url) {
    throw new Error(
      `Form submission is not configured. Add ${ENV_KEYS[formType]} to .env.local`,
    );
  }
  return url;
}

function toFormBody(data: Record<string, string | undefined>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(data)) {
    if (value) {
      params.append(key, value);
    }
  }
  return params.toString();
}

export async function submitToGoogleSheets(
  formType: FormType,
  data: Record<string, string | undefined>,
): Promise<GoogleSheetsSubmitResponse> {
  const url = getWebAppUrl(formType);

  const res = await fetch(url, {
    method: 'POST',
    mode: 'cors',
    credentials: 'omit',
    redirect: 'follow',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: toFormBody(data),
  });

  if (!res.ok) {
    throw new Error(
      res.status === 401
        ? 'Google Sheet access denied (401). Redeploy Apps Script with "Who has access: Anyone".'
        : `Request failed (${res.status})`,
    );
  }

  let result: GoogleSheetsSubmitResponse;
  try {
    result = (await res.json()) as GoogleSheetsSubmitResponse;
  } catch {
    return {
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
    };
  }

  if (!result.success) {
    throw new Error(result.message || 'Submission failed');
  }

  return result;
}
