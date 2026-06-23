// ============================================================
// AgreementMaker – App Context Provider
// ============================================================
// Global state context for notifications and shared app state.
// ============================================================

import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { useNotification } from '../hooks/useNotification';
import type { Notification, NotificationType } from '../hooks/useNotification';

interface AppContextValue {
  notifications: Notification[];
  notify: (type: NotificationType, message: string) => void;
  removeNotification: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { notifications, addNotification, removeNotification } = useNotification();

  return (
    <AppContext.Provider
      value={{
        notifications,
        notify: addNotification,
        removeNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within <AppProvider>');
  return ctx;
}
