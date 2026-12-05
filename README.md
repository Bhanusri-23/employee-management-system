
# Employee Management System

A full-stack Employee Management System developed using **Java, Spring Boot, MySQL, HTML, CSS and JavaScript**.

This application helps administrators efficiently manage employee records through a simple and user-friendly dashboard.

## Application Preview

### Employee Management Dashboard

![Employee Management System Dashboard](screenshots/dashboard.png)

## Features

- Add new employees
- View all employees
- Update employee information
- Delete employee records
- Search employees by name, email and department
- Dashboard statistics
- Calculate total employee salary
- Display total number of departments
- MySQL database integration
- Responsive user interface

## Technologies Used

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot | Backend framework |
| Spring Web MVC | REST API development |
| Spring Data JPA | Database operations |
| Hibernate | Object Relational Mapping |
| MySQL | Database management |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Maven | Project management |
| Git & GitHub | Version control |

## Project Architecture

The application follows a layered architecture:

1. Controller Layer – Handles HTTP requests and REST API operations.
2. Service Layer – Implements employee management business logic.
3. Repository Layer – Communicates with the MySQL database.
4. Entity Layer – Represents employee data.
5. Frontend Layer – Provides the dashboard and user interface.

## Project Structure

```text
employee-management/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/bhanu/employee_management/
│   │   │       │
│   │   │       ├── controller/
│   │   │       │   └── EmployeeController.java
│   │   │       │
│   │   │       ├── entity/
│   │   │       │   └── Employee.java
│   │   │       │
│   │   │       ├── repository/
│   │   │       │   └── EmployeeRepository.java
│   │   │       │
│   │   │       ├── service/
│   │   │       │   └── EmployeeService.java
│   │   │       │
│   │   │       └── EmployeeManagementApplication.java
│   │   │
│   │   └── resources/
│   │       │
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── style.css
│   │       │   └── script.js
│   │       │
│   │       └── application.properties
│   │
│   └── test/
│
├── screenshots/
│   └── dashboard.png
│
├── .gitignore
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

## Database Configuration

This project uses MySQL as its database.

### Step 1: Create Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE employee_db;
```

### Step 2: Configure application.properties

Open:

`src/main/resources/application.properties`

Add the following configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

server.port=8080
```

### Step 3: Set Database Password

For Windows PowerShell:

```powershell
$env:DB_PASSWORD = "your_mysql_password"
```

Replace `your_mysql_password` with your actual MySQL password.

**Security:** Never upload your actual database password to GitHub.

## How to Run the Project

### Prerequisites

- Java JDK 21
- MySQL Server
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Bhanusri-23/employee-management-system.git
```

### Step 2: Navigate to the Project

```bash
cd employee-management-system
```

### Step 3: Configure MySQL

Create the `employee_db` database and configure your database password as explained above.

### Step 4: Start the Application

For Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

### Step 5: Open the Application

Open your browser and visit:

```text
http://localhost:8080/
```

The Employee Management System dashboard will be displayed.

## REST API Endpoints

The application provides the following REST APIs:

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/employees` | Add a new employee |
| GET | `/api/employees` | Retrieve all employees |
| GET | `/api/employees/{id}` | Retrieve employee by ID |
| PUT | `/api/employees/{id}` | Update employee details |
| DELETE | `/api/employees/{id}` | Delete an employee |

## Employee Information

The application manages the following employee details:

- Employee ID
- Employee Name
- Email Address
- Department
- Salary
- Joining Date

## Testing

The application functionalities were manually tested, including:

- Adding employee records
- Viewing employee records
- Updating employee details
- Deleting employee records
- Searching employees by name
- Searching employees by department
- Verifying dashboard statistics
- Testing MySQL database integration

## Future Enhancements

- User authentication and authorization
- Admin login system
- Employee profile management
- Pagination and sorting
- Advanced reporting and analytics

## Author

**Bhanu Sri**

GitHub: [Bhanusri-23](https://github.com/Bhanusri-23)

Project Repository: [Employee Management System](https://github.com/Bhanusri-23/employee-management-system)

---

⭐ If you find this project useful, feel free to explore the repository!
