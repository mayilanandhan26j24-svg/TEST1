import { Outlet } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12">
      <div className="mb-6">
        <BrandLogo />
      </div>
      <main className="w-full max-w-md">
        <Outlet />
      </main>
    </div>
  );
}
