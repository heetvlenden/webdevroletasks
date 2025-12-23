# Secure User Profile & Access Control System

## Project Overview

This project implements **Assignment 1: Secure User Profile & Access Control System** from the GET 2026 Full Stack Assignment.

The objective is to build a **secure identity management microservice** that supports:

- User registration and login using **JWT-based authentication**
- **Cloudflare Turnstile** bot protection on login and signup
- Secure storage of sensitive user data (Aadhaar/ID Number) using **AES-256 encryption**
- An authenticated profile dashboard that **decrypts Aadhaar data only when required**
- **Show/Hide Aadhaar** feature with masked display for privacy
- A clean, responsive frontend with proper client-side and server-side error handling
- Transparent documentation of **AI-assisted development**, as required by the assignment

This project demonstrates secure backend design, clean API structure, encryption best practices, bot protection, and a modern React-based frontend.

---

## Tech Stack

### Backend
- **Node.js**
- **Express.js**
- **MongoDB** (Mongoose)
- **JWT** (JSON Web Tokens)
- **bcrypt** (password hashing)
- **AES-256 encryption** (Node.js crypto module)
- **Cloudflare Turnstile** (bot protection)
- **Axios** (for Turnstile verification)
- **Jest** (unit testing)

### Frontend
- **React** (Vite)
- **Tailwind CSS**
- **Axios**
- **React Router**
- **Lucide React Icons**
- **Cloudflare Turnstile Widget**

---

## Features Implemented

### Authentication & Security
- User signup with password hashing using bcrypt
- User login with JWT-based stateless authentication
- **Cloudflare Turnstile integration** to prevent bot attacks on login and signup
- JWT stored securely in HTTP-only cookies
- Logout endpoint that properly clears authentication cookies
- Protected routes with JWT verification middleware

### Data Protection
- Aadhaar/ID number stored **encrypted at rest** using AES-256
- Aadhaar decrypted **only when serving authenticated profile data**
- Aadhaar validation (must be exactly 12 digits)
- **Show/Hide Aadhaar** functionality with masked display (XXXX XXXX 9012)
- Formatted Aadhaar display with proper spacing (1234 5678 9012)

### Profile Management
- Authenticated `/profile` endpoint
- Secure profile dashboard displaying:
  - Name
  - Email
  - Decrypted Aadhaar number (with toggle visibility)


### Error Handling
- Proper HTTP status codes on backend
- User-friendly error messages on frontend
- Unauthorized users see a clear "Access Denied" message
- Turnstile verification failures handled gracefully

### Frontend UI
- Clean, modern UI using Tailwind CSS
- Mobile-responsive layout
- Dark mode support
- Reusable components and clean layout structure
- Loading states and smooth transitions
- Interactive elements with hover effects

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
  "aadhaar": "123412341234",
  "turnstileToken": "cloudflare_token_here"
}
```

**Response**
```json
{
  "message": "User registered successfully"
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
  "password": "password123",
  "turnstileToken": "cloudflare_token_here"
}
```

**Response**
```json
{
  "message": "Login successful"
}
```

**Note:** JWT token is set in HTTP-only cookie

#### Logout
```http
POST /api/v1/logout
```

**Response**
```json
{
  "message": "Logged out successfully"
}
```

### User Profile APIs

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
  aadhaarEncrypted: String, // AES-256 encrypted
  createdAt: Date
}
```

---

## Encryption & Security Design

### Password Security
- **Passwords** are hashed using bcrypt with salt rounds (one-way)
- Passwords are **never stored in plain text**
- Passwords are **never decrypted** (only compared during login)

### Aadhaar Encryption
- **Aadhaar numbers** are encrypted using AES-256-CBC (two-way)
- Stored encrypted in the database
- Decrypted **only when required** for profile display
- Uses a secure encryption key from environment variables

### Authentication
- **JWT** tokens for stateless authentication
- Tokens stored in HTTP-only cookies (not accessible via JavaScript)
- Tokens include user ID and expiration time (1 hour)
- Protected routes verify token validity using middleware

### Bot Protection
- **Cloudflare Turnstile** integration on login and signup
- Frontend generates challenge token
- Backend verifies token with Cloudflare API before processing requests
- Prevents automated bot attacks and spam registrations

---

## Cloudflare Turnstile Setup

### Step 1: Create Cloudflare Account
1. Go to https://dash.cloudflare.com/
2. Sign up or log in to your account

### Step 2: Setup Turnstile
1. Navigate to **"Turnstile"** in the left sidebar under "Protect and Connect"
2. Click **"Add Site"**
3. Fill in the details:
   - **Site name:** Your application name
   - **Domain:** `localhost` (for development) or your production domain
   - **Widget Mode:** Select "Managed" (recommended)
4. Click **"Create"**

### Step 3: Get Your Keys
After creating the site, you'll receive two keys:
- **Site Key** (Public key for frontend)
- **Secret Key** (Private key for backend)

### Step 4: Configure Keys

**Frontend Configuration:**
In your React components (Login.jsx, Signup.jsx), add:
```jsx
<div
  className="cf-turnstile"
  data-sitekey="YOUR_SITE_KEY_HERE"
  data-callback="onTurnstileSuccess"
  data-theme="auto"
></div>
```

**Backend Configuration:**
Add to your `.env` file:
```env
TURNSTILE_SECRET_KEY=your_secret_key_here
```

### Testing Keys (Development Only)
For testing purposes, Cloudflare provides test keys that always pass:
- **Site Key:** `1x00000000000000000000AA`
- **Secret Key:** `1x0000000000000000000000000000000AA`

⚠️ **Warning:** Replace test keys with real keys before production deployment!

---

## Unit Testing

Unit tests are written using **Jest** to validate the encryption and decryption logic.

### What is Tested
- Encrypt → Decrypt cycle returns the original Aadhaar number
- Multiple test cases are executed to ensure consistency and correctness
- Edge cases for encryption/decryption are validated

### Running Tests
```bash
cd backend
npm test
```

### Example Test Logic
1. Input Aadhaar number
2. Encrypt the value using AES-256
3. Decrypt the encrypted value
4. Assert decrypted value equals original input
5. Repeat with multiple test cases

This satisfies the assignment requirement to test encryption/decryption logic.

---

## Setup & Run Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager
- Cloudflare account (for Turnstile keys)

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file in backend root:**
```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
AES_SECRET=your_aes_encryption_secret
YOUR_SECRET_KEY=your_cloudflare_secret_key
```

**Example `.env` values:**
```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/secure-user-db
JWT_SECRET=your-super-secret-jwt-key-change-this
AES_SECRET=your-super-secret-aes-key-change-this
TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA
```

4. **Run the backend server:**
```bash
npm start
# or for development with auto-restart
nodemon index.js
```

Backend runs on:
```
http://localhost:4000
```

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```


1. **Run the frontend:**
```bash
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

### Full Stack Testing

1. Start MongoDB (if running locally)
2. Start backend server (port 4000)
3. Start frontend development server (port 5173)
4. Open http://localhost:5173 in your browser
5. Test signup, login and profile access

---

## Project Structure
```
project-root/
│
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── adminctrl.js
│   │   ├── auth.js
│   │   └── user_ctrl.js
│   ├── middlewares/
│   │   └── auth.js
│   ├── models/
│   │   └── user.js
│   ├── routes/
│   │   └── route.js
│   ├── tests/
│   │   └── encryption.test.js
│   ├── utils/
│   │   └── encryption.js
│   ├── .env
│   ├── .gitignore
│   ├── index.js
│   ├── package-lock.json
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── AuthLayout.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Signup.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
│
└── README.md
```

---

## Key Features Walkthrough

### 1. User Registration Flow
1. User fills signup form (name, email, password, Aadhaar)
2. Completes Cloudflare Turnstile challenge
3. Frontend sends data + Turnstile token to backend
4. Backend verifies Turnstile token with Cloudflare
5. Password is hashed with bcrypt
6. Aadhaar is encrypted with AES-256
7. User data saved to MongoDB
8. Success message displayed

### 2. User Login Flow
1. User enters email and password
2. Completes Cloudflare Turnstile challenge
3. Frontend sends credentials + Turnstile token
4. Backend verifies Turnstile token
5. Backend validates credentials
6. JWT token generated and set in HTTP-only cookie
7. User redirected to profile page

### 3. Profile Access
1. User navigates to profile page
2. Frontend sends GET request with JWT cookie
3. Backend middleware verifies JWT
4. Aadhaar decrypted from database
5. Profile data sent to frontend
6. User can toggle Aadhaar visibility


### 4. Logout
1. User clicks logout button
2. Frontend calls logout API
3. Backend clears JWT cookie
4. User redirected to login page

---

## Security Best Practices Implemented

✅ Passwords hashed with bcrypt (never stored plain)  
✅ Sensitive data (Aadhaar) encrypted with AES-256  
✅ JWT stored in HTTP-only cookies (XSS protection)  
✅ Protected routes with authentication middleware  
✅ Bot protection with Cloudflare Turnstile  
✅ Input validation on both frontend and backend  
✅ Proper error handling without leaking sensitive info  
✅ CORS configured properly  
✅ Environment variables for secrets  
✅ Password strength requirements enforced  

---

## AI Tool Usage Log (MANDATORY)

### AI-Assisted Tasks

#### Backend Development (ChatGPT)
- Designed AES-256 encryption and decryption utility
- Generated JWT authentication middleware
- Created Jest unit tests for encryption/decryption logic
- Assisted in backend controller structure and API design
- Debugged middleware, routing, and authentication issues

#### Frontend Development (Claude AI)
- Integrated Cloudflare Turnstile widget in Login and Signup pages
- Designed responsive UI with Tailwind CSS
- Created show/hide Aadhaar functionality with masking
- Implemented password change form with validation
- Debugged React state management and form handling
- Created reusable AuthLayout component
- Assisted with keyboard event handling (Enter key submit)

#### Security & Integration (Claude AI)
- Guided through Cloudflare Turnstile setup process
- Implemented Turnstile verification on backend
- Debugged cookie clearing issues in logout
- Helped format Aadhaar display with proper spacing
- Assisted in proper error handling for Turnstile failures

#### Documentation (ChatGPT & Claude AI)
- Assisted in drafting comprehensive README.md
- Structured API documentation
- Created setup instructions
- Documented security best practices
- Organized Cloudflare Turnstile setup guide

### Specific Code Generated by AI
- Turnstile integration code (Frontend & Backend)
- Encryption/Decryption utility functions
- JWT middleware for route protection
- Show/Hide Aadhaar toggle feature
- Aadhaar formatting functions
- Form validation logic

### Manual Modifications
- Project structure and organization
- MongoDB schema design
- API endpoint routing
- Cookie configuration fine-tuning
- UI/UX adjustments for better user experience
- Integration testing and bug fixes

### Effectiveness Score
**Score: 4.5 / 5**

AI tools significantly accelerated development by:
- ✅ Generating boilerplate code quickly
- ✅ Providing security best practices
- ✅ Debugging complex issues efficiently
- ✅ Creating comprehensive documentation
- ✅ Implementing modern UI components

Minor adjustments were required for:
- ⚠️ Environment-specific configurations
- ⚠️ Integration between frontend and backend
- ⚠️ Fine-tuning security settings

Overall, AI assistance reduced development time by approximately 60-70% while maintaining code quality and security standards.



## Future Enhancements

- [ ] Email verification on signup
- [ ] Forgot password functionality
- [ ] Two-factor authentication (2FA)
- [ ] Rate limiting on API endpoints
- [ ] User profile picture upload
- [ ] Audit logs for sensitive operations
- [ ] Admin dashboard for user management
- [ ] Password strength meter
- [ ] Session timeout warnings
- [ ] Export user data feature (GDPR compliance)

---

## Submission Notes

- Assignment 2 was intentionally not implemented (as only one assignment was required)
- This repository contains:
  - Complete backend and frontend code
  - Cloudflare Turnstile integration
  - Show/Hide Aadhaar feature
  - Unit tests for encryption
  - Comprehensive documentation
  - Clear setup instructions

---

## License

This project is created for educational purposes as part of the GET 2026 Full Stack Assignment.

---


## Final Notes

This project focuses on **security**, **user experience**, **bot protection**, and **correctness**, closely following real-world engineering practices and the exact expectations outlined in the GET 2026 assignment. All AI assistance has been transparently documented as required.

The implementation demonstrates:
- Production-ready security practices
- Modern web development standards
- Clean code architecture
- Comprehensive error handling
- User-friendly interface design
- Proper documentation standards