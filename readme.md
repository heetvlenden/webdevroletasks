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
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Tokens)
- bcrypt (password hashing)
- AES-256 encryption (Node.js crypto module)
- Jest (unit testing)

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router
- Lucide React Icons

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
- Unauthorized users see a clear “Not Authorized” message on the page

### Frontend UI
- Clean, modern UI using Tailwind CSS
- Mobile-responsive layout
- Dark mode support (class-based)
- Reusable components and clean layout structure

---

## API Documentation

### Authentication APIs

#### Signup
