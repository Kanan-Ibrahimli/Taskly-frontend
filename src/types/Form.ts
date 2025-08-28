import type { FieldErrors, UseFormRegister } from 'react-hook-form';

import type { RegistrationFormInputs } from '@/schemas/registrationSchema';

export interface IFormField {
  label: string;
  type: string;
  name: keyof RegistrationFormInputs;
  placeholder: string;
  errors: FieldErrors<RegistrationFormInputs>;
}

export interface IFormRadio {
  label: string;
  name: keyof RegistrationFormInputs;
  options: { value: string; label: string }[];
  register: UseFormRegister<RegistrationFormInputs>;
  errors: FieldErrors<RegistrationFormInputs>;
}

export interface ISearchField {
  label: string;
  id: string;
  options: string[];
  placeholder: string;
  name: keyof RegistrationFormInputs;
  errors: FieldErrors<RegistrationFormInputs>;
}

export interface ISelectField {
  label: string;
  id: string;
  options: string[];
  placeholder: string;
  name: keyof RegistrationFormInputs;
  errors: FieldErrors<RegistrationFormInputs>;
}

export interface IErrorMessage {
  message: string | undefined;
}

export type RegisterPreview = Omit<RegistrationFormInputs, 'confirmPassword'>;

export interface IRegisterResponse {
  accessToken: string;
  user: RegisterPreview;
}
