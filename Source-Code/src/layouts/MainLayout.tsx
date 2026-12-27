import { Link, Outlet } from 'react-router-dom';
import { BrandLogo, Navbar } from '@/components/common';
import { Container } from '@/components/ui';
import { PRIMARY_NAV_ITEMS, ROUTES, env } from '@/config';

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-brand-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 py-8 focus:outline-none sm:py-10">
        <Container>
          <Outlet />
        </Container>
      </main>

      <footer className="border-t border-surface-border bg-white">
        <Container className="py-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <BrandLogo />
              <p className="max-w-xs text-sm leading-relaxed text-slate-600">
                A calm, beginner-friendly apartment complaint learning hub built for
                residents, tenants, and community teams.
              </p>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Explore
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="transition-colors hover:text-brand-700 hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Popular Topics
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <Link
                    to={`${ROUTES.complaints}?category=plumbing`}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Plumbing &amp; Water
                  </Link>
                </li>
                <li>
                  <Link
                    to={`${ROUTES.complaints}?category=electrical`}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Electrical &amp; Lighting
                  </Link>
                </li>
                <li>
                  <Link
                    to={`${ROUTES.complaints}?category=maintenance`}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Common Areas
                  </Link>
                </li>
                <li>
                  <Link
                    to={`${ROUTES.complaints}?category=security`}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Security &amp; Gate Access
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Account &amp; Info
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <Link
                    to={ROUTES.submit}
                    className="font-medium text-brand-700 transition-colors hover:underline"
                  >
                    Submit a Complaint
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.tracking}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Track Complaints
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.login}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.register}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Create account
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.profile}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.admin}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Admin Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.designSystem}
                    className="transition-colors hover:text-brand-700 hover:underline"
                  >
                    Accessible UI guide
                  </Link>
                </li>
                <li className="text-xs leading-relaxed text-slate-600">
                  Statistics shown on the landing page are illustrative examples for
                  learning purposes.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-surface-border pt-6 text-xs text-slate-600 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {env.appName}. Community apartment complaint
              application.
            </p>
            <p>Built with WCAG AA-friendly colors &amp; responsive layouts.</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
