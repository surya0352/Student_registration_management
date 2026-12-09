# CampusLedger — Student Registration & Management App

https://student-registration-management.onrender.com

A responsive React.js web application for registering, viewing, searching, editing, and managing student academic records.

## Key Features

- **Student Registration & Editing Form**: Controlled React form supporting both new registrations and inline editing of existing records with an `"Auto ID"` generator.
- **Comprehensive Form Validation**: Real-time field validation on blur and submit — checks required fields, name format, email format, phone digit count (10–15 digits), date of birth age bounds, CGPA range (`0.00`–`10.00`), and duplicate Student ID / Email prevention.
- **Directory & Full Profile View**: Toggle between a data table and a responsive card grid; click any student's name or **View** button to inspect their full profile modal.
- **Search, Filter & Sort**: Instant search across name, Student ID, email, course, and phone, combined with Course filter, Status filter (`Active`, `On Leave`, `Probation`, `Graduated`), and sorting (`Newest First`, `Name A–Z`, `Student ID`, `Highest CGPA`).
- **Safe Delete & Persistence**: Confirmation modal before removing records, automatic `localStorage` persistence, CSV export, and a **Reset Demo** option.
- **Responsive UI**: Adapts smoothly across desktop, tablet, and mobile viewports.

## Project Structure

```text
src/
├── components/
│   ├── DeleteConfirmModal.jsx
│   ├── Header.jsx
│   ├── SearchFilterBar.jsx
│   ├── StatsBar.jsx
│   ├── StudentDetailModal.jsx
│   ├── StudentForm.jsx
│   ├── StudentList.jsx
│   └── Toast.jsx
├── data/
│   └── initialStudents.js
├── utils/
│   └── validation.js
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```
