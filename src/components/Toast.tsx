import { useApp } from '../context/AppContext';

export function Toast() {
  const { toast } = useApp();

  return (
    <div
      id="toast"
      className={`toast-container${toast.visible ? ' show' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span id="toast-icon" className="toast-icon-accent" aria-hidden="true">
        {toast.icon}
      </span>
      <span id="toast-message">{toast.message}</span>
    </div>
  );
}
