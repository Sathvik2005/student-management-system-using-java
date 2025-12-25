# Student Management System

A beginner-friendly, industry-structured Java project designed for TCS Ninja/Digital interviews.

## 📂 Folder Structure
```
StudentManagementSystem/
├── src/main/java/com/tcs/sms/
│   ├── controller/       # REST Controllers (API Endpoints)
│   ├── service/          # Business Logic
│   ├── repository/       # Data Access Layer (JPA)
│   ├── model/            # Database Entities
│   ├── exception/        # Custom Exceptions
│   └── StudentManagementSystemApplication.java
├── src/main/resources/
│   ├── static/           # Frontend (HTML/CSS/JS)
│   └── application.properties # DB Config
├── database/
│   └── schema.sql        # SQL Scripts
└── pom.xml               # Dependencies
```

## 🚀 How to Run Locally

### Prerequisites
- Java 17 or higher
- Maven
- MySQL Server

### Steps
1.  **Database Setup:**
    - Open MySQL Workbench or Command Line.
    - Run the script in `database/schema.sql` to create the database and table.
    - Update `src/main/resources/application.properties` with your MySQL username and password.

2.  **Build & Run:**
    - Open a terminal in the project root.
    - Run: `mvn spring-boot:run`
    - The application will start on `http://localhost:8080`.

3.  **Access Application:**
    - Open your browser and go to `http://localhost:8080/index.html`.

## 🎤 How to Explain This Project in 2 Minutes
"I developed a **Student Management System** to streamline the process of tracking student records. The project is built using **Java Spring Boot** for the backend and **MySQL** for the database, following a layered architecture.

-   **Backend:** I used **Spring Boot** because it simplifies configuration. I implemented a **Controller** layer for REST APIs, a **Service** layer for business logic, and a **Repository** layer using **Spring Data JPA** to interact with the database without writing boilerplate SQL.
-   **Frontend:** The user interface is built with simple **HTML, CSS, and JavaScript**, which communicates with the backend using the Fetch API.
-   **Key Features:** It supports full **CRUD operations**—users can Add, View, Update, and Delete students. I also handled exceptions globally to ensure the application doesn't crash on invalid inputs.

This project helped me understand the flow of data from the UI to the Database and how to build scalable Java applications."

## ❓ Common Interview Questions (TCS Style)

**Q1: Why did you use Spring Boot instead of plain Java?**
**A:** Spring Boot provides "auto-configuration" and an embedded server (Tomcat), which makes development faster and deployment easier compared to setting up a manual servlet container.

**Q2: What is the purpose of `@Entity` and `@Id`?**
**A:** `@Entity` marks a class as a database table, and `@Id` marks a field as the Primary Key.

**Q3: What is Dependency Injection?**
**A:** It's a design pattern where Spring manages object creation. For example, instead of creating `new StudentService()`, I use `@Autowired` to let Spring provide the instance.

**Q4: How does the frontend talk to the backend?**
**A:** The frontend uses JavaScript's `fetch()` function to send HTTP requests (GET, POST, PUT, DELETE) to the REST endpoints defined in my Controller.

**Q5: What is the difference between `@Controller` and `@RestController`?**
**A:** `@Controller` is used for returning Views (HTML pages), while `@RestController` returns data (JSON) directly, which is what I used for my API.
