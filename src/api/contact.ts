import { submitToGoogleSheets } from './googleSheets';

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone?: string;
  message: string;
}

export interface ContactSubmitResponse {
  message: string;
}

export async function submitContactForm(
  data: ContactFormData,
): Promise<ContactSubmitResponse> {
  const result = await submitToGoogleSheets('contact', data);
  return { message: result.message };
}
