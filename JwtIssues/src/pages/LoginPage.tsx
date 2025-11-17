// src/pages/LoginPage.tsx
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/auth/useAuth";

// Тип для полей нашей формы
type LoginFields = {
  email: string;
  password: string;
};

export const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFields>();

  const navigate = useNavigate();
  const { login, accessToken, isLoading, isError } = useAuth();

  // Эта функция вызовется только если валидация прошла успешно
  const onSubmit = async (data: LoginFields) => {
    await login(data.email, data.password);
    // В реальном приложении навигация будет зависеть от успеха логина,
    // но для примера переходим сразу.
    // Ты можешь добавить проверку !isError после ответа от login
    navigate("/profile");
  };

  return (
    <div className="flex flex-col justify-center items-center pt-10 gap-4">
      {/* Обертываем все в тег form и передаем в него handleSubmit */}
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Вход</CardTitle>
            <CardDescription>
              Введите свой email и пароль, чтобы войти в аккаунт.
            </CardDescription>
            {isError && (
              <p className="text-sm font-medium text-destructive">
                Неверный email или пароль.
              </p>
            )}
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                // Подключаем поле к react-hook-form
                {...register("email", { required: "Email обязателен" })}
              />
              {/* Отображаем ошибку валидации, если она есть */}
              {errors.email && (
                <p className="text-sm font-medium text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Пароль</Label>
              <Input
                id="password"
                type="password"
                // Подключаем поле к react-hook-form
                {...register("password", { required: "Пароль обязателен" })}
              />
              {/* Отображаем ошибку валидации, если она есть */}
              {errors.password && (
                <p className="text-sm font-medium text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Вход..." : "Войти"}
            </Button>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Нет аккаунта?{" "}
              <Link to="/register" className="underline">
                Зарегистрироваться
              </Link>
            </p>
          </CardFooter>
        </Card>
      </form>
      {/* Блок для отладки, чтобы видеть токен */}
      {accessToken && (
        <div className="text-green-600">Получен токен: {accessToken}</div>
      )}
    </div>
  );
};
