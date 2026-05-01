export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    CHANGE_PASSWORD: '/auth/change-password',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
  },
  
  // Dashboard
  DASHBOARD: {
    STATS: '/dashboard/stats',
    REVENUE_CHART: '/dashboard/revenue-chart',
    ALERTS: '/dashboard/alerts',
  },
  
  // Inventory
  INVENTORY: {
    PRODUCTS: '/inventory/products',
    PRODUCT: (id: string) => `/inventory/products/${id}`,
    SEARCH_BARCODE: '/inventory/products/search/barcode',
    ALERTS: '/inventory/alerts',
  },
  
  // Sales
  SALES: {
    CREATE: '/sales',
    HISTORY: '/sales/history',
    DETAIL: (id: string) => `/sales/${id}`,
    RECEIPT: (id: string) => `/sales/${id}/receipt`,
    SUMMARY: '/sales/summary',
  },
  
  // Clients
  CLIENTS: {
    LIST: '/clients',
    SEARCH: '/clients/search',
    DETAIL: (id: string) => `/clients/${id}`,
    HISTORY: (id: string) => `/clients/${id}/history`,
    POINTS: (id: string) => `/clients/${id}/points`,
  },
  
  // Reports
  REPORTS: {
    SALES: '/reports/sales',
    PRODUCTS: '/reports/products',
    CLIENTS: '/reports/clients',
    INVENTORY: '/reports/inventory',
    EXPORT_PDF: '/reports/export/pdf',
    EXPORT_CSV: '/reports/export/csv',
  },
  
  // Audit
  AUDIT: {
    LOGS: '/audit/logs',
    DETAIL: (id: string) => `/audit/logs/${id}`,
  },
  
  // Users
  USERS: {
    LIST: '/users',
    CREATE: '/users',
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
    RESET_PASSWORD: (id: string) => `/users/${id}/reset-password`,
    PERMISSIONS: (id: string) => `/users/${id}/permissions`,
  },
  
  // Settings
  SETTINGS: {
    GENERAL: '/settings/general',
    TAX: '/settings/tax',
    POINTS: '/settings/points',
    DISCOUNTS: '/settings/discounts',
    DISCOUNT: (id: string) => `/settings/discounts/${id}`,
  },
  
  // Profile
  PROFILE: {
    ME: '/profile/me',
    UPDATE: '/profile/update',
    CHANGE_PASSWORD: '/profile/change-password',
  },
};
