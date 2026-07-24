# Store Rating Application

A full-stack Store Rating Application built using React, Redux Toolkit, Express.js, Prisma ORM, PostgreSQL, and JWT Authentication.

The application allows Administrators to manage stores and users, Normal Users to rate stores, and Store Owners to monitor ratings received by their store.

---

## Features

### Authentication

- User Registration
- User Login
- JWT Authentication
- Change Password
- Protected Routes
- Role-Based Access Control

---

### Admin

- Dashboard
- View Total Users
- View Total Stores
- View Total Ratings
- Add Users
- Add Stores
- View Users
- View Stores
- Search
- Sorting
- Pagination

---

### Normal User

- Browse Stores
- Search Stores
- Sort Stores
- Pagination
- Submit Ratings
- Update Ratings
- View Personal Rating
- View Store Average Rating

---

### Store Owner

- Dashboard
- View Store Details
- View Average Rating
- View Total Ratings
- View Users Who Rated the Store
- Search
- Sorting
- Pagination

---

## Tech Stack

### Frontend

- React (Vite)
- React Router DOM
- Redux Toolkit
- React Redux
- Axios
- React Hook Form
- Tailwind CSS
- DaisyUI
- React Hot Toast

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT
- bcrypt

### Database

- PostgreSQL

### Development

- Docker
- Prisma Studio

---

## Project Structure

```
Store-Rating-App/
│
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validations/
│   │   ├── config/
│   │   └── app.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── hooks/
│   └── package.json
│
└── README.md
```

## Prerequisites

Before running the project, ensure the following are installed:

- Node.js (v18 or later)
- npm
- Docker Desktop (or Docker Engine)
- Git

Verify installation:

```bash
node -v
npm -v
docker --version
git --version
```

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Shifan2077/store-rating-app.git
cd store-rating-app
```

---

## 2. Start PostgreSQL using Docker

Make sure Docker Desktop (or Docker Engine) is installed and running.

Navigate to the backend directory and start the PostgreSQL container:

```bash
cd backend

docker compose up -d
```

Verify the container is running:

```bash
docker ps
```

You should see the PostgreSQL container running.

---

## 3. Backend Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder.

Example:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/store_rating_db"
JWT_SECRET="your_secret_key"
PORT=5000
```

Run the Prisma migrations:

```bash
npx prisma migrate dev
```

Generate the Prisma Client:

```bash
npx prisma generate
```

(Optional) Open Prisma Studio:

```bash
npx prisma studio
```

Start the backend server:

```bash
npm run dev
```

---

## 4. Frontend Setup

Open a new terminal:

```bash
cd frontend

npm install

npm run dev
```

---

## 5. Access the Application

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:5000
```

---

## Stopping Docker

When finished, stop the PostgreSQL container:

```bash
docker compose down
```

To remove the associated volumes (this deletes database data):

```bash
docker compose down -v
```

---

## API Endpoints

### Authentication

```
POST /api/auth/register
POST /api/auth/login
PUT /api/auth/change-password
```

### Admin

```
GET /api/admin/dashboard

GET /api/admin/users
POST /api/admin/users

GET /api/admin/stores
POST /api/admin/stores
```

### User

```
GET /api/stores

POST /api/ratings

PUT /api/ratings/:storeId
```

### Store Owner

```
GET /api/store-owner/dashboard

GET /api/store-owner/ratings
```

---

## Roles

- ADMIN
- USER
- STORE_OWNER

---

## Features Implemented

- JWT Authentication
- Role-Based Authorization
- CRUD Operations
- Search
- Sorting
- Pagination
- Store Rating System
- Responsive UI
- Protected Routes
- Reusable Components
- Redux State Management

---

## Author

**Md. Shifan Sajid Nagarji**

GitHub: https://github.com/Shifan2077