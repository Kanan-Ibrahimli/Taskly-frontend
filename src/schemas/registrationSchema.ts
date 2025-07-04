import { z } from 'zod';

const MIN_AGE = 16;
const MAX_ABOUT_LENGTH = 150;
const MIN_PASSWORD_LENGTH = 8;
const SPECIAL_CHAR = /[^a-zA-Z0-9]/;
const ABOUT_TEXT_REGEX = /^[\w\s.,-]*$/;
const PHONE_NUMBER_FORMAT =
  /^(\+?\d{1,4}[-.\s]?)?(\(?\d{3}\)?)[-.\s]?\d{3}[-.\s]?\d{4}$/;

const validateAge = (dob: string, minAge: number): boolean => {
  const birthDate = new Date(dob);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  const isBirthdayPassed = monthDiff > 0 || (monthDiff === 0 && dayDiff >= 0);

  const isOldEnough = age > minAge || (age === minAge && isBirthdayPassed);

  return isOldEnough;
};

const checkEmailUniqueness = async (email: string) => {
  // API request
  const mockDatabase = ['test@mail.com', 'user@mail.com'];
  const isUnique = !mockDatabase.includes(email);

  return { isUnique };
};

export const registrationSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    email: z
      .string()
      .email('Invalid email format')
      .refine(async (val) => {
        const response = await checkEmailUniqueness(val);
        return response.isUnique;
      }, 'Email is already taken'),
    password: z
      .string()
      .min(MIN_PASSWORD_LENGTH, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(
        SPECIAL_CHAR,
        'Password must contain at least one special character'
      ),
    confirmPassword: z.string().min(1, 'Confirm password is required'),
    phoneNumber: z
      .string()
      .optional()
      .refine(
        (val) => !val || PHONE_NUMBER_FORMAT.test(val),
        'Invalid phone number'
      ),
    gender: z.enum(['male', 'female', 'other'], {
      message: 'Gender is required',
    }),
    dob: z
      .string()
      .refine((val) => !Number.isNaN(Date.parse(val)), 'Invalid Date format')
      .refine(
        (val) => validateAge(val, MIN_AGE),
        `You must be at least ${MIN_AGE} years old`
      ),
    language: z.string().min(1, 'Language is required'),
    about: z
      .string()
      .max(MAX_ABOUT_LENGTH, 'Maximum 150 characters')
      .regex(ABOUT_TEXT_REGEX, 'Special characters are not allowed')
      .optional(),
    country: z.string().min(1, 'Country is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegistrationFormInputs = z.infer<typeof registrationSchema>;
