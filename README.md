# Dayflow - Human Resource Management System

**Every workday, perfectly aligned.**

A modern, responsive HRMS built with HTML, CSS, JavaScript, and Tailwind CSS.

## Features

### Authentication
- ✅ Sign Up with Employee ID, Email, Password, and Role
- ✅ Sign In with Email and Password
- ✅ Role-based access (Admin/HR Officer vs Employee)

### Employee Dashboard
- 👤 Profile Management (View & Edit)
- 📅 Attendance Tracking (Check In/Out, Weekly View)
- 🏖️ Leave Management (Apply for leave, Track requests)
- 💰 Payroll View (Salary details, Breakdown)

### Admin/HR Dashboard
- 👥 Employee Management (Add, Edit, Delete employees)
- 📊 Attendance Management (View all records, Filter by employee/date)
- ✅ Leave Approvals (Approve/Reject leave requests)
- 💼 Payroll Management (View and update salaries)

## Color Palette

- Primary: `#647FBC` (Blue)
- Secondary: `#91ADC8` (Light Blue)
- Accent: `#AED6CF` (Teal)
- Background: `#FAFDD6` (Cream)

## Getting Started

1. Open `index.html` in your web browser
2. Sign up for a new account (choose Admin role for full access)
3. Sign in and start using the system

## File Structure

```
dayflow-hrms/
├── index.html              # Sign In page
├── signup.html             # Sign Up page
├── dashboard.html          # Main dashboard
├── profile.html            # Employee profile
├── attendance.html         # Employee attendance
├── leave.html              # Employee leave management
├── payroll.html            # Employee payroll view
├── employees.html          # Admin: Employee management
├── attendance-admin.html   # Admin: Attendance management
├── leave-admin.html        # Admin: Leave approvals
├── payroll-admin.html      # Admin: Payroll management
├── auth.js                 # Authentication logic
├── app.js                  # Common utilities
├── dashboard.js            # Dashboard functionality
├── profile.js              # Profile management
├── attendance.js           # Attendance tracking
├── leave.js                # Leave management
├── payroll.js              # Payroll view
├── employees.js            # Employee management (Admin)
├── attendance-admin.js     # Attendance management (Admin)
├── leave-admin.js          # Leave approvals (Admin)
├── payroll-admin.js        # Payroll management (Admin)
├── styles.css              # Custom styles
└── README.md               # This file
```

## Data Storage

The application uses **localStorage** to store data. All data persists in the browser's local storage:
- Users and authentication
- Employee profiles
- Attendance records
- Leave requests
- Payroll information

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Notes

- This is a front-end only application (no backend)
- All data is stored in browser localStorage
- Password security: In production, passwords should be hashed
- Email verification: Would be implemented with a backend service

## Future Enhancements

- Email & notification alerts
- Analytics & reports dashboard
- Salary slip PDF generation
- Advanced search and filtering
- Data export functionality

---

Made with ❤️ for efficient HR management


