import type { FieldErrors, UseFormSetValue } from 'react-hook-form';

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
  errors: FieldErrors<RegistrationFormInputs>;
}

export interface ISearchField {
  label: string;
  options: string[];
  placeholder: string;
  name: keyof RegistrationFormInputs;
  errors: FieldErrors<RegistrationFormInputs>;
  setValue: UseFormSetValue<RegistrationFormInputs>;
}

export interface ISelectField {
  label: string;
  options: string[];
  placeholder: string;
  name: keyof RegistrationFormInputs;
  errors: FieldErrors<RegistrationFormInputs>;
  setValue: UseFormSetValue<RegistrationFormInputs>;
}

export interface IErrorMessage {
  message: string | undefined;
}

export type RegisterPreview = Omit<RegistrationFormInputs, 'confirmPassword'>;

export interface IRegisterResponse {
  token: string;
  user: RegisterPreview;
}

export interface ILoginUser {
  id: number;
  name: string;
  email: string;
}

export interface ILoginResponse {
  token: string;
  user: ILoginUser;
}
