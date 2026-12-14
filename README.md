# Sweety – Blood Glucose Tracker

## 1. Project Overview

Sweety is a full-stack web application developed to help users record, manage, and monitor their blood glucose readings.

The application allows users to create an account, log in securely, record glucose readings, view their saved readings, update or delete existing records, and generate daily and monthly reports.

The frontend is developed using React, the backend uses Node.js and Express.js, and PostgreSQL is used to store user information and glucose readings.

The main goal of the project is to provide a simple and user-friendly platform for managing blood glucose records.

## 2. Project Objectives

The main objectives of Sweety are:

- Develop a full-stack web application using JavaScript.
- Provide user registration and login functionality.
- Store user passwords securely using password hashing.
- Allow users to manage their own glucose readings.
- Organize readings by date and time slot.
- Generate reports containing glucose reading summaries.
- Connect the React frontend with a REST API.
- Store application data in a PostgreSQL database.
- Implement authentication and protected routes.

## 3. Main Features

### 3.1 User Registration

Users can create an account by providing:

- Name
- Email address
- Password

The application hashes passwords using bcryptjs before storing them in the database.

### 3.2 User Login

Registered users can log in using their email address and password.

The application uses JSON Web Tokens (JWT) for authentication. Protected frontend pages and backend endpoints require authentication.

Users can also log out of their accounts.

### 3.3 Dashboard

The dashboard provides an overview of the user's glucose readings.

It displays:

- Latest glucose reading.
- Number of readings recorded today.
- Recent glucose readings.
- Navigation to the Add Reading page.
- Navigation to daily and monthly reports.
- Edit and delete options for recent readings.
- Logout functionality.

### 3.4 Add Glucose Reading

Users can record their blood glucose readings by entering:

- Reading date.
- Time slot.
- Glucose value in mg/dL.

The application supports four time slots:

1. Morning (fasting)
2. After breakfast
3. After lunch
4. After dinner

The glucose value is validated to ensure it is a whole number between 40 and 600.

### 3.5 View Glucose Readings

Users can retrieve their saved glucose readings.

The dashboard displays recent readings, including the glucose value, date, and time slot.

### 3.6 Edit Glucose Reading

Users can select an existing reading and update its:

- Date.
- Time slot.
- Glucose value.

The updated information is sent to the backend and saved in PostgreSQL.

### 3.7 Delete Glucose Reading

Users can delete an existing glucose reading.

A confirmation message is displayed before the deletion is performed.

### 3.8 Daily Glucose Report

Users can select a date and generate a daily glucose report.

The report displays:

- Total number of readings.
- Highest glucose value.
- Lowest glucose value.
- Average glucose value.
- Individual readings recorded on the selected date.

### 3.9 Monthly Glucose Report

Users can select a month and generate a monthly report.

The report displays:

- Total number of readings.
- Highest glucose value.
- Lowest glucose value.
- Average glucose value.
- Individual readings recorded during the selected month.

## 4. Technologies Used

### Frontend

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| Vite | Frontend development and build tool |
| JavaScript | Application logic |
| CSS | Styling the application |
| React Router DOM | Navigation between pages |
| Fetch API | Sending requests to the backend |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Building REST API endpoints |
| PostgreSQL | Relational database |
| pg | PostgreSQL database connection |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT authentication |
| dotenv | Loading environment variables |
| cors | Configuring cross-origin requests |

### Development Tools

- Visual Studio Code
- PostgreSQL
- pgAdmin
- Thunder Client
- Git
- GitHub
- npm

## 5. System Architecture

Sweety follows a three-layer application architecture:

1. **Frontend:** React handles the user interface and user interactions.
2. **Backend:** Node.js and Express.js handle API requests, authentication, validation, and application logic.
3. **Database:** PostgreSQL stores user accounts and glucose readings.

### Application Workflow

1. A user interacts with the React frontend.
2. The frontend sends an HTTP request to the Express backend.
3. The backend verifies authentication when the endpoint is protected.
4. Controllers process the request.
5. Database queries retrieve or update the required information.
6. PostgreSQL returns the database results.
7. The backend sends a JSON response.
8. The frontend displays the result to the user.

## 6. Project Folder Structure

```text
sweety/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── AddReading.jsx
│   │   │   ├── DailyReport.jsx
│   │   │   └── MonthlyReport.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── package-lock.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── readingController.js
│   │   │   └── reportController.js
│   │   │
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── readingRoutes.js
│   │   │   └── reportRoutes.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   └── schema.sql
│
├── .env.example
├── .gitignore
└── README.md
```

## 7. Database Design

PostgreSQL is used as the relational database.

The application uses two main tables.

### 7.1 Users Table

The users table stores registered user information.

| Column | Description |
|---|---|
| id | Unique user identifier |
| name | User's name |
| email | User's email address |
| password | Hashed password |
| created_at | Account creation timestamp |

### 7.2 Readings Table

The readings table stores blood glucose readings.

| Column | Description |
|---|---|
| id | Unique reading identifier |
| user_id | Identifier of the user who owns the reading |
| reading_date | Date of the glucose reading |
| time_slot | Selected reading time slot |
| value | Glucose value in mg/dL |
| created_at | Reading creation timestamp |

The `user_id` column associates each reading with its owner.

The database creation script is available in `database/schema.sql`.

The exact column definitions, data types, constraints, and relationships are defined in that SQL file.

## 8. Authentication and Security

The application includes the following authentication and security features:

- Password hashing using bcryptjs.
- JWT-based user authentication.
- Protected frontend routes.
- Authentication middleware for protected API endpoints.
- User-specific access to glucose readings.
- Environment variables for sensitive configuration.
- CORS configuration for frontend and backend communication.

Actual passwords, JWT secrets, and database credentials must not be committed to the public GitHub repository.

## 9. Input Validation

The application validates glucose reading values.

The implemented value requirements are:

- A glucose value is required.
- The value must be a whole number.
- The value must be between 40 and 600 mg/dL.
- A supported time slot must be selected.

The assignment also requires the following additional validation rules to be verified before submission:

- Only one reading per time slot per day.
- A maximum of four readings per day.
- Future dates must not be accepted.

These additional rules should only be described as implemented after they have been checked in the backend and tested.

## 10. REST API Documentation

The backend provides REST API endpoints for authentication, reading management, and reports.

**Backend base URL:**

```text
http://localhost:5000
```

### 10.1 Authentication Routes

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Log in an existing user |

### 10.2 Reading Routes

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/readings | Add a new glucose reading |
| GET | /api/readings | Retrieve the user's readings |
| GET | /api/readings/:id | Retrieve a specific reading |
| PUT | /api/readings/:id | Update a reading |
| DELETE | /api/readings/:id | Delete a reading |

### 10.3 Report Routes

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/reports/daily?date=YYYY-MM-DD | Generate a daily report |
| GET | /api/reports/monthly?month=YYYY-MM | Generate a report for the selected month |

### Authentication Header

Protected endpoints require a valid JWT in the authorization header.

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Use an actual token obtained through login when testing locally. Never include a real token in project documentation or public files.

## 11. Installation and Setup

Follow these instructions to run the project locally.

### 11.1 Prerequisites

Install the following software:

- Node.js
- npm
- PostgreSQL
- Visual Studio Code
- Git

### 11.2 Clone the Repository

Open a terminal and run:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd sweety
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual repository URL.

### 11.3 Create the Database

Open PostgreSQL or pgAdmin.

Create a database named:

```sql
CREATE DATABASE sweety_db;
```

Select the `sweety_db` database and execute the SQL statements from:

```text
database/schema.sql
```

### 11.4 Configure Backend Environment Variables

Open a terminal in the project folder and navigate to the server directory:

```bash
cd server
```

Create a `.env` file using `.env.example` as a reference.

Enter the database connection details and JWT secret required by the backend configuration.

Use your own local development credentials. Do not upload the actual `.env` file to GitHub.

### 11.5 Install Backend Dependencies

Inside the server directory, run:

```bash
npm install
```

### 11.6 Start the Backend Server

Run:

```bash
npm start
```

The backend server runs at:

```text
http://localhost:5000
```

### 11.7 Install Frontend Dependencies

Open a second terminal and navigate to the client directory:

```bash
cd client
```

Install the frontend dependencies:

```bash
npm install
```

### 11.8 Start the Frontend

Run:

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:5173
```

Both frontend and backend servers must be running while using the application.

## 12. Testing

The API endpoints have been manually tested using Thunder Client.

The following features have been tested during development:

- User registration.
- User login.
- Adding glucose readings.
- Retrieving glucose readings.
- Editing glucose readings.
- Deleting glucose readings.
- Generating daily reports.
- Generating monthly reports.

Automated test coverage and the remaining assignment-specific validation scenarios should be verified separately before submission.

## 13. Reports and Calculations

The reports use glucose readings stored in the PostgreSQL database.

The report summary includes:

- Total number of readings.
- Highest recorded value.
- Lowest recorded value.
- Average recorded value.

The average is calculated from the readings included in the selected report period.

The daily report also displays the individual readings and their time slots.

The current monthly report interface allows the user to select a month. The assignment's specific requirement for the whole previous month and its separate month-to-date report must be implemented and verified before claiming full reporting compliance.

## 14. Known Limitations

The current development version has areas that require further verification and improvement:

- Assignment-specific daily reading limits and duplicate-slot validation.
- Rejection of future reading dates.
- Month-to-date reporting.
- Previous-calendar-month reporting.
- Average rounding to exactly one decimal place.
- Automated backend and frontend tests.
- Demo user and sample reading seed script.
- Production deployment configuration.

These items should be completed or clearly documented before final assessment submission.

## 15. Future Enhancements

Possible future improvements include:

- Glucose trend charts.
- Pagination for reading records.
- Month-to-date report functionality.
- Automated API tests.
- Frontend component tests.
- Improved mobile responsiveness.
- Demo data generation.
- Docker-based development and deployment.
- More detailed report filtering.

## 16. Assumptions and Development Notes

- Each glucose reading belongs to a registered user.
- Readings are recorded using one of the four supported time slots.
- Glucose values are stored in mg/dL.
- Users must authenticate before accessing protected reading and report endpoints.
- The application is currently configured for local development.

The application is designed to record and summarize glucose readings. It is not intended to diagnose medical conditions or replace professional medical advice.

## 17. Author and Project Information

**Project Name:** Sweety – Blood Glucose Tracker

**Project Type:** Full-Stack Web Application

**Frontend:** React and Vite

**Backend:** Node.js and Express.js

**Database:** PostgreSQL

**Programming Language:** JavaScript

**Authentication:** JWT

**Password Hashing:** bcryptjs

**Development Environment:** Visual Studio Code

**API Testing Tool:** Thunder Client

---

**Sweety – Blood Glucose Tracker**

A simple and user-friendly application for managing blood glucose records.