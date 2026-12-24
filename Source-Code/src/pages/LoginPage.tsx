import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from '@/components/ui';
import { ROUTES } from '@/config/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function LoginPage() {
  useDocumentTitle('Sign In');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>Sign in to Fixora</CardTitle>
          <CardDescription>
            Authentication UI scaffold — connect an auth provider in{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
              authService.ts
            </code>
            .
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="resident@example.com"
            autoComplete="email"
            disabled
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            disabled
          />
          <Button type="submit" className="w-full" disabled>
            Sign in (backend not connected)
          </Button>
        </CardContent>

        <CardFooter className="justify-center">
          <Link
            to={ROUTES.home}
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            Back to home
          </Link>
        </CardFooter>
      </form>
    </Card>
  );
}
