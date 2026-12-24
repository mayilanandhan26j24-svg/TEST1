import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import type { UserRole } from '@/types';

export interface ProtectedRouteProps {
  isAuthenticated: boolean;
  userRole?: UserRole;
  allowedRoles?: readonly UserRole[];
  redirectTo?: string;
  children: ReactNode;
}

/**
 * Future-ready route guard. Wire `isAuthenticated` and `userRole` to an
 * AuthContext once authentication is connected.
 */
export function ProtectedRoute({
  isAuthenticated,
  userRole,
  allowedRoles,
  redirectTo = ROUTES.login,
  children,
}: ProtectedRouteProps) {
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  if (allowedRoles && (!userRole || !allowedRoles.includes(userRole))) {
    return <Navigate to={ROUTES.home} replace />;
  }

  return children;
}
