// ============================================================
// AgreementMaker – Toast Notification Component
// ============================================================

import { useApp } from '../context/AppContext';

export default function NotificationToast() {
  const { notifications, removeNotification } = useApp();

  if (notifications.length === 0) return null;

  return (
    <div className="toast-container" id="notification-container">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`toast toast--${n.type}`}
          id={`toast-${n.id}`}
          role="alert"
        >
          <span className="toast-icon">
            {n.type === 'success' && '✓'}
            {n.type === 'error' && '✕'}
            {n.type === 'warning' && '⚠'}
            {n.type === 'info' && 'ℹ'}
          </span>
          <span className="toast-message">{n.message}</span>
          <button
            className="toast-close"
            onClick={() => removeNotification(n.id)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
