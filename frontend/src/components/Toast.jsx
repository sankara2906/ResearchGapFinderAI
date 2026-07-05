import React, { useState, useEffect, useCallback } from 'react';
import { toast } from '../utils/toast';
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react';

const ICONS = {
  success: CheckCircle2,
  error:   XCircle,
  info:    Info,
  warning: AlertTriangle,
};

const STYLES = {
  success: 'border-green-500/30 bg-green-500/10 text-green-400',
  error:   'border-red-500/30   bg-red-500/10   text-red-400',
  info:    'border-blue-500/30  bg-blue-500/10  text-blue-400',
  warning: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400',
};

const ICON_STYLES = {
  success: 'text-green-400',
  error:   'text-red-400',
  info:    'text-blue-400',
  warning: 'text-yellow-400',
};

function ToastItem({ entry, onDismiss }) {
  const [visible, setVisible] = useState(false);
  const Icon = ICONS[entry.type] || Info;

  useEffect(() => {
    // Trigger enter animation
    requestAnimationFrame(() => setVisible(true));

    if (entry.duration > 0) {
      const t = setTimeout(() => {
        setVisible(false);
        setTimeout(() => onDismiss(entry.id), 300);
      }, entry.duration);
      return () => clearTimeout(t);
    }
  }, [entry, onDismiss]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => onDismiss(entry.id), 300);
  };

  return (
    <div
      role="alert"
      aria-live="assertive"
      style={{
        transition: 'opacity 0.3s ease, transform 0.3s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(24px)',
      }}
      className={`
        flex items-start gap-3 w-[340px] rounded-2xl border p-4
        shadow-xl backdrop-blur-md
        ${STYLES[entry.type] || STYLES.info}
      `}
    >
      <Icon className={`h-4 w-4 mt-px shrink-0 ${ICON_STYLES[entry.type]}`} />
      <p className="flex-1 text-xs font-medium leading-relaxed">{entry.message}</p>
      <button
        onClick={handleClose}
        className="ml-1 shrink-0 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/**
 * Mount this once at the root of your app (inside App.jsx).
 * Listens for toast events and renders them stacked in the bottom-right corner.
 */
export function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  const onDismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    const unsub = toast.subscribe(({ action, entry, id }) => {
      if (action === 'add') {
        setToasts((prev) => [...prev, entry]);
      } else if (action === 'remove') {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }
    });
    return unsub;
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-label="Notifications"
      className="fixed bottom-6 right-6 z-[9999] flex flex-col-reverse gap-3 pointer-events-none"
    >
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem entry={t} onDismiss={onDismiss} />
        </div>
      ))}
    </div>
  );
}
