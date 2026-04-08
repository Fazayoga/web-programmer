# 🔐 AuthApp — Sistem Login dengan JWT Authentication

Aplikasi web full-stack dengan sistem autentikasi yang aman menggunakan JWT (HttpOnly Cookie), bcrypt password hashing, dan React.js + Express.js.

---

## 🚀 Cara Menjalankan Project

### Prasyarat
- Node.js >= 18.x
- MySQL Server (aktif di port 3306)
- npm >= 8.x

---

### 1. Setup Backend

```bash
cd backend

# Copy dan edit file konfigurasi
cp .env.example .env
# Edit .env sesuai kredensial MySQL Anda

# Install dependencies
npm install

# Buat database + tabel + user demo otomatis
npm run seed

# Jalankan server (development)
npm run dev
```

Backend berjalan di: **http://localhost:5000**

---

### 2. Setup Frontend

```bash
# Di root folder (web-programmer/)
npm install
npm run dev
```

Frontend berjalan di: **http://localhost:5173**

---

### 3. Login Demo

| Field    | Value                |
|----------|----------------------|
| Email    | `demo@example.com`   |
| Password | `password123`        |

---

### 4. Menjalankan Unit Test

```bash
cd backend
npm test
```

---

## 🛠 Tech Stack

| Layer       | Teknologi                                         |
|-------------|---------------------------------------------------|
| Frontend    | React 18, Vite 4, React Router v6, Axios          |
| Backend     | Node.js, Express.js 5                             |
| Database    | MySQL 8 (via mysql2)                              |
| Auth        | JWT (jsonwebtoken) + HttpOnly Cookie              |
| Keamanan    | bcryptjs, helmet, express-rate-limit, CORS        |
| Testing     | Jest, Supertest                                   |
| Styling     | Vanilla CSS (Glassmorphism + Dark Mode)           |

---

## 🏗 Arsitektur Aplikasi

```
BROWSER (React + Vite)
  ├── /            → LoginPage     (PublicRoute)
  └── /dashboard   → DashboardPage (PrivateRoute)
        │
        │ Axios (withCredentials: true)
        ▼
EXPRESS API (localhost:5000)
  ├── POST /api/auth/login   → rateLimiter → login()
  ├── GET  /api/auth/me      → authMiddleware → getMe()
  ├── POST /api/auth/logout  → logout()
  └── GET  /api/dashboard    → authMiddleware → protected
        │
        │ mysql2 pool
        ▼
MySQL (auth_db.users)
  └── id, name, email, password[bcrypt hash], created_at
```

---

## 🔒 Alur Autentikasi

```
1. User submit form Login
2. Client-side validation (email format, required fields)
3. POST /api/auth/login (max 5x/menit per IP)
4. Server: cari user by email di MySQL
5. bcrypt.compare(password, hash)
6. Sukses → JWT ditandatangani → set HttpOnly Cookie
7. React redirect ke /dashboard
8. GET /api/auth/me → verifikasi JWT dari cookie
9. Dashboard tampilkan data user
```

---

## 🔐 Fitur Keamanan

| Fitur                    | Detail                                                     |
|--------------------------|------------------------------------------------------------|
| bcrypt (rounds=12)       | Password di-hash, tidak pernah disimpan plain text         |
| HttpOnly Cookie          | JWT tidak dapat diakses via JS (anti-XSS)                 |
| SameSite=Lax             | Proteksi CSRF dasar                                        |
| Helmet.js                | HTTP security headers (CSP, HSTS, X-Frame, dll.)          |
| Rate Limiting            | 5 percobaan/menit per IP → 429 Too Many Requests          |
| Generic Error Message    | "Invalid email or password" (anti user enumeration)        |
| CORS                     | Hanya mengizinkan origin frontend yang diketahui           |

---

## 📡 API Endpoints

| Method | Endpoint            | Auth? | Deskripsi                      |
|--------|---------------------|-------|--------------------------------|
| POST   | `/api/auth/login`   | No    | Login, set JWT cookie          |
| POST   | `/api/auth/logout`  | No    | Hapus JWT cookie               |
| GET    | `/api/auth/me`      | Yes   | Ambil data user dari sesi      |
| GET    | `/api/dashboard`    | Yes   | Endpoint protected contoh      |
| GET    | `/api/health`       | No    | Health check server            |

---

## ✅ Fitur Bonus

- [x] Rate Limiting — 5 percobaan/menit per IP
- [x] Unit Test — Jest + Supertest (validation + auth endpoints)
- [x] Dark Mode Toggle — persisten via localStorage
- [x] Loading Animation — spinner saat proses login
- [ ] Deploy — lihat panduan di README (Render + Vercel + Railway)

---

## 📁 Struktur Folder

```
web-programmer/
├── src/                        # Frontend React
│   ├── components/
│   │   ├── DarkModeToggle.jsx
│   │   ├── PasswordInput.jsx
│   │   └── RouteGuards.jsx
│   ├── context/AuthContext.jsx
│   ├── hooks/useDarkMode.js
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   └── DashboardPage.jsx
│   ├── utils/api.js
│   ├── utils/validators.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/authController.js
│   │   ├── middleware/authMiddleware.js
│   │   ├── middleware/rateLimiter.js
│   │   ├── routes/authRoutes.js
│   │   ├── utils/jwtUtils.js
│   │   ├── utils/validators.js
│   │   └── app.js
│   ├── scripts/seed.js
│   ├── tests/auth.test.js
│   ├── tests/validation.test.js
│   ├── server.js
│   └── .env.example
│
├── index.html
├── vite.config.js
└── README.md
```
