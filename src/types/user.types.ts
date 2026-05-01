export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  dni: string;
  phone?: string;
  role: 'admin' | 'user';
  permissions: string[];
  mustChangePassword: boolean;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserPermissions {
  module: string;
  canAccess: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
}
