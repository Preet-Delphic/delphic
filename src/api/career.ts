import { submitToGoogleSheets } from './googleSheets';

export interface CareerFormData {
  name: string;
  email: string;
  phone?: string;
  resume: string;
  about: string;
}

export interface CareerSubmitResponse {
  message: string;
}

export async function submitCareerForm(
  data: CareerFormData,
): Promise<CareerSubmitResponse> {
  const result = await submitToGoogleSheets('career', data);
  return { message: result.message };
}
