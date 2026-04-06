# Employee Shift Manager

Welcome to the Employee Shift Manager! This is a complete full-stack web application for small teams to manage employee schedules, implemented using Spring Boot and React.

## Features List

- **Authentication Module**: Secure JWT-based login/register with BCrypt password hashing.
- **Admin Dashboard**: Manage employees (CRUD) and assign shifts, checking for date/time validity and overlaps.
- **Employee Dashboard**: Employees can log in, view their upcoming/completed shifts, and see their notifications.
- **Notification Module**: Real-time logging of notifications whenever a shift is scheduled, altered or cancelled for an employee.

## Setup Instructions

### Backend (Spring Boot 3.x, Java 17)

1. Open a terminal and navigate to the `backend` folder.
2. Edit `src/main/resources/application.properties` to switch between an in-memory `H2` database or your local `MySQL` database.
   _Note: The application is currently pre-configured to use an **in-memory H2 database** for immediate testing without any setup required!_
3. Run the Spring Boot application using Maven:
   ```bash
   .\mvnw.cmd spring-boot:run
   ```
4. The backend will start on `http://localhost:8080`.
5. An initial admin account is seeded into the database on startup:  
   * Email: `admin@shiftmanager.com`  
   * Password: `admin123`

### Frontend (React 18 + Vite)

1. Open a separate terminal and navigate to the `frontend` folder.
2. Install package dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.
5. Login using the default admin credentials or register as a new employee to test the application.

## API Collection

A Postman collection named `EmployeeShiftManager.postman_collection.json` is provided in the root directory. You can import this into Postman to manually interact with the API endpoints.

## Tech Stack
* **Java Backend**: Spring Boot Starter Web, Spring Boot Starter Data JPA, Spring Security, JWT, Lombok, MySQL Connector, H2
* **JavaScript Frontend**: React, Vite, Axios, React Router, Bootstrap, Sonner (for Toast Notifications), Lucide-React (Icons)
