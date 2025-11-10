import { useState, type FC } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { Button } from '@/components/buttons/Button';
import { FormField } from '@/components/form/FormField';
import { loginSchema, type LoginFormInputs } from '@/schemas/loginSchema';
import { MESSAGES } from '@/constants/messages';
import { ROUTES } from '@/constants/routes';
import { fetcher } from '@/utils/api';
import { setUserToken } from '@/utils/cookieService';
import type { ILoginResponse } from '@/types/Form';
import { setUser } from '@/redux/slices/userSlice';
import type { AppDispatch } from '@/redux/store';

import '@/styles/registration.scss';

import logo from '@/assets/taskly.png';

const Login: FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormInputs) => {
    const { email, password } = data;
    try {
      const loginResponse = await fetcher<LoginFormInputs, ILoginResponse>(
        'POST',
        'auth/login',
        { email, password }
      );

      const { token, user } = loginResponse;

      if (loginResponse) {
        setUserToken(token);

        dispatch(setUser(user.name));
        navigate(ROUTES.CONTENT);
      } else {
        setErrorMessage(MESSAGES.LOGIN_FAILED);
      }
    } catch (error: any) {
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="form__container">
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <img
          src={logo}
          alt="This is the logo of Taskly"
          className="form__logo"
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

        <Button
          type="submit"
          className="form__button"
          label="Log in"
          data-testid="login-btn"
        />

        {errorMessage && <p className="form__error">{errorMessage}</p>}

        <p className="form__text">
          <Link to={ROUTES.REGISTER} className="form__text--link">
            Create an Account
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
