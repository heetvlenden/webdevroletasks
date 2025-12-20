# Secure User Profile & Access Control System

## Project Overview

This project implements **Assignment 1: Secure User Profile & Access Control System** from the GET 2026 Full Stack Assignment.

The objective is to build a **secure identity management microservice** that supports:

- User registration and login using **JWT-based authentication**
- Secure storage of sensitive user data (Aadhaar/ID Number) using **AES-256 encryption**
- An authenticated profile dashboard that **decrypts Aadhaar data only when required**
- A clean, responsive frontend with proper client-side and server-side error handling
- Transparent documentation of **AI-assisted development**, as required by the assignment

This project demonstrates secure backend design, clean API structure, encryption best practices, and a modern React-based frontend.

---

## Tech Stack

### Backend
- **Node.js**
- **Express.js**
- **MongoDB** (Mongoose)
- **JWT** (JSON Web Tokens)
- **bcrypt** (password hashing)
- **AES-256 encryption** (Node.js crypto module)
- **Jest** (unit testing)

### Frontend
- **React** (Vite)
- **Tailwind CSS**
- **Axios**
- **React Router**
- **Lucide React Icons**

---

## Features Implemented

### Authentication & Security
- User signup with password hashing using bcrypt
- User login with JWT-based stateless authentication
- JWT stored securely in HTTP-only cookies
- Logout endpoint to invalidate session on client side

### Data Protection
- Aadhaar/ID number stored **encrypted at rest** using AES-256
- Aadhaar decrypted **only when serving authenticated profile data**
- Aadhaar validation (must be exactly 12 digits)

### Profile Management
- Authenticated `/profile` endpoint
- Secure profile dashboard displaying:
  - Name
  - Email
  - Decrypted Aadhaar number

### Error Handling
- Proper HTTP status codes on backend
- User-friendly error messages on frontend (no alerts)
- Unauthorized users see a clear "Not Authorized" message on the page

### Frontend UI
- Clean, modern UI using Tailwind CSS
- Mobile-responsive layout
- Dark mode support (class-based)
- Reusable components and clean layout structure

---

## API Documentation

### Authentication APIs

#### Signup
```http
POST /api/v1/signup
```

**Request Body**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "aadhaar": "123412341234"
}
```

#### Login
```http
POST /api/v1/login
```

**Request Body**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Logout
```http
POST /api/v1/logout
```

### User Profile API

#### Get Profile (Protected)
```http
GET /api/v1/profile
```

**Requires:** Valid JWT cookie

**Response**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "aadhaar": "123412341234"
}
```

---

## Database Schema

### User Collection
```javascript
{
  name: String,
  email: { type: String, unique: true },
  password: String,        // bcrypt hashed
  aadhaarEncrypted: String // AES-256 encrypted
  createdAt: Date
}
```

---

## Encryption & Security Design

- **Passwords** are hashed using bcrypt (one-way)
- **Aadhaar numbers** are encrypted using AES-256 (two-way)
- Passwords are **never decrypted**
- Aadhaar is decrypted **only when required** for profile display
- **JWT** is used for stateless authentication

---

## Unit Testing

Unit tests are written using **Jest** to validate the encryption and decryption logic.

### What is Tested
- Encrypt → Decrypt cycle returns the original Aadhaar number
- Multiple test cases are executed to ensure consistency and correctness

### Example Test Logic
1. Input Aadhaar
2. Encrypt value
3. Decrypt encrypted value
4. Assert decrypted value equals original input

This satisfies the assignment requirement to test encryption/decryption logic.

---

## Setup & Run Instructions

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AES_SECRET=your_aes_secret
```

Run backend:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

---

## AI Tool Usage Log (MANDATORY)

### AI-Assisted Tasks
- Designed AES-256 encryption and decryption utility
- Generated JWT authentication middleware
- Created Jest unit tests for encryption/decryption logic
- Assisted in backend controller structure and API design
- Helped with Tailwind CSS UI layout and responsive design
- Debugged middleware, routing, and authentication issues
- Assisted in drafting this README.md according to assignment guidelines

### Effectiveness Score
**Score: 4 / 5**

AI tools significantly improved development speed by generating boilerplate code, encryption utilities, and test cases. Minor debugging and architectural adjustments were still required to ensure correctness and security.

---

## Submission Notes

- Assignment 2 was intentionally not implemented (as only one assignment was required)
- This repository contains:
  - Complete backend and frontend code
  - Unit tests
  - Clear documentation
- A screen recording demo can be provided if required

---

## Final Notes

This project focuses on **security**, **clarity**, and **correctness**, closely following real-world engineering practices and the exact expectations outlined in the GET 2026 assignment.