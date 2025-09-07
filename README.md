# Employee Management Application

A full-stack employee management app with Node.js, MongoDB, and React.

## Features
- Secure admin login
- Add, edit, delete, and search employees
- Responsive, modern UI

## Prerequisites
- Node.js (v18+ recommended)
- npm
- MongoDB (local or Atlas)

## Setup Instructions

### 1. Clone or Download the Project

```
git clone <repo-url>
cd demo
```

### 2. Install Dependencies

#### Backend
```
cd backend
npm install
```

#### Frontend
```
cd ../frontend
npm install
```

### 3. Start MongoDB

- Make sure MongoDB is running locally (default: `mongodb://localhost:27017`).

### 4. Start the Backend Server

```
cd backend
node index.js
```
- The backend runs on [http://localhost:4000](http://localhost:4000)
- Default admin: `admin` / `admin123`

### 5. Start the Frontend

```
cd frontend
npm start
```
- The frontend runs on [http://localhost:3000](http://localhost:3000)

## Usage
- Login as admin
- Manage employees (add, edit, delete, search)

## Tech Stack
- Node.js, Express, MongoDB, Mongoose
- React, Axios, Lucide-react
- Modern CSS (inline and utility classes)

---

For any issues, please open an issue or contact the maintainer.
