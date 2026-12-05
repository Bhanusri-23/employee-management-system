# Employee Management System

A full-stack Employee Management System developed using Java, Spring Boot, MySQL, HTML, CSS and JavaScript.

This application helps administrators manage employee records through a simple and user-friendly dashboard.

## Features

- Add new employees
- View all employees
- Update employee details
- Delete employee records
- Search employees by name, email and department
- Dashboard statistics
- MySQL database integration
- Responsive user interface

## Technologies Used

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| Hibernate | ORM |
| MySQL | Database |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Maven | Project management |

## Project Structure

```text
employee-management/
├── src/
│   ├── main/
│   │   ├── java/com/bhanu/employee_management/
│   │   │   ├── controller/
│   │   │   ├── entity/
│   │   │   ├── repository/
│   │   │   ├── service/
│   │   │   └── EmployeeManagementApplication.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── style.css
│   │       │   └── script.js
│   │       └── application.properties
│   └── test/
├── pom.xml
├── mvnw
├── mvnw.cmd
├── .gitignore
└── README.md
```

## Database Configuration

1. Install MySQL.
2. Create the database:

```sql
CREATE DATABASE employee_db;
```

3. Configure `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8080
```

Set your MySQL password in PowerShell:

```powershell
$env:DB_PASSWORD = "your_mysql_password"
```

Do not upload your actual database password to GitHub.

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/Bhanusri-23/employee-management-system.git
```

2. Open the project folder:

```bash
cd employee-management-system
```

3. Set the `DB_PASSWORD` environment variable in PowerShell.

4. Start the application:

```powershell
.\mvnw.cmd spring-boot:run
```

5. Open your browser:

```text
http://localhost:8080/
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/employees | Add employee |
| GET | /api/employees | Get all employees |
| GET | /api/employees/{id} | Get employee by ID |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

## Author

**Bhanu Sri**

GitHub: https://github.com/Bhanusri-23

GitHub Repository: https://github.com/Bhanusri-23/employee-management-system