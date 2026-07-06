import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export default function Toast({ toasts, onDismiss }) {
  if (toasts.length === 0) return null;

  const getToastIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={18} />;
      case 'danger':
        return <AlertCircle size={18} />;
      case 'info':
      default:
        return <Info size={18} />;
    }
  };

  return (
    <div className="toast-container" aria-live="assertive">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`toast-item ${toast.type} ${toast.isRemoving ? 'removing' : ''}`}
          role="alert"
        >
          <div className="toast-icon-wrapper">
            {getToastIcon(toast.type)}
          </div>
          <span className="toast-message">{toast.message}</span>
          <button 
            onClick={() => onDismiss(toast.id)} 
            className="toast-close-btn"
            title="Dismiss notification"
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
