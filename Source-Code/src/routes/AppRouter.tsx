import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { AuthLayout, MainLayout } from '@/layouts';
import {
  CollectionsPage,
  ComplaintsPage,
  DesignSystemPage,
  HomePage,
  LoginPage,
  NotFoundPage,
} from '@/pages';

/**
 * Centralized application router.
 * Wrap private routes with `<ProtectedRoute>` once AuthContext is wired up.
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.complaints} element={<ComplaintsPage />} />
          <Route path={ROUTES.collections} element={<CollectionsPage />} />
          <Route path={ROUTES.designSystem} element={<DesignSystemPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path={ROUTES.login} element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
