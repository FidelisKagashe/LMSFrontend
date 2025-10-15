// src/ai/flows/kyc-compliance.ts
'use server';
/**
 * @fileOverview An AI-powered KYC (Know Your Customer) compliance tool.
 *
 * - validateIdentity - A function that validates customer identity against NIDA data.
 * - KYCComplianceInput - The input type for the validateIdentity function.
 * - KYCComplianceOutput - The return type for the validateIdentity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const KYCComplianceInputSchema = z.object({
  nidaData: z
    .string()
    .describe('Customer data retrieved from NIDA (National Identification Authority).'),
  customerProvidedData: z.string().describe('The information provided by the customer.'),
});
export type KYCComplianceInput = z.infer<typeof KYCComplianceInputSchema>;

const KYCComplianceOutputSchema = z.object({
  isValidIdentity: z.boolean().describe('Whether the customer identity is valid or not.'),
  reasoning: z
    .string()
    .describe('The detailed reasoning behind the identity validation result.'),
});
export type KYCComplianceOutput = z.infer<typeof KYCComplianceOutputSchema>;

export async function validateIdentity(
  input: KYCComplianceInput
): Promise<KYCComplianceOutput> {
  return kycComplianceFlow(input);
}

const kycCompliancePrompt = ai.definePrompt({
  name: 'kycCompliancePrompt',
  input: {schema: KYCComplianceInputSchema},
  output: {schema: KYCComplianceOutputSchema},
  prompt: `You are a compliance officer tasked with validating customer identity against NIDA data.

  Analyze the provided customer data from NIDA and compare it against the information provided by the customer.

  Provide a clear and concise reasoning for each verification step, and determine whether the customer identity is valid or not.

  NIDA Data: {{{nidaData}}}
  Customer Provided Data: {{{customerProvidedData}}}

  Based on your analysis, determine if the identity is valid and provide detailed reasoning.
  Be sure to set isValidIdentity to true or false.
  `,
});

const kycComplianceFlow = ai.defineFlow(
  {
    name: 'kycComplianceFlow',
    inputSchema: KYCComplianceInputSchema,
    outputSchema: KYCComplianceOutputSchema,
  },
  async input => {
    const {output} = await kycCompliancePrompt(input);
    return output!;
  }
);

