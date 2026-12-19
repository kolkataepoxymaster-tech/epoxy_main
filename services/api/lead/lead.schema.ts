import { z } from 'zod';
import { READINESS_OPTIONS, SERVICE_OPTIONS } from '@/json/academyData';
import { EMAIL_REGEX, PHONE_REGEX, PINCODE_REGEX } from '@/lib/validation';

export const serviceRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Full Name is required.')
    .max(255, 'Full Name cannot exceed 255 characters.'),
  phone: z.string().regex(PHONE_REGEX, 'Phone number must be 10 digits.'),
  pincode: z.string().regex(PINCODE_REGEX, 'Pincode must be 6 digits.'),
  service: z
    .string()
    .refine((val) => (SERVICE_OPTIONS as readonly string[]).includes(val), {
      message: 'Please select a service type.',
    }),
  email: z
    .string()
    .trim()
    .refine((val) => val === '' || EMAIL_REGEX.test(val), {
      message: 'Please enter a valid email address.',
    }),
  readiness: z
    .string()
    .refine((val) => (READINESS_OPTIONS as readonly string[]).includes(val), {
      message: 'Please indicate how ready you are to get started.',
    }),
  notes: z.string().max(1000, 'Additional notes cannot exceed 1000 characters.'),
});

export type ServiceRequestFormValues = z.infer<typeof serviceRequestSchema>;
