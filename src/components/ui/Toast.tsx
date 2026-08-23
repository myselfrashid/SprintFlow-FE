"use client";

import { CheckCircleIcon, XIcon } from "@phosphor-icons/react";
import { useEffect } from "react";

interface ToastProps {
  message: string;
  onClose: () => void;
}

const Toast = ({ message, onClose }: ToastProps) => {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 3000);
    return () => window.clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      role="status"
      className="fixed bottom-4 right-4 z-[80] flex max-w-sm items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary shadow-lg"
    >
      <CheckCircleIcon size={20} weight="fill" className="shrink-0 text-success" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ml-1 rounded p-1 text-text-muted hover:bg-surface-muted"
        aria-label="Dismiss notification"
      >
        <XIcon size={14} />
      </button>
    </div>
  );
};

export default Toast;
