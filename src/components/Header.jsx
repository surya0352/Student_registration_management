import { GraduationCap, Download, RotateCcw, UserPlus } from 'lucide-react';

export default function Header({ totalCount, onExportCsv, onResetSample, onFocusForm }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <GraduationCap size={22} />
          </div>
          <div>
            <h1>CampusLedger</h1>
            <p className="brand-subtitle">
              Student Registration &amp; Academic Records · {totalCount}{' '}
              {totalCount === 1 ? 'record' : 'records'}
            </p>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onResetSample}
            title="Restore default sample student records"
          >
            <RotateCcw size={16} />
            <span>Reset Demo</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onExportCsv}
            disabled={totalCount === 0}
            title="Download student directory as CSV"
          >
            <Download size={16} />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            className="btn btn-primary mobile-only-btn"
            onClick={onFocusForm}
          >
            <UserPlus size={16} />
            <span>Register</span>
          </button>
        </div>
      </div>
    </header>
  );
}
