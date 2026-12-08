const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STUDENT_ID_REGEX = /^[A-Za-z0-9][A-Za-z0-9-_]{2,19}$/;
const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,79}$/;

/**
 * Validates all student registration/edit form fields.
 * Checks required fields, formats, ranges, and uniqueness against existing students.
 */
export function validateStudentForm(values, existingStudents = [], editingId = null) {
  const errors = {};

  const fullName = (values.fullName || '').trim();
  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  } else if (!NAME_REGEX.test(fullName)) {
    errors.fullName = 'Enter a valid name using letters, spaces, dots, or hyphens.';
  }

  const studentId = (values.studentId || '').trim();
  if (!studentId) {
    errors.studentId = 'Student ID is required.';
  } else if (!STUDENT_ID_REGEX.test(studentId)) {
    errors.studentId = 'Use 3–20 characters (letters, numbers, hyphens, or underscores).';
  } else {
    const duplicateId = existingStudents.some(
      (s) =>
        s.id !== editingId &&
        s.studentId.trim().toLowerCase() === studentId.toLowerCase()
    );
    if (duplicateId) {
      errors.studentId = 'This Student ID is already registered.';
    }
  }

  const email = (values.email || '').trim();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address (e.g., name@campus.edu).';
  } else {
    const duplicateEmail = existingStudents.some(
      (s) => s.id !== editingId && s.email.trim().toLowerCase() === email.toLowerCase()
    );
    if (duplicateEmail) {
      errors.email = 'This email address is already linked to another student.';
    }
  }

  const phone = (values.phone || '').trim();
  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!/^[+\d\s()-]{7,20}$/.test(phone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number with 10 to 15 digits.';
  }

  const dob = (values.dateOfBirth || '').trim();
  if (!dob) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else {
    const birthDate = new Date(dob);
    const today = new Date();
    if (Number.isNaN(birthDate.getTime())) {
      errors.dateOfBirth = 'Enter a valid date.';
    } else if (birthDate > today) {
      errors.dateOfBirth = 'Date of birth cannot be in the future.';
    } else {
      const age = calculateAge(dob);
      if (age < 15 || age > 85) {
        errors.dateOfBirth = 'Student age must be between 15 and 85 years.';
      }
    }
  }

  if (!values.course) {
    errors.course = 'Please select a course.';
  }

  if (!values.semester) {
    errors.semester = 'Please select a semester.';
  }

  const gpaRaw = String(values.gpa ?? '').trim();
  if (gpaRaw !== '') {
    const gpaNum = Number(gpaRaw);
    if (Number.isNaN(gpaNum) || gpaNum < 0 || gpaNum > 10) {
      errors.gpa = 'CGPA must be a number between 0.00 and 10.00.';
    }
  }

  if (!values.enrollmentDate) {
    errors.enrollmentDate = 'Enrollment date is required.';
  }

  const address = (values.address || '').trim();
  if (!address) {
    errors.address = 'Address is required.';
  } else if (address.length < 5) {
    errors.address = 'Please enter a complete address (at least 5 characters).';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

export function calculateAge(dateString) {
  if (!dateString) return null;
  const birth = new Date(dateString);
  if (Number.isNaN(birth.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

export function formatDisplayDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function suggestNextStudentId(students = []) {
  const year = new Date().getFullYear();
  let maxSeq = 100;
  for (const s of students) {
    const match = String(s.studentId).match(/(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (!Number.isNaN(num) && num >= maxSeq && num < 9999) {
        maxSeq = num;
      }
    }
  }
  return `STU-${year}-${maxSeq + 1}`;
}
