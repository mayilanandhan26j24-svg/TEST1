import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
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

interface RedirectState {
  from?: { pathname?: string };
}

export function LoginPage() {
  useDocumentTitle('Sign In');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as RedirectState | null)?.from?.pathname || ROUTES.profile;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} noValidate>
        <CardHeader>
          <CardTitle>Sign in to Fixora</CardTitle>
          <CardDescription>
            Access your profile, saved collection, and complaint submission tools.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {env.enableMockApi && (
            <Alert tone="info" title="Local demo authentication">
              Accounts are stored locally in your browser with SHA-256 salted password
              hashes. Create a new account first if you haven&apos;t signed up yet.
            </Alert>
          )}

          {error && (
            <Alert tone="danger" title="Sign in failed">
              {error}
            </Alert>
          )}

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

          <div className="space-y-1">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              autoComplete="current-password"
              leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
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
                  <span>Hide password</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show password</span>
                </>
              )}
            </button>
          </div>

          <Button
            type="submit"
            fullWidth
            size="lg"
            isLoading={isSubmitting}
          >
            Sign in
          </Button>
        </CardContent>

        <CardFooter className="flex-col gap-2 text-center text-sm text-slate-600">
          <p>
            New to Fixora?{' '}
            <Link
              to={ROUTES.register}
              state={location.state}
              className="font-semibold text-brand-700 hover:underline"
            >
              Create an account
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
