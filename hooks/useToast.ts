import { useCallback } from 'react';
import { appEvents, EVENTS, ToastPayload } from '@/services/eventEmitter';

export function useToast() {
  const showToast = useCallback((message: string, severity: ToastPayload['severity'] = 'info') => {
    appEvents.emit<ToastPayload>(EVENTS.TOAST, { message, severity });
  }, []);

  return {
    showToast,
    success: (message: string) => showToast(message, 'success'),
    error: (message: string) => showToast(message, 'error'),
    info: (message: string) => showToast(message, 'info'),
  };
}
