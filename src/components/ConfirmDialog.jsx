import { useEffect, useRef } from 'react';
import Button from './Button.jsx';

export default function ConfirmDialog({ open, title, children, confirmText, onConfirm, onCancel }) {
  const okRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    okRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);
  if (!open) return null;
  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(e) => e.stopPropagation()}>
        <h2 id="dialog-title">{title}</h2>
        <div className="dialog-body">{children}</div>
        <Button ref={okRef} onClick={onConfirm}>{confirmText}</Button>
        <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
      </div>
    </div>
  );
}
