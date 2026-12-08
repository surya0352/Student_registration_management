import { useEffect } from 'react';
import {
  X,
  Mail,
  Phone,
  Calendar,
  MapPin,
  BookOpen,
  Award,
  User,
  Pencil,
  Trash2,
  FileText,
} from 'lucide-react';
import {
  calculateAge,
  formatDisplayDate,
  getInitials,
} from '../utils/validation';

const STATUS_CLASS = {
  Active: 'status-active',
  'On Leave': 'status-leave',
  Probation: 'status-probation',
  Graduated: 'status-graduated',
};

export default function StudentDetailModal({
  student,
  onClose,
  onEdit,
  onDelete,
}) {
  useEffect(() => {
    if (!student) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onClose]);

  if (!student) return null;

  const age = calculateAge(student.dateOfBirth);
  const statusClass = STATUS_CLASS[student.status] || 'status-active';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-detail">
        <div className="detail-banner">
          <div className="detail-identity">
            <div className="avatar avatar-lg" aria-hidden="true">
              {getInitials(student.fullName)}
            </div>
            <div>
              <div className="detail-badges">
                <span className="student-id-code">{student.studentId}</span>
                <span className={`status-badge ${statusClass}`}>{student.status}</span>
              </div>
              <h2 id="detail-modal-title" className="detail-name">
                {student.fullName}
              </h2>
              <p className="detail-course">
                {student.course} · {student.semester}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close student details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">
              <Mail size={14} aria-hidden="true" /> Email
            </span>
            <span className="detail-value">{student.email}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              <Phone size={14} aria-hidden="true" /> Phone
            </span>
            <span className="detail-value">{student.phone}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              <Calendar size={14} aria-hidden="true" /> Date of Birth
            </span>
            <span className="detail-value">
              {formatDisplayDate(student.dateOfBirth)}
              {age !== null ? ` (${age} yrs)` : ''}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              <User size={14} aria-hidden="true" /> Gender
            </span>
            <span className="detail-value">{student.gender || '—'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              <Award size={14} aria-hidden="true" /> Current CGPA
            </span>
            <span className="detail-value">
              {student.gpa ? `${student.gpa} / 10.00` : 'Not graded yet'}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              <BookOpen size={14} aria-hidden="true" /> Enrolled On
            </span>
            <span className="detail-value">
              {formatDisplayDate(student.enrollmentDate)}
            </span>
          </div>

          <div className="detail-item detail-item-full">
            <span className="detail-label">
              <MapPin size={14} aria-hidden="true" /> Address
            </span>
            <span className="detail-value">{student.address}</span>
          </div>

          <div className="detail-item detail-item-full">
            <span className="detail-label">
              <FileText size={14} aria-hidden="true" /> Academic Notes
            </span>
            <span className="detail-value detail-notes">
              {student.notes ? student.notes : 'No additional notes recorded.'}
            </span>
          </div>
        </div>

        <div className="modal-footer modal-footer-split">
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => {
              onClose();
              onDelete(student);
            }}
          >
            <Trash2 size={15} />
            <span>Delete Record</span>
          </button>

          <div className="modal-footer-right">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onClose();
                onEdit(student);
              }}
            >
              <Pencil size={15} />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
