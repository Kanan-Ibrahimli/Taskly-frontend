import { z } from 'zod';

import { validateAge } from '@/utils/validation';
import { VALIDATION } from '@/constants/validation';

export const registrationSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email format'),
    password: z
      .string()
      .min(
        VALIDATION.MIN_PASSWORD_LENGTH,
        'Password must be at least 8 characters'
      )
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(
        VALIDATION.SPECIAL_CHAR,
        'Password must contain at least one special character'
      ),
    confirmPassword: z.string().min(1, 'Confirm password is required'),
    phoneNumber: z
      .string()
      .optional()
      .nullable()
      .refine(
        (val) => !val || VALIDATION.PHONE_NUMBER_FORMAT.test(val),
        'Invalid phone number'
      ),
    gender: z.enum(['male', 'female', 'other'], {
      message: 'Gender is required',
    }),
    dob: z
      .string()
      .refine((val) => !Number.isNaN(Date.parse(val)), 'Invalid Date format')
      .refine(
        (val) => validateAge(val, VALIDATION.MIN_AGE),
        `You must be at least ${VALIDATION.MIN_AGE} years old`
      ),
    language: z.string().min(1, 'Language is required'),
    about: z
      .string()
      .max(VALIDATION.MAX_ABOUT_LENGTH, 'Maximum 150 characters')
      .regex(VALIDATION.ABOUT_TEXT_REGEX, 'Special characters are not allowed')
      .optional()
      .nullable(),
    country: z.string().min(1, 'Country is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegistrationFormInputs = z.infer<typeof registrationSchema>;
