import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight, LogOut, Menu, User, X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/ui';
import { PRIMARY_NAV_ITEMS, ROUTES } from '@/config';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/utils/cn';

function desktopLinkClasses(isActive: boolean): string {
  return cn(
    'relative whitespace-nowrap rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-brand-50 text-brand-800'
      : 'text-slate-600 hover:bg-surface-subtle hover:text-slate-900',
  );
}

function mobileLinkClasses(isActive: boolean): string {
  return cn(
    'flex min-h-11 items-center rounded-[var(--radius-control)] border-l-2 px-3.5 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'border-brand-600 bg-brand-50 text-brand-800'
      : 'border-transparent text-slate-700 hover:bg-surface-subtle hover:text-slate-900',
  );
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  const handleSignOut = async () => {
    await logout();
    closeMenu();
    navigate(ROUTES.home, { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <BrandLogo className="shrink-0" />

        {/* Desktop navigation (1024px+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === ROUTES.home}
              className={({ isActive }) => desktopLinkClasses(isActive)}
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[17px] h-0.5 rounded-full bg-brand-600"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Auth + Primary CTA */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {isAuthenticated && user ? (
            <>
              <Link
                to={ROUTES.profile}
                className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-brand-600 hover:text-brand-800"
              >
                <User className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <span className="max-w-[110px] truncate">{user.name.split(' ')[0]}</span>
              </Link>
              <button
                type="button"
                aria-label="Sign out"
                onClick={handleSignOut}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-slate-600 transition-colors hover:bg-surface-subtle hover:text-slate-900"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <Link
              to={ROUTES.login}
              className="inline-flex min-h-10 items-center whitespace-nowrap rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-surface-subtle hover:text-slate-900"
            >
              Sign in
            </Link>
          )}
          <Link
            to={ROUTES.submit}
            className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brand-700 active:bg-brand-800"
          >
            <span>Submit Complaint</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile / tablet menu trigger */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls={mobileMenuId}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-slate-700 transition-colors hover:bg-surface-subtle lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {/* Mobile / tablet drawer */}
      {mobileMenuOpen && (
        <nav
          id={mobileMenuId}
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-surface-border bg-white shadow-md lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === ROUTES.home}
                onClick={closeMenu}
                className={({ isActive }) => mobileLinkClasses(isActive)}
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-3 flex flex-col gap-2 border-t border-surface-border pt-4">
              <Link
                to={ROUTES.submit}
                onClick={closeMenu}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-brand-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brand-700"
              >
                <span>Submit Complaint</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {isAuthenticated && user ? (
                <>
                  <Link
                    to={ROUTES.profile}
                    onClick={closeMenu}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-surface-subtle"
                  >
                    <User className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    <span>Profile ({user.name})</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </>
              ) : (
                <Link
                  to={ROUTES.login}
                  onClick={closeMenu}
                  className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-surface-subtle"
                >
                  Sign in / Create account
                </Link>
              )}
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
