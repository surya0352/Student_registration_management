import { Users, CheckCircle2, BookOpen, Award } from 'lucide-react';

export default function StatsBar({ students }) {
  const totalStudents = students.length;
  const activeCount = students.filter((s) => s.status === 'Active').length;
  const uniqueCourses = new Set(students.map((s) => s.course)).size;

  const gpaStudents = students.filter((s) => s.gpa !== '' && !Number.isNaN(Number(s.gpa)));
  const avgGpa =
    gpaStudents.length > 0
      ? (
          gpaStudents.reduce((sum, s) => sum + Number(s.gpa), 0) / gpaStudents.length
        ).toFixed(2)
      : '—';

  const stats = [
    {
      label: 'Total Registered',
      value: totalStudents,
      sub: 'All academic cohorts',
      icon: Users,
      tone: 'indigo',
    },
    {
      label: 'Active Enrolled',
      value: activeCount,
      sub: totalStudents > 0 ? `${Math.round((activeCount / totalStudents) * 100)}% of total` : 'No records',
      icon: CheckCircle2,
      tone: 'emerald',
    },
    {
      label: 'Programs Active',
      value: uniqueCourses,
      sub: 'Distinct courses',
      icon: BookOpen,
      tone: 'amber',
    },
    {
      label: 'Average CGPA',
      value: avgGpa,
      sub: gpaStudents.length > 0 ? `Across ${gpaStudents.length} graded` : 'No grades yet',
      icon: Award,
      tone: 'sky',
    },
  ];

  return (
    <section className="stats-grid" aria-label="Student summary statistics">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <article key={item.label} className={`stat-card stat-${item.tone}`}>
            <div className="stat-top">
              <span className="stat-label">{item.label}</span>
              <span className="stat-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
            </div>
            <div className="stat-value">{item.value}</div>
            <div className="stat-sub">{item.sub}</div>
          </article>
        );
      })}
    </section>
  );
}
