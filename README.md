# 🛒 E-Commerce Application

A modern **Full-Stack eCommerce Application** built with **Spring Boot**, **Spring Security (JWT)**, **React.js**, and **MySQL**. This project provides a secure and scalable online shopping platform with role-based authentication, RESTful APIs, and an intuitive user interface.

---

## 📂 Repository

**GitHub:** [https://github.com/07sushantk/Commerce-Application-main](https://github.com/07sushantk/Commerce-Application-main)

---

# 🚀 Tech Stack

### Backend

* Java 17
* Spring Boot
* Spring Security
* JWT Authentication
* Spring Data JPA
* Hibernate
* Maven

### Frontend

* React.js
* JavaScript
* Axios

### Database

* MySQL

### API Documentation

* Swagger (OpenAPI)

---

# ✨ Features

## User Features

* User Registration
* Secure Login with JWT
* Browse Products
* Product Search
* Shopping Cart
* Place Orders
* Order History
* Profile Management

## Admin Features

* Secure Admin Login
* Product Management (CRUD)
* Category Management
* User Management
* Order Management
* Role-Based Authorization

## Security

* JWT Authentication
* BCrypt Password Encryption
* Spring Security
* Protected REST APIs
* Role-Based Access Control

---

# 📋 Prerequisites

Install the following before running the project:

* Java JDK 17+
* Maven 3+
* Node.js
* npm
* MySQL

---

# ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/07sushantk/Commerce-Application-main.git
```

Navigate to the project:

```bash
cd Commerce-Application-main
```

---

# 🗄️ Configure Database

Update the database configuration in:

```text
src/main/resources/application.properties
```

Example:

```properties
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/Ecomdb
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.username=root
spring.datasource.password=root
```

Replace the username and password with your MySQL credentials.

---

# ▶️ Run Backend

Using Maven:

```bash
mvn spring-boot:run
```

or

```bash
./mvnw spring-boot:run
```

Backend:

```
http://localhost:8080
```

---

# 📖 Swagger API

```
http://localhost:8080/swagger-ui/index.html
```

---

# 👨‍💻 Run Frontend

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

Frontend:

```
http://localhost:3000
```

---

# 🔐 Admin Setup

Create the first administrator account by running the following SQL query:

```sql
USE ecomdb;

INSERT INTO users
(email,password,first_name,last_name,phone_number,user_role,user_account_status)
VALUES
('admin@gmail.com',
'admin@1234',
'Admin',
'Admin',
'9999999999',
'ROLE_ADMIN',
'ACTIVE');
```

---

# 📁 Project Structure

```text
Commerce-Application-main
│
├── Backend
│   ├── Controllers
│   ├── Services
│   ├── Repositories
│   ├── Entities
│   ├── Security
│   └── Resources
│
├── Frontend
│   ├── Components
│   ├── Pages
│   ├── Services
│   ├── Assets
│   └── Public
│
└── README.md
```

---

# 🛠 Technologies Used

* Java
* Spring Boot
* Spring Security
* JWT
* Hibernate
* Spring Data JPA
* React.js
* JavaScript
* Axios
* MySQL
* Swagger
* Maven
* BCrypt

---

# 📌 License

This project is developed for educational and learning purposes. Feel free to explore, modify, and enhance it.

---

# ⭐ Repository

[https://github.com/07sushantk/Commerce-Application-main](https://github.com/07sushantk/Commerce-Application-main)

If you find this project useful, don't forget to ⭐ star the repository!
