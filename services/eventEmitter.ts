type Listener<T = unknown> = (payload: T) => void;

class EventEmitter {
  private listeners = new Map<string, Set<Listener>>();

  on<T = unknown>(event: string, listener: Listener<T>) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(listener as Listener);
    return () => this.off(event, listener);
  }

  off<T = unknown>(event: string, listener: Listener<T>) {
    this.listeners.get(event)?.delete(listener as Listener);
  }

  emit<T = unknown>(event: string, payload: T) {
    this.listeners.get(event)?.forEach((fn) => fn(payload));
  }
}

export const appEvents = new EventEmitter();

export interface ToastPayload {
  severity: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

export const EVENTS = {
  TOAST: 'app:toast',
} as const;
