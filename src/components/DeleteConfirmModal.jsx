import { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function DeleteConfirmModal({ student, onConfirm, onCancel }) {
  useEffect(() => {
    if (!student) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onCancel]);

  if (!student) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="modal-card modal-compact">
        <div className="modal-header">
          <div className="danger-badge" aria-hidden="true">
            <AlertTriangle size={20} />
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
          >
            <X size={18} />
          </button>
        </div>

        <h2 id="delete-modal-title" className="modal-title">
          Delete Student Record?
        </h2>
        <p className="modal-desc">
          You are about to permanently remove <strong>{student.fullName}</strong> (
          <code>{student.studentId}</code>) from the registry. This action cannot be
          undone.
        </p>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onConfirm(student.id)}
          >
            Delete Student
          </button>
        </div>
      </div>
    </div>
  );
}
