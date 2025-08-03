# 🏥 Doctor Appointment Booking System – Backend API

A scalable, role-based backend system for booking doctor appointments, built with **NestJS**, **PostgreSQL**, and **TypeORM**, following clean architecture principles.

---

## 🚀 Features

- ✅ JWT-based authentication (`signup`, `signin`)
- ✅ Role-based access control (`Admin`, `User`)
- ✅ Doctor CRUD operations (Admin only for Create/Update/Delete)
- ✅ Public doctor listing and filtering (e.g., by specialization)
- ✅ Appointment booking and retrieval
- ✅ Create appointment with existing doctor (doctor ID lookup by name)
- ✅ Filter appointments by `doctorId` and `patientName` with pagination
- ✅ Prevent booking if doctor not found
- ✅ Time conflict validation for appointments
- ✅ Swagger API documentation
- ✅ Database seeding support

---

## 🧱 Tech Stack

- Backend: NestJS (TypeScript)
- Database: PostgreSQL with TypeORM
- Authentication: JWT + Role Guards
- Validation: class-validator, class-transformer
- Documentation: Swagger

---

## 📂 Project Structure

```
src/
│
├── auth/           # Login, signup, JWT logic
├── user/           # User model and role logic
├── doctor/         # Doctor entity and services
├── appointment/    # Appointment booking logic
├── database/       # Database config and seed scripts
├── common/         # Shared decorators, guards, interceptors
├── config/         # typeorm config
└── main.ts         # Application entry point
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repo

```
git clone https://github.com/your-username/doctor-appointment-api.git
cd doctor-appointment-api
```

### 2. Install Dependencies

```
npm install
```

### 3. Setup Environment Variables

Create a `.env` file in the root directory:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_DATABASE=doctor_booking

JWT_SECRET=supersecret
JWT_EXPIRES_IN=3600s
```

### 4. Create PostgreSQL Database

```
CREATE DATABASE doctor_booking;
```

Or use pgAdmin to create it manually.

### 5. Run the Server

```
npm run start:dev
```

---

## 🧪 Seeding Data

To seed initial users, doctors, and appointments:

```
npm run seed
```

This will insert:

- 1 admin user
- Sample doctors
- Sample appointment slots

---

## 🔑 Authentication

### Signup

```
POST /auth/signup
```

**Payload:**

```
{
  "email": "user@example.com",
  "password": "password123",
  "role": "user"
}
```

### Signin

```
POST /auth/signin
```

**Response:**

```
{
  "access_token": "your-jwt-token"
}
```

---

## 🔐 Roles & Permissions

| Role  | Permissions                        |
|-------|------------------------------------|
| Admin | Can create/update/delete doctors   |
| User  | Can view doctors & book appointments |

---

## 📘 API Documentation (Swagger)

```
http://localhost:3000/api
```

---

## ✅ Example Requests

### Get Doctors

```
GET /doctors?specialization=cardiology&page=1&limit=10
```

### Book Appointment

```
POST /appointments
Authorization: Bearer <token>
```

**Payload:**

```
{
  "doctorId": "uuid",
  "time": "2025-08-05T10:30:00.000Z"
}
```

---

## 🧼 Available Scripts

| Command       | Description                      |
|---------------|----------------------------------|
| start:dev     | Run app in development mode      |
| seed          | Seed database with dummy data    |
| build         | Build the project                |
| test          | Run unit tests                   |

---

## 🧑‍💻 Author

**Nishant Pandey**  
Senior Full Stack Developer  
LinkedIn • GitHub
