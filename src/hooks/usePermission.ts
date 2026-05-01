import { useAuthStore } from '@/stores/auth.store';

export function usePermission() {
  const { user } = useAuthStore();

  const hasPermission = (module: string): boolean => {
    if (!user) return false;
    if (user.role === 'admin') return true;
    return user.permissions?.includes(module) || false;
  };

  const hasAnyPermission = (modules: string[]): boolean => {
    return modules.some((module) => hasPermission(module));
  };

  const hasAllPermissions = (modules: string[]): boolean => {
    return modules.every((module) => hasPermission(module));
  };

  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    isAdmin: user?.role === 'admin',
  };
}
