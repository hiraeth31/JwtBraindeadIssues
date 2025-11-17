// src/components/Header.tsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth/useAuth";

export const Header = () => {
  const { accessToken, logout } = useAuth();
  return (
    <header className="p-4 border-b bg-background">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          Мой Блог
        </Link>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link to="/">Статьи</Link>
          </Button>

          {accessToken ? (
            <Button asChild>
              <Link to="/profile">Профиль</Link>
            </Button>
          ) : (
            <Button variant="ghost" asChild>
              <Link to="/login">Войти</Link>
            </Button>
          )}

          <Button variant="outline" asChild>
            <Link to="/register">Регистрация</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
};
