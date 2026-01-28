# Task Management API

A full-featured Task Management backend and frontend system built with **Node.js, Express, MongoDB**, and **EJS templates**.  
Users (developers or friends) can **register, login, and manage tasks** securely with authentication.

---

## **Tech Stack**

- Node.js
- Express.js
- MongoDB + Mongoose
- EJS (Server-side templates)
- JWT Authentication / Session-based auth
- bcrypt (Password hashing)
- RESTful routes
- Services / modular architecture

---

## **Features**

### **Authentication**
- User registration and login
- Password hashing with bcrypt
- JWT or session-based authentication

### **Task Management**
- Create tasks
- Update tasks
- Delete tasks
- View all tasks
- Each task has:
  - Title
  - Description
  - Status (pending, completed, deleted)
  - Assigned user

### **User Roles**
- Developer or Friend (or general user role)
- Only task owners can edit/delete their tasks

### **EJS Frontend**
- Simple web interface to create, view, edit, and delete tasks
- Dynamic views for user dashboard and task lists

### **Services Layer**
- Business logic separated into services for cleaner code
- Controllers handle HTTP requests and responses
- Services handle database operations

---

## **Folder Structure**

