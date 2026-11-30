import { h } from 'preact';
import { useEffect, useId, useRef } from 'preact/hooks';

export type ConfirmState = {
  title: string;
  description: string;
  confirmLabel: string;
  danger?: boolean;
  onConfirm: () => void | Promise<void>;
};

type ConfirmDialogProps = {
  request: ConfirmState | null;
  onDismiss: () => void;
};

export function ConfirmDialog({ request, onDismiss }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (request && !dialog.open) {
      dialog.returnValue = '';
      dialog.showModal();
    } else if (!request && dialog.open) {
      dialog.close();
    }
  }, [request]);

  const handleClose = (): void => {
    const dialog = dialogRef.current;
    const choice = dialog?.returnValue || '';
    if (dialog) {
      dialog.returnValue = '';
    }
    const activeReq = request;
    onDismiss();
    if (choice === 'confirm' && activeReq) {
      void activeReq.onConfirm();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClose={handleClose}
      {...({ closedby: 'closerequest' } as Record<string, unknown>)}
    >
      {request && (
        <div class="dialog-shell">
          <div class="dialog-header">
            <h1 id={titleId}>{request.title}</h1>
          </div>
          <p id={descId}>{request.description}</p>
          <form method="dialog" class="dialog-footer">
            <button type="submit" value="cancel" class="btn" autofocus>
              Cancel
            </button>
            <button type="submit" value="confirm" class={request.danger ? 'btn btn-danger' : 'btn btn-primary'}>
              {request.confirmLabel}
            </button>
          </form>
        </div>
      )}
    </dialog>
  );
}
