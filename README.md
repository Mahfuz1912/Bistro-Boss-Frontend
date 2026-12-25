# 🔐 React Authentication Template

A modern, production-ready authentication template built with React, Firebase, Vite, and Tailwind CSS. Perfect for quickly bootstrapping your next project with secure user authentication.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Firebase](https://img.shields.io/badge/Firebase-Auth-orange?logo=firebase)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-cyan?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7.0-purple?logo=vite)

## ✨ Features

- **🔒 Complete Authentication Flow**

  - Email/Password registration and login
  - Google OAuth integration
  - GitHub OAuth integration (ready to enable)
  - Password reset via email
  - Secure session management

- **👤 User Management**

  - Profile page with editable details
  - Avatar support (URL-based)
  - Account status display

- **🛡️ Protected Routes**

  - Private route wrapper component
  - Automatic redirect to login
  - Return to original page after login

- **🎨 Modern UI/UX**

  - Responsive design (mobile-first)
  - Tailwind CSS + DaisyUI components
  - Loading states and spinners
  - Toast notifications
  - Beautiful gradient backgrounds

- **📁 Clean Architecture**
  - Modular component structure
  - Custom `useAuth` hook
  - Centralized auth context
  - Environment-based configuration

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd DemoAuthenticationProjectTemplete
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Firebase**

   Copy the example environment file:

   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` with your Firebase credentials:

   ```env
   VITE_API_KEY=your_api_key
   VITE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_PROJECT_ID=your_project_id
   VITE_STORAGE_BUCKET=your_project_id.appspot.com
   VITE_MESSAGING_SENDER_ID=your_sender_id
   VITE_APP_ID=your_app_id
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

## 📁 Project Structure

```
src/
├── component/
│   ├── AuthProvider/       # Auth context and provider
│   ├── Contact/            # Contact page
│   ├── ErrorPage/          # 404 error page
│   ├── fireBase/           # Firebase configuration
│   ├── footer/             # Footer component
│   ├── Home/               # Landing page with hero
│   ├── Loading/            # Reusable loading spinner
│   ├── Login/              # Login page with forgot password
│   ├── MainLayout/         # Main layout wrapper
│   ├── Navbar/             # Navigation component
│   ├── privateRoute/       # Protected route wrapper
│   ├── Profile/            # User profile page
│   ├── Register/           # Registration page
│   └── roter/              # React Router configuration
├── hooks/
│   └── useAuth.js          # Custom auth hook
├── index.css               # Tailwind imports
└── main.jsx                # App entry point
```

## 🎯 Usage

### Using the Auth Hook

```jsx
import { useAuth } from "./hooks/useAuth";

function MyComponent() {
  const {
    user,
    loading,
    handleLogin,
    handleLogout,
    handleRegister,
    handleLoginWithGoogle,
    handlePasswordReset,
  } = useAuth();

  if (loading) return <Loading />;

  return user ? <Dashboard /> : <Login />;
}
```

### Protecting Routes

```jsx
import PrivateRoute from "./component/privateRoute/PrivateRoute";

// In your router config
{
  path: "dashboard",
  element: (
    <PrivateRoute>
      <Dashboard />
    </PrivateRoute>
  ),
}
```

## 📜 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## 🛠️ Customization

### Changing the Theme

Edit `src/index.css` to customize DaisyUI theme:

```css
@import "tailwindcss";
@plugin "daisyui" {
  themes: light --default, dark --prefersDark;
}
```

### Adding New Protected Pages

1. Create your component in `src/component/`
2. Add the route in `src/component/roter/router.jsx`
3. Wrap with `<PrivateRoute>` if authentication required

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ using React, Firebase, and Tailwind CSS
