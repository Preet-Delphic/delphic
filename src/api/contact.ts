const API_BASE =
  (import.meta.env.VITE_CHATBOT_API as string | undefined)?.replace(/\/$/, '') ||
  '';

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone?: string;
  message: string;
}

export interface ContactSubmitResponse {
  id: string;
  message: string;
}

export async function submitContactForm(
  data: ContactFormData,
): Promise<ContactSubmitResponse> {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const body = (await res.json()) as { detail?: string | { msg?: string }[] };
      if (typeof body.detail === 'string') {
        detail = body.detail;
      } else if (Array.isArray(body.detail) && body.detail[0]?.msg) {
        detail = body.detail[0].msg;
      }
    } catch {
      // use default detail
    }
    throw new Error(detail);
  }

  return res.json();
}
