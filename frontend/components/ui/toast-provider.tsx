"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Check, X } from "lucide-react";

type ToastContextValue = { showToast: (message: string) => void };
const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const timeoutRef = useRef<number | undefined>(undefined);
  const showToast = useCallback((next: string) => {
    window.clearTimeout(timeoutRef.current);
    setMessage(next);
    timeoutRef.current = window.setTimeout(() => setMessage(""), 3200);
  }, []);
  return <ToastContext.Provider value={{ showToast }}>{children}{message && <div className="toast" role="status"><span className="toast-check"><Check size={14} /></span>{message}<button aria-label="Dismiss notification" onClick={() => { window.clearTimeout(timeoutRef.current); setMessage(""); }}><X size={15} /></button></div>}</ToastContext.Provider>;
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}
