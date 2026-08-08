# Expense Management System

A full-stack web-based Expense Management System built using the MERN stack to manage employee expenses through a structured approval, review, and reimbursement workflow.

The system provides dedicated functionality for **Employees, Managers, Finance users, and Administrators**, allowing organizations to manage expenses, receipts, categories, approvals, reimbursements, users, and administrative operations from a centralized application.

---

## 📌 Project Overview

Managing employee expenses manually can become difficult as the number of employees and expense transactions increases.

This project provides a centralized system where:

* Employees can create and submit expenses.
* Employees can attach receipts to their expenses.
* Managers can review submitted expenses.
* Managers can approve or reject expenses.
* Finance users can review manager-approved expenses.
* Finance users can approve, reject, and reimburse expenses.
* Administrators can manage users, categories, and expenses across the system.
* Users can search, filter, sort, and paginate relevant data.

The application follows a **role-based access control** approach so that users can access only the operations relevant to their role.

---

# 🎯 Project Objectives

The main objectives of the project are:

* Digitize employee expense management.
* Reduce manual expense processing.
* Provide a structured expense approval workflow.
* Maintain centralized expense information.
* Allow employees to track their submitted expenses.
* Provide managers with an approval mechanism.
* Provide finance teams with reimbursement management.
* Provide administrators with system-wide management capabilities.
* Support receipt upload and preview.
* Provide searching, filtering, and pagination for large datasets.
* Build a maintainable and modular full-stack application.

---

# 👥 User Roles

The application contains four major roles.

| Role         | Responsibility                                      |
| ------------ | --------------------------------------------------- |
| **Employee** | Creates, manages, and submits personal expenses     |
| **Manager**  | Reviews and approves/rejects employee expenses      |
| **Finance**  | Reviews approved expenses and manages reimbursement |
| **Admin**    | Manages users, categories, and system-wide expenses |

---

# 🔐 Authentication & Authorization

The application provides authentication and role-based authorization.

### Authentication Features

* User registration
* User login
* JWT-based authentication
* Protected routes
* Role-based route protection
* User profile management
* Password management
* Profile image upload
* Logout functionality

### Authorization

After authentication, the user's role determines which application modules and operations are accessible.

The major roles are:

```text
Employee
Manager
Finance
Admin
```

The frontend uses protected routes and role-based navigation, while the backend uses authentication and authorization middleware to protect restricted APIs.

---

# 👨‍💼 Employee Module

The Employee module allows employees to manage their own expenses.

## Employee Features

### Dashboard

Employees can access an employee dashboard containing expense-related summary information.

### Expense Management

Employees can:

* Create expenses
* Edit expenses
* Delete expenses
* Submit expenses
* View their own expenses
* View expense details
* Track expense status

### Expense Search & Filtering

Employees can work with their expenses using:

* Search
* Category filtering
* Date filtering
* Sorting
* Pagination

### Receipt Management

Employees can upload receipts associated with expenses.

### Category Management

Employees can view available expense categories while working with expenses.

### Profile

Employees can:

* View profile information
* Update profile information
* Change password
* Upload/update profile image

---

# 👨‍💼 Manager Module

The Manager module is responsible for reviewing employee-submitted expenses.

## Manager Features

* Manager dashboard
* View submitted expenses
* View expense details
* Review employee expenses
* Approve expenses
* Reject expenses
* Add manager comments
* Track expense approval status

Managers operate on expenses that have been submitted by employees for review.

---

# 💰 Finance Module

The Finance module handles the financial review and reimbursement stage of the expense workflow.

## Finance Features

* Finance dashboard
* View manager-approved expenses
* View expense details
* Approve expenses
* Reject expenses
* Add finance comments
* Mark expenses as reimbursed
* Track reimbursement status

Finance users receive expenses after the manager approval stage.

---

# 🛡️ Admin Module

The Admin module provides system-wide management capabilities.

Administrators can manage:

* Users
* Categories
* Expenses

---

## 👥 Admin User Management

The Admin User Management module provides functionality for managing system users.

### Features

* View users
* View user details
* Create users
* Update user roles
* Activate users
* Deactivate users
* Reset user passwords

This allows administrators to control user access and maintain the application's user base.

---

# 🏷️ Admin Category Management

Administrators can manage the categories used by expenses.

### Features

* View all categories
* Add categories
* Edit categories
* Soft delete/deactivate categories
* Search categories
* Filter categories by status
* Paginate categories

Categories are associated with expenses through database references.

---

# 💳 Admin Expense Management

Administrators can monitor and manage expenses across the entire system.

### Features

* View all expenses
* Search expenses
* Filter expenses by status
* Filter expenses by employee
* View expense details
* Preview receipts
* Paginate expenses

This provides administrators with centralized visibility into expense activity.

---

# 🔄 Expense Approval Workflow

The application follows a multi-stage expense approval workflow.

```text
                  Employee
                     │
                     │ Create Expense
                     ▼
                   Draft
                     │
                     │ Submit
                     ▼
                 Submitted
                     │
                     ▼
              Manager Review
                /         \
               /           \
              ▼             ▼
     Manager Approved   Manager Rejected
              │
              ▼
        Finance Review
          /         \
         /           \
        ▼             ▼
Finance Approved   Finance Rejected
        │
        ▼
    Reimbursed
```

This workflow separates employee submission, managerial approval, financial approval, and reimbursement responsibilities.

---

# 📊 Expense Statuses

Expenses move through different states during their lifecycle.

The supported status values include:

```text
Draft
Submitted
Manager Approved
Manager Rejected
Finance Approved
Finance Rejected
Reimbursed
```

### Status Flow

```text
Draft
  ↓
Submitted
  ↓
Manager Approved
  ↓
Finance Approved
  ↓
Reimbursed
```

Expenses can also move into rejection states during manager or finance review.

---

# 🧾 Receipt Management

The application supports receipt uploads for expenses.

Receipts can be associated with an expense and later accessed during expense review.

## Receipt Features

* Receipt upload
* Receipt file validation
* Receipt storage
* Receipt association with expenses
* Receipt preview
* Administrative receipt preview

The backend uses **Multer** for handling receipt uploads.

---

# 🔎 Search, Filtering & Pagination

The application supports data-management features for handling larger datasets.

## Expense Search

Users with appropriate permissions can search expenses using relevant information.

## Expense Filtering

Expense management supports filtering by:

* Status
* Employee
* Category
* Date

depending on the module and user's role.

## Category Filtering

Categories can be filtered based on their status.

## Pagination

Pagination is implemented for administrative category and expense management to make large datasets easier to navigate.

---

# 🏗️ System Architecture

The project follows a full-stack architecture with separate frontend and backend applications.

```text
                        ┌───────────────────────┐
                        │       Frontend        │
                        │        React          │
                        │                       │
                        │  Pages / Components   │
                        │  Routes / Services    │
                        └───────────┬───────────┘
                                    │
                                    │ HTTP / REST API
                                    ▼
                        ┌───────────────────────┐
                        │       Backend         │
                        │       Node.js         │
                        │       Express         │
                        │                       │
                        │ Routes / Controllers  │
                        │ Services / Middleware │
                        └───────────┬───────────┘
                                    │
                                    ▼
                        ┌───────────────────────┐
                        │       MongoDB         │
                        │      Mongoose         │
                        └───────────────────────┘
```

---

# 📁 Project Structure

The project follows a feature-oriented full-stack structure.

```text
expense-management-system/
│
├── apps/
│   │
│   ├── client/
│   │   │
│   │   ├── public/
│   │   │
│   │   └── src/
│   │       │
│   │       ├── api/
│   │       ├── assets/
│   │       ├── components/
│   │       ├── layouts/
│   │       ├── pages/
│   │       │   ├── admin/
│   │       │   ├── auth/
│   │       │   ├── category/
│   │       │   ├── employee/
│   │       │   ├── expense/
│   │       │   ├── finance/
│   │       │   ├── manager/
│   │       │   └── profile/
│   │       │
│   │       ├── routes/
│   │       ├── services/
│   │       └── utils/
│   │
│   └── server/
│       │
│       ├── uploads/
│       │
│       └── src/
│           │
│           ├── common/
│           ├── database/
│           ├── middlewares/
│           │
│           ├── modules/
│           │   ├── admin/
│           │   ├── auth/
│           │   ├── category/
│           │   ├── expense/
│           │   ├── finance/
│           │   └── manager/
│           │
│           └── server.js
│
├── README.md
├── .gitignore
└── package.json
```

---

# 🖥️ Frontend Architecture

The frontend is built using React and follows a modular page and component structure.

```text
client/src/
│
├── api/
├── assets/
├── components/
├── layouts/
├── pages/
├── routes/
├── services/
└── utils/
```

## Pages

Pages are organized according to application functionality and roles.

```text
pages/
├── admin/
├── auth/
├── category/
├── employee/
├── expense/
├── finance/
├── manager/
└── profile/
```

## Reusable Components

Common UI components are separated from individual pages to improve reuse and maintainability.

## Layouts

Shared layouts are used for dashboard-based pages.

The common dashboard structure provides consistent navigation across different roles.

---

# ⚙️ Backend Architecture

The backend follows a modular architecture based on application features.

```text
server/src/
│
├── common/
├── database/
├── middlewares/
├── modules/
└── server.js
```

The main feature modules are:

```text
modules/
│
├── admin/
├── auth/
├── category/
├── expense/
├── finance/
└── manager/
```

This structure keeps feature-specific functionality separated and makes the backend easier to maintain and extend.

---

# 🔌 Backend Request Flow

A typical API request follows this structure:

```text
Client
  │
  ▼
Route
  │
  ▼
Authentication Middleware
  │
  ▼
Authorization Middleware
  │
  ▼
Controller
  │
  ▼
Service
  │
  ▼
Model
  │
  ▼
MongoDB
  │
  ▼
API Response
  │
  ▼
Client
```

This separation helps keep routing, authentication, authorization, request handling, business logic, and database operations organized.

---

# 🗄️ Database

The application uses:

* MongoDB
* Mongoose

MongoDB stores the application's core data such as:

* Users
* Expenses
* Categories

Relationships between entities are handled using MongoDB ObjectId references.

For example, an expense is associated with:

```text
Employee
Category
```

---

# 🧩 Core Backend Modules

## Authentication Module

Responsible for:

* Registration
* Login
* Authentication
* JWT generation
* User profile operations
* Password operations

## Expense Module

Responsible for:

* Expense creation
* Expense retrieval
* Expense update
* Expense deletion
* Expense submission
* Expense searching
* Expense filtering
* Expense status management
* Receipt handling

## Category Module

Responsible for:

* Category creation
* Category retrieval
* Category update
* Category status management

## Manager Module

Responsible for:

* Submitted expense retrieval
* Expense approval
* Expense rejection
* Manager dashboard information

## Finance Module

Responsible for:

* Manager-approved expense retrieval
* Finance approval
* Finance rejection
* Reimbursement

## Admin Module

Responsible for administrative operations such as:

* User management
* Category management
* Expense management
* Administrative dashboards

---

# 🔒 Security

The application implements several security mechanisms.

### Authentication

JWT tokens are used to authenticate users.

### Password Security

Passwords are hashed using bcrypt rather than being stored as plain text.

### Authorization

Role-based authorization prevents users from accessing operations outside their responsibilities.

### Protected Routes

Frontend protected routes prevent unauthenticated users from accessing restricted application pages.

### Backend Middleware

The backend uses middleware for authentication, authorization, validation, error handling, and other request-processing concerns.

### Security Middleware

The backend uses security-related middleware such as:

* Helmet
* CORS

---

# 🧰 Technology Stack

## Frontend

| Technology   | Purpose                         |
| ------------ | ------------------------------- |
| React        | User interface                  |
| React Router | Client-side routing             |
| Vite         | Frontend development/build tool |
| Axios        | API communication               |
| CSS          | Styling                         |

## Backend

| Technology | Purpose             |
| ---------- | ------------------- |
| Node.js    | Runtime environment |
| Express    | Backend framework   |
| MongoDB    | Database            |
| Mongoose   | MongoDB ODM         |

## Authentication & Security

| Technology    | Purpose                    |
| ------------- | -------------------------- |
| JWT           | Authentication             |
| bcrypt        | Password hashing           |
| Helmet        | HTTP security              |
| CORS          | Cross-origin configuration |
| Cookie Parser | Cookie handling            |

## File Upload

| Technology | Purpose                      |
| ---------- | ---------------------------- |
| Multer     | Receipt/file upload handling |

## Validation & Development

| Technology | Purpose                 |
| ---------- | ----------------------- |
| Joi        | Request/data validation |
| Morgan     | HTTP request logging    |

---

# 📦 Prerequisites

Before running the project locally, install:

* Node.js
* npm
* MongoDB

You should also have Git installed if you want to clone and manage the repository.

---

# 🚀 Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/vengateswaran47/expense-management-system.git
```

Move into the project:

```bash
cd expense-management-system
```

---

# 🔧 Backend Setup

Navigate to the backend:

```bash
cd apps/server
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```text
apps/server/.env
```

Add the required configuration values for your local environment.

Then start the backend:

```bash
npm run dev
```

---

# 💻 Frontend Setup

Open another terminal.

Navigate to:

```bash
cd apps/client
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

---

# 🔑 Environment Variables

The application uses environment variables for configuration and sensitive values.

Do not commit real credentials or secrets to GitHub.

Typical configuration may include values related to:

```text
MongoDB connection
JWT configuration
Server configuration
Frontend API configuration
```

Create environment files locally according to the configuration required by the application.

Example:

```text
apps/server/.env
apps/client/.env
```

> Never upload real `.env` files containing passwords, database credentials, JWT secrets, API keys, or other sensitive values.

---

# 🔄 Application Workflow

The overall application workflow can be summarized as:

```text
User Login
    │
    ▼
Role Identification
    │
    ├───────────────┬───────────────┬───────────────┐
    ▼               ▼               ▼               ▼
 Employee         Manager         Finance          Admin
    │               │               │               │
    ▼               ▼               ▼               ▼
Create Expense   Review          Financial       Manage
Submit Expense   Expenses        Review          Users
    │               │               │             Categories
    │               ▼               ▼             Expenses
    │             Approve/        Approve/
    │             Reject          Reject
    │               │               │
    └───────────────┴───────────────┘
                    │
                    ▼
                Reimbursement
```

---

# 📈 Project Development Progress

The project has been developed incrementally using feature-based implementation.

Major completed areas include:

* Backend foundation
* Authentication
* Authorization
* Expense management
* Category management
* Manager workflow
* Finance workflow
* Receipt upload
* Expense search
* Employee frontend
* Manager frontend
* Finance frontend
* Admin frontend
* Admin user management
* Admin category management
* Admin expense management
* Expense searching
* Expense filtering
* Employee filtering
* Expense details
* Receipt preview
* Pagination
* Logout

---

# 🔮 Future Enhancements

The following areas can be extended further:

## Reports & Analytics

* Dashboard charts
* Monthly expense reports
* Category-wise reports
* Employee-wise reports
* Status-wise reports

## Report Export

* PDF export
* Excel export

## Additional Improvements

* More advanced analytics
* Additional dashboard visualizations
* Further UI refinements
* Production deployment configuration
* Additional notification mechanisms

---

# 🧪 Testing

The application can be tested by running the frontend and backend locally and validating each role's workflow.

### Employee Testing

```text
Login
  ↓
Create Expense
  ↓
Upload Receipt
  ↓
Submit Expense
  ↓
Track Status
```

### Manager Testing

```text
Login
  ↓
View Submitted Expenses
  ↓
View Details
  ↓
Approve / Reject
```

### Finance Testing

```text
Login
  ↓
View Manager-Approved Expenses
  ↓
Review Expense
  ↓
Approve / Reject
  ↓
Reimburse
```

### Admin Testing

```text
Login
  ↓
Manage Users
  ↓
Manage Categories
  ↓
Manage Expenses
  ↓
Search / Filter / Paginate
  ↓
View Details / Receipt
```

---

# 📌 Important Notes

* The application requires MongoDB to be available for backend operation.
* Environment variables must be configured locally.
* Uploaded receipt files should not be committed to source control.
* Sensitive credentials should never be committed to the repository.
* The exact environment configuration depends on the local development setup.

---

# 👨‍💻 Author

**Vengates Waran**

Computer Science / Software Development

This project was developed as a full-stack application to demonstrate practical implementation of:

* React
* Node.js
* Express
* MongoDB
* REST APIs
* JWT Authentication
* Role-Based Authorization
* File Upload
* Modular Backend Architecture
* Full-Stack Application Development

---

# 📄 License

This project is currently maintained as a personal software development project.

The repository is intended primarily for learning, portfolio demonstration, and software development purposes.
