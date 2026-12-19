import { z } from 'zod';
import { EMAIL_REGEX, PHONE_REGEX } from '@/lib/validation';

const imageFileValidator = (requiredMessage: string) =>
  z.custom<File | null>((val) => val instanceof File, {
    message: requiredMessage,
  });

export const enrollmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, 'Full Name is required.')
    .max(255, 'Full Name cannot exceed 255 characters.'),
  contactNo: z.string().regex(PHONE_REGEX, 'Contact No must be a 10-digit number.'),
  address: z
    .string()
    .trim()
    .min(1, 'Address is required.')
    .max(500, 'Address cannot exceed 500 characters.'),
  dateOfBirth: z.string().min(1, 'Date Of Birth is required.'),
  status: z
    .string()
    .refine((val) => val === 'single' || val === 'married', {
      message: 'Status (Single/Married) is required.',
    }),
  nationality: z.string().trim(),
  gender: z
    .string()
    .refine((val) => val === 'male' || val === 'female', {
      message: 'Gender is required.',
    }),
  postcode: z.string().trim(),
  city: z.string().trim(),
  state: z.string().trim(),
  email: z
    .string()
    .trim()
    .min(1, 'Valid E-Mail is required.')
    .regex(EMAIL_REGEX, 'Valid E-Mail is required.'),
  profilePhoto: z
    .custom<File | null>(
      (val) => val === null || val === undefined || val instanceof File,
      { message: 'Invalid profile photo file.' },
    )
    .nullable(),
  aadharCard: imageFileValidator('Aadhaar Card Front Side image is required.'),
  aadharBackCard: imageFileValidator('Aadhaar Card Back Side image is required.'),
  sessionId: z.string().min(1, 'Please select a Session.'),
  referralCode: z.string().trim(),
  staffId: z.string(),
  roomStaying: z.boolean(),
  rentAmount: z.string(),
  accommodationId: z.string(),
  paymentPlan: z.enum(['full', 'part']),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the Terms & Conditions.',
  }),
});

export type EnrollmentFormInput = z.input<typeof enrollmentSchema>;
export type EnrollmentFormValues = z.output<typeof enrollmentSchema>;
