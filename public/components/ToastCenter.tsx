import { h } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';

export type ToastKind = 'info' | 'success' | 'error';

export type ToastMessage = {
  id: number;
  kind: ToastKind;
  text: string;
};

type ToastCenterProps = {
  toasts: ToastMessage[];
  modalOpen: boolean;
  onDismiss: (id: number) => void;
};

export function ToastCenter({ toasts, modalOpen, onDismiss }: ToastCenterProps) {
  const regionRef = useRef<HTMLDivElement | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');
  const pausedIdsRef = useRef<Set<number>>(new Set());
  const lastAnnouncedIdRef = useRef<number>(0);

  const visibleToasts = modalOpen ? [] : toasts;

  useEffect(() => {
    const el = regionRef.current as (HTMLDivElement & { showPopover?: () => void; hidePopover?: () => void }) | null;
    if (!el || typeof el.showPopover !== 'function' || typeof el.hidePopover !== 'function') return;
    try {
      if (visibleToasts.length > 0) {
        if (!el.matches(':popover-open')) {
          el.showPopover();
        }
      } else if (el.matches(':popover-open')) {
        el.hidePopover();
      }
    } catch {
      // Fallback when popover state transitions concurrently
    }
  }, [visibleToasts.length]);

  useEffect(() => {
    if (visibleToasts.length === 0) return;
    const latest = visibleToasts[visibleToasts.length - 1];
    if (latest.id === lastAnnouncedIdRef.current) return;
    lastAnnouncedIdRef.current = latest.id;

    const docWithAriaNotify = typeof document !== 'undefined'
      ? (document as Document & { ariaNotify?: (msg: string) => void })
      : null;
    if (docWithAriaNotify && typeof docWithAriaNotify.ariaNotify === 'function') {
      docWithAriaNotify.ariaNotify(latest.text);
    } else {
      setLiveAnnouncement(latest.text);
    }
  }, [visibleToasts]);

  useEffect(() => {
    if (visibleToasts.length === 0) return;
    const timer = setInterval(() => {
      for (const t of visibleToasts) {
        if (!pausedIdsRef.current.has(t.id) && t.kind !== 'error') {
          onDismiss(t.id);
          break;
        }
      }
    }, 5500);
    return () => clearInterval(timer);
  }, [visibleToasts, onDismiss]);

  const handleManualClose = (id: number, idx: number): void => {
    onDismiss(id);
    requestAnimationFrame(() => {
      const region = regionRef.current;
      if (!region) return;
      const buttons = region.querySelectorAll<HTMLButtonElement>('button[data-toast-close]');
      const nextBtn = buttons[Math.min(idx, buttons.length - 1)];
      nextBtn?.focus();
    });
  };

  return (
    <div>
      {liveAnnouncement && <p class="visually-hidden">Screen reader announcements</p>}
      <div aria-live="polite" class="visually-hidden">
        {liveAnnouncement}
      </div>
      <div
        ref={regionRef}
        role="region"
        aria-label="Notifications"
        class="toast-region"
        hidden={visibleToasts.length === 0}
        {...({ popover: 'manual' } as Record<string, unknown>)}
      >
        {visibleToasts.map((t, idx) => (
          <div
            key={t.id}
            class={`toast-item toast-${t.kind}`}
            onFocusIn={() => pausedIdsRef.current.add(t.id)}
            onFocusOut={() => pausedIdsRef.current.delete(t.id)}
            onMouseEnter={() => pausedIdsRef.current.add(t.id)}
            onMouseLeave={() => pausedIdsRef.current.delete(t.id)}
          >
            <span>{t.text}</span>
            <button
              type="button"
              data-toast-close="true"
              class="btn btn-sm"
              aria-label={`Dismiss notification: ${t.text}`}
              onClick={() => handleManualClose(t.id, idx)}
            >
              Close
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
