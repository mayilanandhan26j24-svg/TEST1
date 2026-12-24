export const env = {
  appName: import.meta.env.VITE_APP_NAME || 'Fixora',
  appEnv: import.meta.env.VITE_APP_ENV || 'development',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  enableMockApi: import.meta.env.VITE_ENABLE_MOCK_API !== 'false',
} as const;
