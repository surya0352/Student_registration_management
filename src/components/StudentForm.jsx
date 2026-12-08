import { useEffect, useState } from 'react';
import { UserPlus, Save, X, Sparkles, AlertCircle } from 'lucide-react';
import {
  COURSES,
  SEMESTERS,
  STATUSES,
  GENDERS,
  EMPTY_FORM_VALUES,
} from '../data/initialStudents';
import { validateStudentForm, suggestNextStudentId } from '../utils/validation';

export default function StudentForm({
  editingStudent,
  existingStudents,
  onSubmitStudent,
  onCancelEdit,
  formRef,
}) {
  const isEditing = Boolean(editingStudent);

  const [values, setValues] = useState(() => ({
    ...EMPTY_FORM_VALUES,
    studentId: suggestNextStudentId(existingStudents),
  }));
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setValues({
        studentId: editingStudent.studentId || '',
        fullName: editingStudent.fullName || '',
        email: editingStudent.email || '',
        phone: editingStudent.phone || '',
        dateOfBirth: editingStudent.dateOfBirth || '',
        gender: editingStudent.gender || GENDERS[0],
        course: editingStudent.course || COURSES[0],
        semester: editingStudent.semester || SEMESTERS[0],
        gpa: editingStudent.gpa ?? '',
        status: editingStudent.status || 'Active',
        enrollmentDate:
          editingStudent.enrollmentDate || new Date().toISOString().slice(0, 10),
        address: editingStudent.address || '',
        notes: editingStudent.notes || '',
      });
      setTouched({});
      setErrors({});
    } else {
      setValues({
        ...EMPTY_FORM_VALUES,
        studentId: suggestNextStudentId(existingStudents),
      });
      setTouched({});
      setErrors({});
    }
  }, [editingStudent]);

  const runValidation = (nextValues) => {
    const { errors: nextErrors } = validateStudentForm(
      nextValues,
      existingStudents,
      editingStudent ? editingStudent.id : null
    );
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      setErrors(runValidation(nextValues));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const nextTouched = { ...touched, [name]: true };
    setTouched(nextTouched);
    setErrors(runValidation(values));
  };

  const handleReset = () => {
    if (isEditing) {
      onCancelEdit();
      return;
    }
    setValues({
      ...EMPTY_FORM_VALUES,
      studentId: suggestNextStudentId(existingStudents),
    });
    setTouched({});
    setErrors({});
  };

  const handleAutoId = () => {
    const generated = suggestNextStudentId(existingStudents);
    const nextValues = { ...values, studentId: generated };
    setValues(nextValues);
    if (touched.studentId) {
      setErrors(runValidation(nextValues));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const { errors: validationErrors, isValid } = validateStudentForm(
      values,
      existingStudents,
      editingStudent ? editingStudent.id : null
    );
    setErrors(validationErrors);

    if (!isValid) return;

    const cleaned = {
      ...values,
      studentId: values.studentId.trim(),
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      gpa: values.gpa === '' ? '' : Number(values.gpa).toFixed(2),
      address: values.address.trim(),
      notes: values.notes.trim(),
    };

    onSubmitStudent(cleaned);

    if (!isEditing) {
      const nextPreview = [
        ...existingStudents,
        { ...cleaned, id: 'temp-preview' },
      ];
      setValues({
        ...EMPTY_FORM_VALUES,
        studentId: suggestNextStudentId(nextPreview),
      });
      setTouched({});
      setErrors({});
    }
  };

  const fieldError = (name) => (touched[name] && errors[name] ? errors[name] : '');

  return (
    <section
      ref={formRef}
      className={`panel form-panel ${isEditing ? 'is-editing' : ''}`}
      aria-labelledby="student-form-heading"
    >
      <div className="panel-header">
        <div>
          <div className="panel-title-row">
            <h2 id="student-form-heading">
              {isEditing ? 'Edit Student Record' : 'Register New Student'}
            </h2>
            {isEditing && <span className="edit-pill">Editing</span>}
          </div>
          <p className="panel-subtitle">
            {isEditing
              ? `Updating profile for ${editingStudent.fullName}`
              : 'Complete required fields marked with * to enroll a student.'}
          </p>
        </div>

        {isEditing && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onCancelEdit}
          >
            <X size={15} />
            <span>Cancel</span>
          </button>
        )}
      </div>

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <div className="label-row">
              <label htmlFor="studentId">
                Student ID <span className="req">*</span>
              </label>
              {!isEditing && (
                <button
                  type="button"
                  className="text-action"
                  onClick={handleAutoId}
                  title="Generate next available ID"
                >
                  <Sparkles size={12} />
                  <span>Auto ID</span>
                </button>
              )}
            </div>
            <input
              id="studentId"
              name="studentId"
              type="text"
              placeholder="e.g., STU-2026-107"
              value={values.studentId}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('studentId'))}
              className={fieldError('studentId') ? 'has-error' : ''}
            />
            {fieldError('studentId') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('studentId')}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="fullName">
              Full Name <span className="req">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="e.g., Diya Kulkarni"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('fullName'))}
              className={fieldError('fullName') ? 'has-error' : ''}
            />
            {fieldError('fullName') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('fullName')}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="email">
              Email Address <span className="req">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@campus.edu"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('email'))}
              className={fieldError('email') ? 'has-error' : ''}
            />
            {fieldError('email') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('email')}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="phone">
              Phone Number <span className="req">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('phone'))}
              className={fieldError('phone') ? 'has-error' : ''}
            />
            {fieldError('phone') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('phone')}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="dateOfBirth">
              Date of Birth <span className="req">*</span>
            </label>
            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={values.dateOfBirth}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('dateOfBirth'))}
              className={fieldError('dateOfBirth') ? 'has-error' : ''}
            />
            {fieldError('dateOfBirth') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('dateOfBirth')}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={values.gender}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="course">
              Course / Program <span className="req">*</span>
            </label>
            <select
              id="course"
              name="course"
              value={values.course}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('course'))}
              className={fieldError('course') ? 'has-error' : ''}
            >
              {COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            {fieldError('course') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('course')}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="semester">
              Semester <span className="req">*</span>
            </label>
            <select
              id="semester"
              name="semester"
              value={values.semester}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {SEMESTERS.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={values.status}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="gpa">CGPA (0.00 – 10.00)</label>
            <input
              id="gpa"
              name="gpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              placeholder="e.g., 8.75"
              value={values.gpa}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('gpa'))}
              className={fieldError('gpa') ? 'has-error' : ''}
            />
            {fieldError('gpa') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('gpa')}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="enrollmentDate">
              Enrollment Date <span className="req">*</span>
            </label>
            <input
              id="enrollmentDate"
              name="enrollmentDate"
              type="date"
              value={values.enrollmentDate}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('enrollmentDate'))}
              className={fieldError('enrollmentDate') ? 'has-error' : ''}
            />
            {fieldError('enrollmentDate') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('enrollmentDate')}
              </span>
            )}
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="address">
              Address <span className="req">*</span>
            </label>
            <input
              id="address"
              name="address"
              type="text"
              placeholder="Street, City, State"
              value={values.address}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldError('address'))}
              className={fieldError('address') ? 'has-error' : ''}
            />
            {fieldError('address') && (
              <span className="error-msg" role="alert">
                <AlertCircle size={13} />
                {fieldError('address')}
              </span>
            )}
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="notes">Academic Notes (Optional)</label>
            <textarea
              id="notes"
              name="notes"
              rows={2}
              placeholder="Clubs, scholarship, mentor notes..."
              value={values.notes}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
          >
            {isEditing ? 'Discard Changes' : 'Clear Form'}
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? <Save size={16} /> : <UserPlus size={16} />}
            <span>{isEditing ? 'Save Changes' : 'Register Student'}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
