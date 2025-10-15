'use server';

import { validateIdentity, KYCComplianceInput, KYCComplianceOutput } from '@/ai/flows/kyc-compliance';
import { z } from 'zod';

const formSchema = z.object({
  nidaData: z.string().min(10, "NIDA data is required."),
  customerProvidedData: z.string().min(10, "Customer data is required."),
});

type State = {
    isValidIdentity: boolean | null;
    reasoning: string;
    error: string | null;
}

export async function validateIdentityAction(prevState: State, formData: FormData): Promise<State> {
  
  const validatedFields = formSchema.safeParse({
    nidaData: formData.get('nidaData'),
    customerProvidedData: formData.get('customerProvidedData'),
  });

  if (!validatedFields.success) {
    return {
        isValidIdentity: null,
        reasoning: '',
        error: validatedFields.error.flatten().fieldErrors.nidaData?.[0] || validatedFields.error.flatten().fieldErrors.customerProvidedData?.[0] || 'Invalid input'
    };
  }
  
  const input: KYCComplianceInput = {
    nidaData: validatedFields.data.nidaData,
    customerProvidedData: validatedFields.data.customerProvidedData
  };

  try {
    const result: KYCComplianceOutput = await validateIdentity(input);
    return { ...result, error: null };
  } catch (e) {
    console.error(e);
    return {
      isValidIdentity: null,
      reasoning: '',
      error: 'An unexpected error occurred during validation.'
    };
  }
}
