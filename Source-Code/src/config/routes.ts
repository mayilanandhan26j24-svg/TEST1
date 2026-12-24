export const ROUTES = {
  home: '/',
  learn: '/learn',
  examples: '/examples',
  complaints: '/examples',
  complaintGuide: '/complaint-guide',
  collections: '/collections',
  about: '/about',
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
  { label: 'Learn', to: ROUTES.learn },
  { label: 'Examples', to: ROUTES.examples },
  { label: 'Complaint Guide', to: ROUTES.complaintGuide },
  { label: 'Saved Collection', to: ROUTES.collections },
  { label: 'About', to: ROUTES.about },
] as const;
