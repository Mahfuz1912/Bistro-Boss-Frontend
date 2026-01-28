# 🍽️ Bistro Boss Restaurant

A modern, full-featured restaurant management web application built with React, Firebase, Vite, and Tailwind CSS. Complete with user authentication, online ordering, reservations, and admin dashboard.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Firebase](https://img.shields.io/badge/Firebase-Auth-orange?logo=firebase)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-cyan?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7.0-purple?logo=vite)

## ✨ Features

### 🔒 Authentication

- Email/Password registration and login
- Google OAuth integration
- Password reset via email
- Protected routes for users and admins

### 🍕 Menu & Ordering

- Browse menu categories (Pizza, Salads, Soups, Desserts, Drinks)
- Add items to cart with quantity management
- Secure checkout with Stripe payments
- Order history tracking

### 👤 User Dashboard

- Profile management with image upload (ImgBB)
- View and manage cart items
- Make reservations
- Payment history
- Add reviews

### 🛠️ Admin Dashboard

- Admin home with analytics charts
- Add/Edit/Delete menu items
- Manage all orders
- View all users
- Contact messages management

### 🎨 Modern UI/UX

- Fully responsive design (mobile-first)
- Tailwind CSS + DaisyUI components
- Image carousels and sliders
- Toast notifications
- Loading states

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Firebase account
- ImgBB API key (for image uploads)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd Client
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   # Firebase Configuration
   VITE_API_KEY=your_firebase_api_key
   VITE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_PROJECT_ID=your_project_id
   VITE_STORAGE_BUCKET=your_project_id.appspot.com
   VITE_MESSAGING_SENDER_ID=your_sender_id
   VITE_APP_ID=your_app_id

   # Backend Server URL
   VITE_SERVER_URL=your_backend_server_url

   # ImgBB API Key (for image uploads)
   VITE_IMAGE_UPLOAD_API_KEY=your_imgbb_api_key
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser** at `http://localhost:5173`

## 🔧 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing one)
3. Enable **Authentication** and add sign-in providers:
   - Email/Password
   - Google
   - GitHub (optional)
4. Go to **Project Settings > General > Your apps**
5. Register a web app and copy the configuration values

## 🔐 Demo Credentials

| Role  | Email           | Password |
| ----- | --------------- | -------- |
| Admin | admin@admin.com | Admin123 |

> ⚠️ **Note:** These are demo credentials for testing purposes only.

## 📁 Project Structure

```
src/
├── assets/                 # Images and static assets
├── component/
│   ├── AdminDashboard/     # Admin panel components
│   │   ├── AddItem/        # Add menu items
│   │   ├── Admin/          # Admin home with charts
│   │   ├── AllUser/        # User management
│   │   ├── ManageBooking/  # Order management
│   │   └── ManageItem/     # Menu item management
│   ├── AuthProvider/       # Auth context and provider
│   ├── Contact/            # Contact page
│   ├── ErrorPage/          # 404 error page
│   ├── fireBase/           # Firebase configuration
│   ├── footer/             # Footer component
│   ├── Home/               # Landing page components
│   │   └── Component/      # Banner, Menu, Testimonials, etc.
│   ├── Loading/            # Loading spinner
│   ├── Login/              # Login page
│   ├── MainLayout/         # Layout wrappers
│   ├── Menu/               # Menu page with categories
│   ├── Navbar/             # Navigation component
│   ├── OurShop/            # Shop page
│   ├── privateRoute/       # Route protection
│   ├── Profile/            # User profile
│   ├── Register/           # Registration page
│   ├── roter/              # React Router config
│   ├── Shared/             # Reusable components
│   └── UserDashboard/      # User dashboard components
│       ├── AddReview/      # Add reviews
│       ├── MyBooking/      # User bookings
│       ├── MyCart/         # Shopping cart
│       ├── Payment/        # Checkout & payments
│       ├── PaymentHistory/ # Payment records
│       ├── Reservation/    # Make reservations
│       └── UserHome/       # User dashboard home
├── hooks/
│   ├── useAdmin.jsx        # Admin check hook
│   ├── useAuth.js          # Authentication hook
│   ├── useAxiosPublic.jsx  # Public API requests
│   ├── useAxiosSecure.jsx  # Authenticated API requests
│   ├── useCartItem.jsx     # Cart management
│   ├── useMenuData.jsx     # Menu data fetching
│   └── useUsersData.jsx    # Users data hook
├── index.css               # Tailwind imports
└── main.jsx                # App entry point
```

## 📜 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## � Deployment

This project is configured for Firebase Hosting:

```bash
npm run build
firebase deploy
```

## 🛠️ Tech Stack

- **Frontend:** React 19, React Router DOM
- **Styling:** Tailwind CSS 4.0, DaisyUI
- **Authentication:** Firebase Auth
- **State Management:** React Context API, TanStack Query
- **HTTP Client:** Axios
- **Payments:** Stripe
- **Image Hosting:** ImgBB
- **Build Tool:** Vite
- **Hosting:** Firebase Hosting

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ for Bistro Boss Restaurant
