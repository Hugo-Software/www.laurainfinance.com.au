import { z } from 'zod/v4';

export const enquirySchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'Please enter your first name.'),
  lastName: z.string().trim().optional().default(''),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/[^0-9]/g, '').length >= 8,
      'Please enter a phone number we can reach you on.'
    ),
  helpWith: z.enum([
    'Buying my first home',
    'Buying my next home',
    'Refinancing',
    'Investment property',
    'Construction',
    'Commercial, personal or vehicle finance',
    'Something else',
  ]),
  contactMethod: z.enum(['Phone', 'Email', 'Text message']),
  message: z.string().max(2000).optional().default(''),
  consent: z
    .literal('true', {
      error: 'Please tick to let Laura contact you.',
    }),
  company: z.string().optional().default(''), // honeypot
});

export type EnquiryData = z.infer<typeof enquirySchema>;
