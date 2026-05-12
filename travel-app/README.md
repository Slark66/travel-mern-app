# ✈ Travel — Full Stack MERN Application

A complete full-stack travel booking website built with the MERN stack (MongoDB, Express.js, React, Node.js). Inspired by a modern travel platform UI.

---

## 🌟 Features

### Frontend (React)
- 🏠 **Home Page** — Hero section, featured tours, Why Choose Us section, stats banner
- 🗺 **Tours Page** — Paginated grid of all tours
- 🔍 **Search** — Filter by city, distance, and group size
- 📄 **Tour Detail** — Full tour info, image hero, booking form, reviews
- 🔐 **Auth Pages** — Login & Register with JWT
- 📋 **My Bookings** — View all personal bookings with status
- 📱 **Fully Responsive** — Mobile-first design

### Backend (Node.js + Express)
- 🔑 JWT Authentication (Register / Login)
- 🗺 Tours CRUD (with admin-only create/update/delete)
- ⭐ Reviews system with automatic rating recalculation
- 📅 Booking system with per-user access control
- 🌱 Auto-seeding of 8 sample tours on first run

---

## 🏗 Project Structure

```
travel-app/
├── backend/
│   ├── models/          # Mongoose schemas (User, Tour, Review, Booking)
│   ├── routes/          # Express routes (auth, tours, reviews, bookings)
│   ├── middleware/       # JWT auth middleware
│   ├── seedData.js       # Auto-seeds 8 tours
│   ├── server.js         # Express app entry point
│   └── .env              # Environment variables
│
└── frontend/
    ├── public/           # HTML template
    └── src/
        ├── components/   # Navbar, Footer, TourCard, SearchBar
        ├── pages/        # Home, Tours, TourDetail, Login, Register, MyBookings
        ├── context/      # AuthContext (global auth state)
        └── hooks/        # useFetch custom hook
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com))

### 1. Clone / Download the project

### 2. Start the Backend

```bash
cd backend
npm install
# Edit .env with your MongoDB URI if needed
npm run dev
```

Server runs on **http://localhost:5000**

### 3. Start the Frontend

```bash
cd frontend
npm install
npm start
```

App opens at **http://localhost:3000**

---

## ⚙ Environment Variables (`backend/.env`)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/traveldb
JWT_SECRET=travelSecret2024SuperSecure
```

For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/traveldb
```

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get logged-in user |

### Tours
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tours` | Get all tours (paginated, filterable) |
| GET | `/api/tours/featured` | Get featured tours |
| GET | `/api/tours/:id` | Get single tour |
| POST | `/api/tours` | Create tour (admin only) |
| PUT | `/api/tours/:id` | Update tour (admin only) |
| DELETE | `/api/tours/:id` | Delete tour (admin only) |

Query params: `?city=Paris&distance=1000&maxGroupSize=10&page=0&limit=8`

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reviews/:tourId` | Submit review (auth required) |
| GET | `/api/reviews/:tourId` | Get tour reviews |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create booking (auth required) |
| GET | `/api/bookings/user/:userId` | Get user's bookings |
| GET | `/api/bookings` | Get all bookings (admin only) |
| PUT | `/api/bookings/:id` | Update booking status (admin only) |

---

## 🎨 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Context API |
| Styling | Custom CSS (CSS Variables, Flexbox, Grid) |
| Icons | Remix Icons |
| Fonts | Playfair Display + DM Sans |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Notifications | React Toastify |

---

## 🔐 Admin Access

To create an admin user, register normally then update the role in MongoDB:

```js
// In MongoDB shell or Compass
db.users.updateOne({ email: "admin@email.com" }, { $set: { role: "admin" } })
```

---

## 📱 Screenshots

- **Home**: Full-screen hero with search bar, featured tour grid, Why Us section
- **Tours**: Filterable paginated grid
- **Tour Detail**: Image hero, booking sidebar, reviews section  
- **Auth**: Full-screen background login/register cards
- **My Bookings**: Status-coded booking history

---

Built with ❤️ using the MERN Stack
