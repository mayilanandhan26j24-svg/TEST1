import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { AuthLayout, MainLayout } from '@/layouts';
import {
  AboutPage,
  CollectionsPage,
  ComplaintGuidePage,
  ComplaintsPage,
  DesignSystemPage,
  ExampleDetailPage,
  HomePage,
  LearnPage,
  LoginPage,
  NotFoundPage,
  SubmitComplaintPage,
  TopicDetailPage,
  TrackingPage,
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
          <Route path={ROUTES.learn} element={<LearnPage />} />
          <Route path={ROUTES.learnTopic} element={<TopicDetailPage />} />
          <Route path={ROUTES.examples} element={<ComplaintsPage />} />
          <Route path={ROUTES.exampleDetail} element={<ExampleDetailPage />} />
          <Route
            path="/complaints"
            element={<Navigate to={ROUTES.examples} replace />}
          />
          <Route path={ROUTES.complaintGuide} element={<ComplaintGuidePage />} />
          <Route path={ROUTES.submit} element={<SubmitComplaintPage />} />
          <Route path={ROUTES.tracking} element={<TrackingPage />} />
          <Route path={ROUTES.collections} element={<CollectionsPage />} />
          <Route path={ROUTES.about} element={<AboutPage />} />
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
