

## Budget Planner App

A professional finance dashboard with demo auth, income/expense tracking, and visual analytics — all using localStorage.

### Pages & Auth
- **Login & Signup pages** with localStorage-based credentials, form validation, and redirect to dashboard
- **Protected routes** — unauthenticated users redirected to login
- **Persistent session** via `currentUser` in localStorage

### Dashboard
- Summary cards showing **Total Balance, Total Income, Total Expenses** (₹ currency)
- **Pie chart** (using recharts, already available via shadcn/ui chart component) showing income vs expenses breakdown
- Recent transactions overview

### Income Page
- Form with **amount** and **description** fields
- List of income entries with delete functionality
- Data persisted per-user in localStorage

### Expense Page
- Form with **amount**, **description**, and **category** (Food, Travel, Bills, Shopping, Entertainment, Health, Education, Other)
- List of expense entries with delete, filterable by category
- Data persisted per-user in localStorage

### Navigation & Layout
- Sidebar navigation with icons for Dashboard, Income, Expenses, and Logout
- Collapsible on mobile (responsive hamburger menu)
- Clean, modern card-based UI with shadows and rounded corners

### Design
- Professional finance-app aesthetic with a clean color palette
- Indian Rupee (₹) symbol throughout
- Fully responsive for mobile and desktop

