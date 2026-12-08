import { Eye, Pencil, Trash2, Mail, Phone, GraduationCap, Users } from 'lucide-react';
import { getInitials } from '../utils/validation';

const STATUS_CLASS = {
  Active: 'status-active',
  'On Leave': 'status-leave',
  Probation: 'status-probation',
  Graduated: 'status-graduated',
};

export default function StudentList({
  students,
  totalCount,
  viewMode,
  editingId,
  onViewStudent,
  onEditStudent,
  onRequestDelete,
  hasActiveFilters,
  onClearFilters,
}) {
  if (totalCount === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">
          <Users size={28} />
        </div>
        <h3>No students registered yet</h3>
        <p>Use the registration form to add your first student record.</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">
          <Users size={28} />
        </div>
        <h3>No matching student records</h3>
        <p>Try adjusting your search query or active filters.</p>
        {hasActiveFilters && (
          <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
            Clear All Filters
          </button>
        )}
      </div>
    );
  }

  if (viewMode === 'cards') {
    return (
      <div className="cards-grid">
        {students.map((student) => {
          const statusClass = STATUS_CLASS[student.status] || 'status-active';
          const isEditing = editingId === student.id;
          return (
            <article
              key={student.id}
              className={`student-card ${isEditing ? 'is-editing-row' : ''}`}
            >
              <div className="card-top">
                <div className="student-identity">
                  <div className="avatar" aria-hidden="true">
                    {getInitials(student.fullName)}
                  </div>
                  <div>
                    <h3 className="student-name">{student.fullName}</h3>
                    <span className="student-id-code">{student.studentId}</span>
                  </div>
                </div>
                <span className={`status-badge ${statusClass}`}>{student.status}</span>
              </div>

              <div className="card-meta">
                <div className="meta-line">
                  <GraduationCap size={14} aria-hidden="true" />
                  <span>
                    {student.course} · {student.semester}
                  </span>
                </div>
                <div className="meta-line">
                  <Mail size={14} aria-hidden="true" />
                  <span className="truncate">{student.email}</span>
                </div>
                <div className="meta-line">
                  <Phone size={14} aria-hidden="true" />
                  <span>{student.phone}</span>
                </div>
              </div>

              <div className="card-footer">
                <div className="gpa-chip">
                  <span>CGPA</span>
                  <strong>{student.gpa ? student.gpa : '—'}</strong>
                </div>

                <div className="row-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onViewStudent(student)}
                    title="View full details"
                    aria-label={`View details for ${student.fullName}`}
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onEditStudent(student)}
                    title="Edit student"
                    aria-label={`Edit ${student.fullName}`}
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn-danger"
                    onClick={() => onRequestDelete(student)}
                    title="Delete student"
                    aria-label={`Delete ${student.fullName}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Course &amp; Term</th>
            <th>Contact</th>
            <th>CGPA</th>
            <th>Status</th>
            <th className="th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => {
            const statusClass = STATUS_CLASS[student.status] || 'status-active';
            const isEditing = editingId === student.id;
            return (
              <tr key={student.id} className={isEditing ? 'is-editing-row' : ''}>
                <td>
                  <div className="student-identity">
                    <div className="avatar avatar-sm" aria-hidden="true">
                      {getInitials(student.fullName)}
                    </div>
                    <div>
                      <button
                        type="button"
                        className="name-link"
                        onClick={() => onViewStudent(student)}
                      >
                        {student.fullName}
                      </button>
                      <div className="student-id-code">{student.studentId}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="cell-primary">{student.course}</div>
                  <div className="cell-secondary">{student.semester}</div>
                </td>
                <td>
                  <div className="cell-primary">{student.email}</div>
                  <div className="cell-secondary">{student.phone}</div>
                </td>
                <td>
                  <span className="gpa-value">
                    {student.gpa ? student.gpa : '—'}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${statusClass}`}>{student.status}</span>
                </td>
                <td>
                  <div className="row-actions row-actions-end">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onViewStudent(student)}
                      title="View full details"
                      aria-label={`View details for ${student.fullName}`}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onEditStudent(student)}
                      title="Edit student"
                      aria-label={`Edit ${student.fullName}`}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn-danger"
                      onClick={() => onRequestDelete(student)}
                      title="Delete student"
                      aria-label={`Delete ${student.fullName}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
