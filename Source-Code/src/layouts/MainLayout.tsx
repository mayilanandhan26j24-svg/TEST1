import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Badge, Container } from '@/components/ui';
import { PRIMARY_NAV_ITEMS, ROUTES, env } from '@/config';
import { cn } from '@/utils/cn';

function navLinkClasses(isActive: boolean): string {
  return cn(
    'rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-brand-50 text-brand-800'
      : 'text-slate-600 hover:bg-surface-subtle hover:text-slate-900',
  );
}

export function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-surface-canvas">
      <header className="sticky top-0 z-30 border-b border-surface-border bg-white/95 backdrop-blur">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <BrandLogo />
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 md:flex"
            >
              {PRIMARY_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  className={({ isActive }) => navLinkClasses(isActive)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Badge tone="neutral" dot>
              {env.appEnv}
            </Badge>
            <Link
              to={ROUTES.login}
              className="inline-flex min-h-9 items-center rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-3.5 text-sm font-medium text-slate-800 transition-colors hover:border-brand-600 hover:bg-brand-50/60 hover:text-brand-800"
            >
              Sign in
            </Link>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-slate-700 hover:bg-surface-subtle md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </Container>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-surface-border bg-white py-3 md:hidden"
          >
            <Container className="flex flex-col gap-1">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => navLinkClasses(isActive)}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to={ROUTES.login}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-10 items-center justify-center rounded-[var(--radius-control)] border border-surface-border-strong px-3.5 text-sm font-medium text-slate-800 hover:bg-surface-subtle"
              >
                Sign in
              </Link>
            </Container>
          </nav>
        )}
      </header>

      <main className="flex-1 py-8 sm:py-10">
        <Container>
          <Outlet />
        </Container>
      </main>

      <footer className="border-t border-surface-border bg-white">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-slate-600 sm:flex-row">
          <p>{env.appName} — Community apartment complaint management &amp; learning.</p>
          <div className="flex items-center gap-4">
            <Link to={ROUTES.designSystem} className="font-medium text-brand-700 hover:underline">
              Design System
            </Link>
            <span className="text-slate-400">|</span>
            <span>Accessible WCAG AA theme</span>
          </div>
        </Container>
      </footer>
    </div>
  );
}
