import { useState, type FC } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';

import { FormRadio } from '@/components/form/FormRadio';
import { FormField } from '@/components/form/FormField';
import { SearchField } from '@/components/form/SearchField';
import { SelectField } from '@/components/form/SelectField';
import { LANGUAGES } from '@/constants/languages';
import { COUNTRIES } from '@/constants/countries';
import { GENDERS } from '@/constants/genders';
import { MESSAGES } from '@/constants/messages';
import { ROUTES } from '@/constants/routes';
import { fetcher } from '@/utils/api';
import { setUserToken } from '@/utils/cookieService';
import {
  registrationSchema,
  type RegistrationFormInputs,
} from '@/schemas/registrationSchema';
import type { IRegisterResponse, RegisterPreview } from '@/types/Form';

import '@/styles/registration.scss';

import logo from '@/assets/taskly.png';

const Registration: FC = () => {
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<RegistrationFormInputs>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (data: RegistrationFormInputs) => {
    const { confirmPassword, ...userData } = data;
    const finalUserData = {
      ...userData,
      phoneNumber: userData.phoneNumber || null,
      about: userData.about || null,
    };
    try {
      const registerResponse = await fetcher<
        RegisterPreview,
        IRegisterResponse
      >('POST', 'auth/register', {
        ...finalUserData,
      });

      if (registerResponse.token) {
        setUserToken(registerResponse.token);
      }
      setSuccessMessage(MESSAGES.REGISTRATION_SUCCESS);
      navigate(ROUTES.LOGIN);
    } catch (error: any) {
      if (error.response?.status === 409) {
        setErrorMessage(MESSAGES.EMAIL_TAKEN);
      } else {
        setErrorMessage(error.message);
      }
    }
  };

  return (
    <div className="form__container">
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <img
          src={logo}
          alt="This is the logo of Trello"
          className="form__logo"
        />

        <FormField
          label="Name"
          type="text"
          placeholder="Enter your name"
          {...register('name')}
          errors={errors}
        />

        <FormField
          label="Email"
          type="text"
          placeholder="Enter your email"
          {...register('email')}
          errors={errors}
        />

        <FormField
          label="Password"
          type="password"
          placeholder="Enter your password"
          {...register('password')}
          errors={errors}
        />

        <FormField
          label="Confirm password"
          type="password"
          placeholder="Confirm password"
          {...register('confirmPassword')}
          errors={errors}
        />

        <FormField
          label="Phone Number"
          type="tel"
          placeholder="Phone (optional)"
          {...register('phoneNumber')}
          errors={errors}
        />

        <FormField
          label="About"
          type="text"
          placeholder="Tell smth about you"
          {...register('about')}
          errors={errors}
        />

        <FormRadio
          label="gender"
          options={GENDERS}
          {...register('gender')}
          errors={errors}
        />

        <FormField
          label="Date of Birth"
          type="date"
          placeholder="Date of Birth"
          {...register('dob')}
          errors={errors}
        />

        <SelectField
          label="Language"
          options={LANGUAGES}
          placeholder="Select language"
          {...register('language')}
          setValue={setValue}
          errors={errors}
        />

        <SearchField
          label="Country"
          options={COUNTRIES}
          placeholder="Search your country"
          {...register('country')}
          setValue={setValue}
          errors={errors}
        />

        <button
          type="submit"
          className="form__button"
          disabled={isSubmitting}
          data-testid="register-btn"
        >
          {isSubmitting ? 'Submitting...' : 'Register'}
        </button>

        {successMessage && (
          <p className="form__success--message">{successMessage}</p>
        )}

        {errorMessage && <p className="form__error">{errorMessage}</p>}

        <p className="form__text">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="form__text--link">
            Log in!
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Registration;
