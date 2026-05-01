import { create } from 'zustand';

interface Alert {
  id: string;
  type: 'stock' | 'expiry' | 'system';
  severity: 'low' | 'medium' | 'high';
  title: string;
  message: string;
  productId?: string;
  createdAt: string;
  read: boolean;
}

interface AlertsState {
  alerts: Alert[];
  unreadCount: number;
  setAlerts: (alerts: Alert[]) => void;
  addAlert: (alert: Alert) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAlerts: () => void;
}

export const useAlertsStore = create<AlertsState>((set) => ({
  alerts: [],
  unreadCount: 0,

  setAlerts: (alerts) =>
    set({
      alerts,
      unreadCount: alerts.filter((a) => !a.read).length,
    }),

  addAlert: (alert) =>
    set((state) => ({
      alerts: [alert, ...state.alerts],
      unreadCount: state.unreadCount + 1,
    })),

  markAsRead: (id) =>
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === id ? { ...alert, read: true } : alert
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    })),

  markAllAsRead: () =>
    set((state) => ({
      alerts: state.alerts.map((alert) => ({ ...alert, read: true })),
      unreadCount: 0,
    })),

  clearAlerts: () =>
    set({
      alerts: [],
      unreadCount: 0,
    }),
}));
