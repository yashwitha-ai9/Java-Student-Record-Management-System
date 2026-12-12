# Student Record Management System

A Java-based Student Record Management System built using Java 21, Spring Boot, Spring Data JPA, and PostgreSQL. The application provides an interactive web dashboard to manage student records, including adding, viewing, searching, updating, and deleting student information.

## Live Demo

**[Open Student Record Management System](https://student-record-management-system-ihvy.onrender.com)**

The application is deployed using Render and uses Neon PostgreSQL for cloud database storage.

> Note: The free Render instance may take around 50 seconds or more to respond after periods of inactivity.

## Features

- Add new student records
- View all student records
- Search students by ID, name, or department
- Update existing student details
- Delete student records
- Dashboard statistics:
  - Total number of students
  - Average marks
  - Total departments
- Persistent data storage
- RESTful API integration between frontend and backend
- Interactive web-based dashboard
- Edit student details using a pre-filled form

## Application Screenshots

### 1. Dashboard

![Dashboard](screenshots/01-dashboard.png)

### 2. Add Student

![Add Student](screenshots/02-add-student.png)

### 3. Search Students

![Search Students](screenshots/03-search-students.png)

### 4. Edit Student

![Edit Student](screenshots/04-edit-student.png)

### 5. Delete Confirmation

![Delete Confirmation](screenshots/05-delete-confirmation.png)

### 6. Delete Success

![Delete Success](screenshots/06-delete-success.png)

## Technologies Used

### Backend
- Java 21
- Spring Boot 4.2.0
- Spring Web MVC
- Spring Data JPA
- Hibernate ORM
- H2 Database (local development)
- PostgreSQL (production database)
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript

### Deployment and Tools
- Docker
- Render
- Neon PostgreSQL
- Visual Studio Code
- Git
- GitHub

## Application Architecture

### Local Development

The application uses a file-based H2 database during local development.

### Production Deployment

The application is containerized using Docker and deployed on Render. Neon PostgreSQL provides persistent cloud database storage.

```text
             User Browser
                  |
                  v
          Spring Boot App
             (Render)
                  |
                  v
          Spring Data JPA
                  |
                  v
          Neon PostgreSQL
```

## Project Structure

```text
Java-Student-Record-Management-System/
│
├── Dockerfile
│
├── backend/
│   └── student-management/
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/com/studenthub/student_management/
│       │   │   └── resources/
│       │   │       ├── static/
│       │   │       └── application.properties
│       │   └── test/
│       ├── pom.xml
│       └── mvnw.cmd
│
├── src/
│   ├── Main.java
│   ├── Student.java
│   ├── StudentManager.java
│   └── FileHandler.java
│
├── web/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── data/
├── screenshots/
│   ├── 01-dashboard.png
│   ├── 02-add-student.png
│   ├── 03-search-students.png
│   ├── 04-edit-student.png
│   ├── 05-delete-confirmation.png
│   └── 06-delete-success.png
│
├── .gitignore
└── README.md
```

## How to Run the Web Application Locally

### Prerequisites

- Java 21 or later
- Internet connection for initial Maven dependency downloads
- Git

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/yashwitha-ai9/Java-Student-Record-Management-System.git
```

**2. Navigate to the backend directory**

```bash
cd Java-Student-Record-Management-System/backend/student-management
```

**3. Run the Spring Boot application**

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

**4. Open the application**

Visit:

```text
http://localhost:8080
```

The default local configuration uses the H2 file-based database.

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a new student |
| GET | `/api/students/{id}` | Retrieve a student by ID |
| PUT | `/api/students/{id}` | Update student details |
| DELETE | `/api/students/{id}` | Delete a student record |

## Database

The application supports two database configurations:

- **H2 Database:** Used for local development and testing.
- **PostgreSQL:** Used in production through Neon PostgreSQL.

Spring Data JPA and Hibernate handle database operations and entity management.

Production database credentials are configured through environment variables and are not stored in the source code.

## Deployment

- **Containerization:** Docker
- **Application Hosting:** Render
- **Cloud Database:** Neon PostgreSQL
- **Source Code:** GitHub

## Future Improvements

- User authentication and authorization
- Improved input validation and error handling
- Enhanced dashboard and reporting features
- Additional student performance analytics

## Author

**Yashwitha Salla**

GitHub: [yashwitha-ai9](https://github.com/yashwitha-ai9)

## Project Repository

[Java Student Record Management System](https://github.com/yashwitha-ai9/Java-Student-Record-Management-System)
