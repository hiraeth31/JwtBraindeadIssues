// src/pages/ProfilePage.tsx
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/auth/useAuth";

// В будущем эти данные будут приходить с сервера
const mockUser = {
  name: "Иван Петров",
  email: "ivan.petrov@example.com",
  registrationDate: "15.05.2024",
};

export const ProfilePage = () => {
  const { user } = useAuth();
  return (
    <div className="flex justify-center pt-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Профиль пользователя</CardTitle>
          <CardDescription>Информация о вашем аккаунте.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">
              Имя:
            </span>
            <span className="font-semibold">
              UserId - {user?.id ?? "юзер не приехал"}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">
              Email:
            </span>
            <span className="font-semibold">
              Email - {user?.email ?? "юзер не приехал"}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">
              Дата регистрации:
            </span>
            <span className="font-semibold">{mockUser.registrationDate}</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="destructive" className="w-full">
            Выйти из аккаунта
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};
