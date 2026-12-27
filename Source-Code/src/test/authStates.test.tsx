import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { AuthProvider } from '@/contexts';
import { useAuth } from '@/hooks/useAuth';
import { LoginPage } from '@/pages/LoginPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { RegisterPage } from '@/pages/RegisterPage';
import { evaluatePassword } from '@/utils/passwordValidation';

function TestAuthRoutes() {
  const { isAuthenticated, user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/profile"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={user?.role}>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<div>Home View</div>} />
    </Routes>
  );
}

describe('Authentication flow & password validation', () => {
  it('validates password strength rules accurately', () => {
    expect(evaluatePassword('weak').isValid).toBe(false);
    expect(evaluatePassword('NoSpecial123').isValid).toBe(false);
    const strong = evaluatePassword('Fixora@2026!');
    expect(strong.isValid).toBe(true);
    expect(strong.strength).toBe('strong');
  });

  it('redirects unauthenticated users from /profile to /login', () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/profile']}>
          <TestAuthRoutes />
        </MemoryRouter>
      </AuthProvider>,
    );

    expect(screen.getByText('Sign in to Fixora')).toBeInTheDocument();
  });

  it('allows sign up, displays profile info, and signs out cleanly', async () => {
    const user = userEvent.setup();
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/register']}>
          <TestAuthRoutes />
        </MemoryRouter>
      </AuthProvider>,
    );

    await user.type(screen.getByLabelText(/Full Name/), 'Maya Rao');
    await user.type(screen.getByLabelText(/Email Address/), 'maya@example.com');
    await user.type(screen.getByLabelText(/Apartment Unit/), 'Unit 305');
    await user.type(screen.getByLabelText(/^Password/), 'Fixora@2026!');
    await user.type(screen.getByLabelText(/Confirm Password/), 'Fixora@2026!');

    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(await screen.findByText('User Profile')).toBeInTheDocument();
    expect(screen.getByText('Maya Rao')).toBeInTheDocument();
    expect(screen.getByText('maya@example.com')).toBeInTheDocument();

    const signOutButtons = screen.getAllByRole('button', { name: /Sign out/i });
    await user.click(signOutButtons[0]);

    expect(await screen.findByText('Home View')).toBeInTheDocument();
  });
});
