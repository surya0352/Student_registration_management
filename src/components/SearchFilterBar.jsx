import { Search, X, LayoutGrid, TableProperties } from 'lucide-react';
import { COURSES, STATUSES } from '../data/initialStudents';

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  courseFilter,
  onCourseFilterChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  hasActiveFilters,
  onClearFilters,
}) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <Search size={16} className="search-icon" aria-hidden="true" />
        <input
          type="search"
          aria-label="Search students"
          placeholder="Search by name, ID, email, course, or phone..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search query"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="toolbar-controls">
        <select
          aria-label="Filter by course"
          value={courseFilter}
          onChange={(e) => onCourseFilterChange(e.target.value)}
        >
          <option value="ALL">All Courses</option>
          {COURSES.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
        >
          <option value="ALL">All Statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort students"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="recent">Newest First</option>
          <option value="name-asc">Name (A–Z)</option>
          <option value="id-asc">Student ID</option>
          <option value="gpa-desc">Highest CGPA</option>
        </select>

        <div className="view-toggle" role="group" aria-label="View layout">
          <button
            type="button"
            className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => onViewModeChange('table')}
            title="Table view"
            aria-pressed={viewMode === 'table'}
          >
            <TableProperties size={16} />
          </button>
          <button
            type="button"
            className={`toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => onViewModeChange('cards')}
            title="Card view"
            aria-pressed={viewMode === 'cards'}
          >
            <LayoutGrid size={16} />
          </button>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClearFilters}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
