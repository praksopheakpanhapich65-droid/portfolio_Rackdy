import React, { useLayoutEffect, useRef } from 'react';

export default function PreviewDialog({ title, label, onClose, actions, children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="work-preview"
      onCancel={onClose}
      aria-labelledby="preview-title"
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            {label && <span className="work-category-chip">{label}</span>}
            <h2 id="preview-title" className="modal-title">{title}</h2>
          </div>
          <div className="modal-header-actions">
            {actions}
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close preview">✕</button>
          </div>
        </div>
        {children}
      </div>
    </dialog>
  );
}
