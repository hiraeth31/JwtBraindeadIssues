// src/main.tsx
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Импортируем наши страницы
import { ArticlesPage } from "./pages/ArticlesPage.tsx";
import { LoginPage } from "./pages/LoginPage.tsx";
import { RegisterPage } from "./pages/RegisterPage.tsx";
import { ProfilePage } from "./pages/ProfilePage.tsx";
import { AuthProvider } from "./contexts/auth/AuthContext.tsx";

// Создаем роутер
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App теперь наш основной layout
    children: [
      {
        path: "/",
        element: <ArticlesPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
      {
        path: "/profile",
        element: <ProfilePage />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);
