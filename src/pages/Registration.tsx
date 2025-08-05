import { useState, type FC } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';

import '@/styles/registration.scss';
import logo from '@/assets/taskly.png';
import { LANGUAGES } from '@/constants/languages';
import { COUNTRIES } from '@/constants/countries';
import { GENDERS } from '@/constants/genders';
import { MESSAGES } from '@/constants/messages';
import { FormRadio } from '@/components/form/FormRadio';
import { FormField } from '@/components/form/FormField';
import { SearchField } from '@/components/form/SearchField';
import { SelectField } from '@/components/form/SelectField';
import {
  registrationSchema,
  type RegistrationFormInputs,
} from '@/schemas/registrationSchema';
import { fetcher } from '@/utils/fetcher';
import { checkEmailUnique, checkNameUnique } from '@/utils/checkUniqueness';
import { ROUTES } from '@/constants/routes';

const Registration: FC = () => {
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormInputs>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (data: RegistrationFormInputs) => {
    const { confirmPassword, ...userData } = data;

    const [isEmailUnique, isNameUnique] = await Promise.all([
      checkEmailUnique(data.email),
      checkNameUnique(data.name),
    ]);

    if (!isEmailUnique) {
      setSuccessMessage(MESSAGES.EMAIL_TAKEN);
      return;
    }

    if (!isNameUnique) {
      setSuccessMessage(MESSAGES.NAME_TAKEN);
      return;
    }
    await fetcher('POST', 'register', {
      ...userData,
      tasks: [],
    });
    setSuccessMessage(MESSAGES.REGISTRATION_SUCCESS);
    navigate(ROUTES.LOGIN);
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
          name="gender"
          options={GENDERS}
          register={register}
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
          id="language"
          options={LANGUAGES}
          placeholder="Select language"
          {...register('language')}
          errors={errors}
        />

        <SearchField
          label="Country"
          id="country"
          options={COUNTRIES}
          placeholder="Search your country"
          {...register('country')}
          errors={errors}
        />

        <button type="submit" className="form__button" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Register'}
        </button>

        {successMessage && (
          <p className="form__success--message">{successMessage}</p>
        )}

        <p className="form__text">
          Already have an acccount?{' '}
          <Link to={ROUTES.LOGIN} className="form__text--link">
            Log in!
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Registration;
