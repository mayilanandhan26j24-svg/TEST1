import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import { env } from '@/config/env';

function SetupStatus() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
          <Wrench className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          {env.appName}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Apartment complaint application environment is configured and ready.
        </p>
        <p className="mt-4 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          Mode: {env.appEnv}
        </p>
      </section>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<SetupStatus />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
