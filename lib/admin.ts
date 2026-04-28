// Admin utilities and access control

export const ADMIN_EMAILS = [
  'admin@aureon.do',
  'iagil2030@gmail.com',
  'fjholguingenao@gmail.com', // Usuario principal
];

export function isAdmin(email?: string | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email);
}

export const ADMIN_NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/admin/productos', label: 'Productos', icon: 'UtensilsCrossed' },
  { href: '/admin/products-types', label: 'Tipos', icon: 'Tags' },
  { href: '/admin/ingredients', label: 'Ingredientes', icon: 'Tablets' },
  { href: '/admin/orders', label: 'Órdenes', icon: 'ClipboardList' },
  { href: '/admin/analytics', label: 'Analytics', icon: 'BarChart3' },
] as const;
