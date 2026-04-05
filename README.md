# Zest India IT - Full Stack Developer Assignment

This repository contains the complete Full-Stack Student Management System 

 Tech Stack
* Backend:ASP.NET Core Web API (.NET 8)
* Frontend:React.js (with Axios)
* Database:Microsoft SQL Server
* Authentication: JWT (JSON Web Tokens)
* ORM:Entity Framework Core

 Key Features Implemented
* Layered Architecture: Clear separation of Controllers, Services, and Repositories.
* Security: Secure API endpoints using JWT Authentication and password hashing (SHA-256).
* Global Exception Handling: Custom middleware to catch and format API errors globally.
* Swagger Documentation: Integrated UI for testing API endpoints with Bearer Token support.
* Responsive UI: A clean, modern React frontend for managing students (Add, Edit, Delete, View).



 Setup Instructions

1. Database Setup
1. Open SQL Server Management Studio (SSMS)**.
2. Run the following script to create the database and required tables:

sql
CREATE DATABASE StudentManagementDB;
GO
USE StudentManagementDB;
GO

CREATE TABLE Users (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) UNIQUE NOT NULL,
    Username NVARCHAR(50) UNIQUE NOT NULL,
    PasswordHash NVARCHAR(256) NOT NULL 
);

CREATE TABLE Students (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) UNIQUE NOT NULL,
    Age INT NOT NULL,
    Course NVARCHAR(100) NOT NULL,
    CreatedDate DATETIME2 DEFAULT GETUTCDATE()
);
GO






2. Backend Setup (.NET Core API)
Open the StudentManagement folder in your terminal or IDE (Visual Studio/VS Code).

Open appsettings.json and ensure the DefaultConnection string points to your local SQL Server instance.

Restore packages and run the application:

Bash
dotnet restore
dotnet run
The API will start (usually on https://localhost:7001 or http://localhost:5000). You can view the Swagger UI at /swagger.

3. Frontend Setup (React UI)
Open a new terminal and navigate to the student-ui folder.

Install the necessary Node modules:

Bash
npm install
Start the React development server:

Bash
npm start
The application will open in your browser at http://localhost:3000.