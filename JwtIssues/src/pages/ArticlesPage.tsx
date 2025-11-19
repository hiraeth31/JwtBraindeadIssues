// src/pages/ArticlesPage.tsx

import { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // или 'next/link' если у вас Next.js
import { ArticleService } from "@/api/articles";
import type { Article } from "@/models/Article";

// Импортируем компоненты из shadcn/ui
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react"; // иконка для счетчика просмотров

// --- Основной компонент страницы ---

export const ArticlesPage = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      // Искусственная задержка для демонстрации скелетона
      // await new Promise(resolve => setTimeout(resolve, 1500));
      try {
        const response = await ArticleService.getArticles();
        if (response.data.result) {
          setArticles(response.data.result);
        } else {
          setError("Не удалось получить статьи.");
          console.error("Ошибки с сервера:", response.data.errors);
        }
      } catch (err) {
        setError("Произошла ошибка при загрузке данных.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const renderContent = () => {
    if (isLoading) {
      // Показываем сетку из скелетонов во время загрузки
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="destructive">
          <AlertTitle>Ошибка</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      );
    }

    if (articles.length === 0) {
      return <p className="text-center text-gray-500">Статей пока нет.</p>;
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <ArticleCard key={article.Slug} article={article} />
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Статьи</h1>
      <p className="text-gray-500 mb-8">
        Здесь вы найдете последние публикации и материалы.
      </p>
      {renderContent()}
    </div>
  );
};

// --- Компонент для отображения одной карточки статьи ---

const ArticleCard = ({ article }: { article: Article }) => {
  // Логика для изображения: используем FeaturedImage или заглушку
  const imageUrl = article.FeaturedImage || "/src/pics/article_photo.png";

  return (
    <Card className="flex flex-col overflow-hidden transition-transform hover:scale-105">
      <img
        src={imageUrl}
        alt={article.title}
        className="h-48 w-full object-cover"
      />
      <CardHeader>
        <CardTitle className="leading-tight">{article.title}</CardTitle>
        <CardDescription>{article.Excerpt}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter className="flex justify-between items-center">
        <Button asChild>
          {/* Используйте Link из вашего роутера */}
          <Link to={`/articles/${article.Slug}`}>Читать далее</Link>
        </Button>
        <div className="flex items-center text-sm text-gray-500">
          <Eye className="w-4 h-4 mr-1" />
          {article.ViewsCount}
        </div>
      </CardFooter>
    </Card>
  );
};

// --- Компонент-скелетон для красивой загрузки ---

const SkeletonCard = () => {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[192px] w-full rounded-xl" />
      <div className="space-y-2 p-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  );
};

// import { api } from "@/api/api";
// import { useEffect } from "react";

// // src/pages/ArticlesPage.tsx
// export const ArticlesPage = () => {
//   useEffect(() => {
//     api.post("accounts/admin").then((res) => console.log(res.data));
//   }, []);

//   return (
//     <div>
//       <h1 className="text-3xl font-bold">Статьи</h1>
//       <p>Здесь будет список всех статей.</p>
//     </div>
//   );
// };
