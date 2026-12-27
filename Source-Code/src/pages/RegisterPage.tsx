import { useMemo, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Building2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { PasswordStrengthMeter } from '@/components/auth';
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from '@/components/ui';
import { ROUTES, env } from '@/config';
import { useAuth, useDocumentTitle } from '@/hooks';
import { evaluatePassword } from '@/utils/passwordValidation';

interface RedirectState {
  from?: { pathname?: string };
}

export function RegisterPage() {
  useDocumentTitle('Create Account');

  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as RedirectState | null)?.from?.pathname || ROUTES.profile;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [unitNumber, setUnitNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordValidation = useMemo(
    () => evaluatePassword(password),
    [password],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!passwordValidation.isValid) {
      setError(passwordValidation.errorMessage ?? 'Please choose a stronger password.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        name,
        email,
        password,
        unitNumber: unitNumber.trim() || undefined,
      });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} noValidate>
        <CardHeader>
          <CardTitle>Create your Fixora account</CardTitle>
          <CardDescription>
            Save your resident profile to access protected tools and manage submissions.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {env.enableMockApi && (
            <Alert tone="info" title="Local demo account">
              Stored securely in your browser&apos;s storage for practice—no external
              emails are sent.
            </Alert>
          )}

          {error && (
            <Alert tone="danger" title="Could not create account">
              {error}
            </Alert>
          )}

          <Input
            label="Full Name"
            placeholder="Your full name"
            autoComplete="name"
            leftIcon={<User className="h-4 w-4" aria-hidden="true" />}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="resident@example.com"
            autoComplete="email"
            leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <Input
            label="Apartment Unit"
            placeholder="e.g., Block B, Unit 204 (optional)"
            leftIcon={<Building2 className="h-4 w-4" aria-hidden="true" />}
            value={unitNumber}
            onChange={(event) => setUnitNumber(event.target.value)}
          />

          <div className="space-y-2">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              autoComplete="new-password"
              leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <PasswordStrengthMeter
              validation={passwordValidation}
              visible={password.length > 0}
            />
          </div>

          <div className="space-y-1">
            <Input
              label="Confirm Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              error={
                confirmPassword && password !== confirmPassword
                  ? 'Passwords do not match.'
                  : undefined
              }
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((flag) => !flag)}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-brand-700 hover:underline"
            >
              {showPassword ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hide passwords</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show passwords</span>
                </>
              )}
            </button>
          </div>

          <Button type="submit" fullWidth size="lg" isLoading={isSubmitting}>
            Create account
          </Button>
        </CardContent>

        <CardFooter className="flex-col gap-2 text-center text-sm text-slate-600">
          <p>
            Already have an account?{' '}
            <Link
              to={ROUTES.login}
              state={location.state}
              className="font-semibold text-brand-700 hover:underline"
            >
              Sign in
            </Link>
          </p>
          <Link to={ROUTES.home} className="text-xs font-medium text-slate-600 hover:underline">
            Back to home
          </Link>
        </CardFooter>
      </form>
    </Card>
  );
}
