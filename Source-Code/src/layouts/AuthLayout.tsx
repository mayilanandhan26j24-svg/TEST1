import { Outlet } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';

export function AuthLayout() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-surface-canvas px-4 py-10 sm:py-12">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-brand-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <header className="mb-6">
        <BrandLogo />
      </header>
      <main id="main-content" tabIndex={-1} className="w-full max-w-md focus:outline-none">
        <Outlet />
      </main>
    </div>
  );
}
