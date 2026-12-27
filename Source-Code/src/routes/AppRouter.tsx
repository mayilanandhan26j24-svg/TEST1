import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PageLoader, ProtectedRoute } from '@/components/common';
import { ROUTES } from '@/config/routes';
import { useAuth } from '@/hooks/useAuth';
import { AuthLayout, MainLayout } from '@/layouts';

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const LearnPage = lazy(() =>
  import('@/pages/LearnPage').then((m) => ({ default: m.LearnPage })),
);
const TopicDetailPage = lazy(() =>
  import('@/pages/TopicDetailPage').then((m) => ({ default: m.TopicDetailPage })),
);
const ComplaintsPage = lazy(() =>
  import('@/pages/ComplaintsPage').then((m) => ({ default: m.ComplaintsPage })),
);
const ExampleDetailPage = lazy(() =>
  import('@/pages/ExampleDetailPage').then((m) => ({ default: m.ExampleDetailPage })),
);
const ComplaintGuidePage = lazy(() =>
  import('@/pages/ComplaintGuidePage').then((m) => ({ default: m.ComplaintGuidePage })),
);
const SubmitComplaintPage = lazy(() =>
  import('@/pages/SubmitComplaintPage').then((m) => ({ default: m.SubmitComplaintPage })),
);
const TrackingPage = lazy(() =>
  import('@/pages/TrackingPage').then((m) => ({ default: m.TrackingPage })),
);
const CollectionsPage = lazy(() =>
  import('@/pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage })),
);
const ProfilePage = lazy(() =>
  import('@/pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const DesignSystemPage = lazy(() =>
  import('@/pages/DesignSystemPage').then((m) => ({ default: m.DesignSystemPage })),
);
const LoginPage = lazy(() =>
  import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })),
);
const RegisterPage = lazy(() =>
  import('@/pages/RegisterPage').then((m) => ({ default: m.RegisterPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

/**
 * Centralized application router with route-level code splitting and loading fallback.
 * Private routes (`/submit`, `/profile`) are guarded by `ProtectedRoute`.
 */
export function AppRouter() {
  const { isAuthenticated, user } = useAuth();

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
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
      </Suspense>
    </BrowserRouter>
  );
}
