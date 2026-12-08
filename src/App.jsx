import { useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_STUDENTS } from './data/initialStudents';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import StudentForm from './components/StudentForm';
import SearchFilterBar from './components/SearchFilterBar';
import StudentList from './components/StudentList';
import StudentDetailModal from './components/StudentDetailModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Toast from './components/Toast';

const STORAGE_KEY = 'campusledger_students_v1';

function loadSavedStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STUDENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_STUDENTS;
  } catch {
    return INITIAL_STUDENTS;
  }
}

export default function App() {
  const [students, setStudents] = useState(loadSavedStudents);
  const [editingStudent, setEditingStudent] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'cards' : 'table'
  );
  const [toast, setToast] = useState(null);

  const formRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [students]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  const handleSubmitStudent = (formData) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudent.id ? { ...s, ...formData } : s))
      );
      showToast(`Updated record for ${formData.fullName}.`);
      setEditingStudent(null);
      return;
    }

    const newStudent = {
      ...formData,
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `stu-${Date.now()}`,
      createdAt: Date.now(),
    };

    setStudents((prev) => [newStudent, ...prev]);
    showToast(`Registered ${formData.fullName} (${formData.studentId}).`);
  };

  const handleStartEdit = (student) => {
    setEditingStudent(student);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  const handleConfirmDelete = (id) => {
    const target = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingStudent && editingStudent.id === id) {
      setEditingStudent(null);
    }
    if (selectedStudent && selectedStudent.id === id) {
      setSelectedStudent(null);
    }
    setStudentToDelete(null);
    if (target) {
      showToast(`Deleted ${target.fullName} from the registry.`);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCourseFilter('ALL');
    setStatusFilter('ALL');
    setSortBy('recent');
  };

  const handleResetDemo = () => {
    setStudents(INITIAL_STUDENTS);
    setEditingStudent(null);
    setSelectedStudent(null);
    setStudentToDelete(null);
    handleClearFilters();
    showToast('Restored default sample student records.');
  };

  const handleExportCsv = () => {
    if (students.length === 0) return;
    const headers = [
      'Student ID',
      'Full Name',
      'Email',
      'Phone',
      'Date of Birth',
      'Gender',
      'Course',
      'Semester',
      'CGPA',
      'Status',
      'Enrollment Date',
      'Address',
      'Notes',
    ];

    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = students.map((s) =>
      [
        s.studentId,
        s.fullName,
        s.email,
        s.phone,
        s.dateOfBirth,
        s.gender,
        s.course,
        s.semester,
        s.gpa,
        s.status,
        s.enrollmentDate,
        s.address,
        s.notes,
      ]
        .map(escapeCell)
        .join(',')
    );

    const csvContent = [headers.map(escapeCell).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `student-registry-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported student records to CSV.');
  };

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = students.filter((s) => {
      if (courseFilter !== 'ALL' && s.course !== courseFilter) return false;
      if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
      if (!q) return true;

      return (
        s.fullName.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.course.toLowerCase().includes(q) ||
        s.phone.toLowerCase().includes(q)
      );
    });

    const sorted = [...filtered];
    if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.fullName.localeCompare(b.fullName));
    } else if (sortBy === 'id-asc') {
      sorted.sort((a, b) => a.studentId.localeCompare(b.studentId));
    } else if (sortBy === 'gpa-desc') {
      sorted.sort((a, b) => (Number(b.gpa) || -1) - (Number(a.gpa) || -1));
    } else {
      sorted.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }

    return sorted;
  }, [students, searchQuery, courseFilter, statusFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    courseFilter !== 'ALL' ||
    statusFilter !== 'ALL' ||
    sortBy !== 'recent';

  return (
    <div className="app-shell">
      <Header
        totalCount={students.length}
        onExportCsv={handleExportCsv}
        onResetSample={handleResetDemo}
        onFocusForm={() => {
          formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <main className="main-container">
        <StatsBar students={students} />

        <div className="workspace-grid">
          <StudentForm
            formRef={formRef}
            editingStudent={editingStudent}
            existingStudents={students}
            onSubmitStudent={handleSubmitStudent}
            onCancelEdit={handleCancelEdit}
          />

          <section className="panel directory-panel" aria-labelledby="directory-heading">
            <div className="panel-header">
              <div>
                <h2 id="directory-heading">Student Directory</h2>
                <p className="panel-subtitle">
                  Showing {filteredStudents.length} of {students.length}{' '}
                  {students.length === 1 ? 'student' : 'students'}
                </p>
              </div>
            </div>

            <SearchFilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              courseFilter={courseFilter}
              onCourseFilterChange={setCourseFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
            />

            <StudentList
              students={filteredStudents}
              totalCount={students.length}
              viewMode={viewMode}
              editingId={editingStudent ? editingStudent.id : null}
              onViewStudent={setSelectedStudent}
              onEditStudent={handleStartEdit}
              onRequestDelete={setStudentToDelete}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
            />
          </section>
        </div>
      </main>

      <StudentDetailModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
        onEdit={handleStartEdit}
        onDelete={setStudentToDelete}
      />

      <DeleteConfirmModal
        student={studentToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={() => setStudentToDelete(null)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
