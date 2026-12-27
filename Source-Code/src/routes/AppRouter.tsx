import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@/components/common';
import { ROUTES } from '@/config/routes';
import { useAuth } from '@/hooks/useAuth';
import { AuthLayout, MainLayout } from '@/layouts';
import {
  AboutPage,
  AdminDashboardPage,
  CollectionsPage,
  ComplaintGuidePage,
  ComplaintsPage,
  DesignSystemPage,
  ExampleDetailPage,
  HomePage,
  LearnPage,
  LoginPage,
  NotFoundPage,
  ProfilePage,
  RegisterPage,
  SubmitComplaintPage,
  TopicDetailPage,
  TrackingPage,
} from '@/pages';

/**
 * Centralized application router.
 * Private routes (`/submit`, `/profile`) are guarded by `ProtectedRoute`.
 */
export function AppRouter() {
  const { isAuthenticated, user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.learn} element={<LearnPage />} />
          <Route path={ROUTES.learnTopic} element={<TopicDetailPage />} />
          <Route path={ROUTES.examples} element={<ComplaintsPage />} />
          <Route path={ROUTES.exampleDetail} element={<ExampleDetailPage />} />
          <Route
            path="/complaints"
            element={<Navigate to={ROUTES.examples} replace />}
          />
          <Route path={ROUTES.complaintGuide} element={<ComplaintGuidePage />} />
          <Route
            path={ROUTES.submit}
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                userRole={user?.role}
              >
                <SubmitComplaintPage />
              </ProtectedRoute>
            }
          />
          <Route path={ROUTES.tracking} element={<TrackingPage />} />
          <Route path={ROUTES.collections} element={<CollectionsPage />} />
          <Route
            path={ROUTES.profile}
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                userRole={user?.role}
              >
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route path={ROUTES.about} element={<AboutPage />} />
          <Route path={ROUTES.admin} element={<AdminDashboardPage />} />
          <Route path={ROUTES.designSystem} element={<DesignSystemPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.register} element={<RegisterPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
