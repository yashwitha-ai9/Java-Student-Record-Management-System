
# Student Record Management System

A Java-based Student Record Management System built using Core Java, Spring Boot, Spring Data JPA, and H2 Database. The application allows users to manage student records through a web-based dashboard.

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
- Persistent data storage using H2 Database
- RESTful API integration between frontend and backend

## Technologies Used

### Backend
- Java 21
- Spring Boot 4.2.0
- Spring Web MVC
- Spring Data JPA
- H2 Database
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript

### Tools
- Visual Studio Code
- Git
- GitHub

## Project Structure

```text
Java-Student-Record-Management-System/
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
├── .gitignore
└── README.md
```

## How to Run the Web Application

### Prerequisites

- Java 21 or later
- Internet connection for the initial Maven dependency downloads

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

Visit the following URL in your browser:

```text
http://localhost:8080
```

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a new student |
| GET | `/api/students/{id}` | Retrieve a student by ID |
| PUT | `/api/students/{id}` | Update student details |
| DELETE | `/api/students/{id}` | Delete a student record |

## Database

The application uses H2 Database with Spring Data JPA for data persistence.

Student records are stored in a file-based database, allowing data to remain available after restarting the application.

## Future Improvements

- Public cloud deployment
- User authentication and authorization
- Improved input validation and error handling
- Enhanced dashboard and reporting features

## Author

**Yashwitha Salla**

GitHub: [yashwitha-ai9](https://github.com/yashwitha-ai9)

## Project Repository

[Java Student Record Management System](https://github.com/yashwitha-ai9/Java-Student-Record-Management-System)
