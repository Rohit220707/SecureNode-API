# 🔐 SecureNode-API  
A fully functional and secure Node.js backend API with JWT authentication, role-based authorization, OTP email verification, password reset, and complete CRUD operations for Users and Products.

---

## 🚀 Features

### 🔑 **Authentication**
- Register & Login with hashed passwords (bcrypt)
- Access Token + Refresh Token system
- Role-based access (`admin`, `user`)
- Protected routes using `authMiddleware`

### 🔁 **Token System**
- Access Token (1 hour)
- Refresh Token (7 days)
- Logout by invalidating refresh token

### ✉️ **Email OTP System**
- Forgot-password generates 6-digit OTP  
- OTP delivered using Nodemailer + Gmail App Password  
- Expiry: 10 minutes  
- Secure email HTML template included  

### 👤 **User Features**
- Register new user  
- Login and get JWT Token  
- View authenticated profile (`/me`)  
- Update/Delete user  
- Secure password reset using OTP  

### 🛒 **Product API**
- Add new product  
- Update / Delete product  
- Filter by price, stock  
- Sort by price or name  
- Admin-protected product creation  

---

## 📦 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Node.js** | Server runtime |
| **Express.js** | API framework |
| **MongoDB + Mongoose** | Database |
| **JWT** | Authentication system |
| **bcrypt** | Password hashing |
| **Nodemailer** | OTP email service |
| **dotenv** | Environment variables |


