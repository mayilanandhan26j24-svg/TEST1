export const ROUTES = {
  home: '/',
  complaints: '/complaints',
  collections: '/collections',
  designSystem: '/design-system',
  login: '/login',
} as const;

export interface NavItemConfig {
  label: string;
  to: string;
  requiresAuth?: boolean;
}

export const PRIMARY_NAV_ITEMS: readonly NavItemConfig[] = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Complaints', to: ROUTES.complaints },
  { label: 'Collections', to: ROUTES.collections },
  { label: 'Design System', to: ROUTES.designSystem },
] as const;
