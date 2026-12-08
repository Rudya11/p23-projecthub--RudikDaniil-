import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';

import { DEMO_CREDENTIALS } from '../features/auth/authService';
import {
  getSafeReturnTo,
  loginFormSchema,
  type LoginFormValues,
} from '../features/auth/loginForm';
import { useSession } from '../features/auth/SessionProvider';

export function LoginPage() {
  const { status, signIn } = useSession();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState<string | null>(null);

  const returnTo = getSafeReturnTo(searchParams.get('returnTo'));

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  if (status === 'authenticated') {
    return <Navigate to={returnTo} replace />;
  }

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    try {
      await signIn(values.email, values.password);
      navigate(returnTo, { replace: true });
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : 'Email or password is incorrect.',
      );
    }
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1 className="page-title">Sign in</h1>
          <p className="page-subtitle">
            Authenticate to access protected ProjectHub routes.
          </p>
        </div>
      </div>

      <div className="cards">
        <form
          className="card form-card"
          aria-label="Sign in"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {authError ? (
            <div className="error-banner" role="alert">
              {authError}
            </div>
          ) : null}

          <div className="field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              {...register('email')}
            />
            {errors.email ? (
              <p id="login-email-error" className="field__error" role="alert">
                {errors.email.message}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              aria-invalid={errors.password ? 'true' : undefined}
              aria-describedby={
                errors.password ? 'login-password-error' : undefined
              }
              {...register('password')}
            />
            {errors.password ? (
              <p id="login-password-error" className="field__error" role="alert">
                {errors.password.message}
              </p>
            ) : null}
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
            >
              Sign in
            </button>
          </div>
        </form>

        <section className="card" aria-label="Demo credentials">
          <h2 className="card__title">Demo credentials</h2>
          <p>
            Use the educational demo account below to sign in to this browser
            tab:
          </p>
          <dl className="meta-list">
            <div className="meta-list__item">
              <dt>Email</dt>
              <dd>
                <code>{DEMO_CREDENTIALS.email}</code>
              </dd>
            </div>
            <div className="meta-list__item">
              <dt>Password</dt>
              <dd>
                <code>{DEMO_CREDENTIALS.password}</code>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
