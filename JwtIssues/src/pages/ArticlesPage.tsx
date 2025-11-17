import { api } from "@/api/api";
import { useEffect } from "react";

// src/pages/ArticlesPage.tsx
export const ArticlesPage = () => {
  useEffect(() => {
    api.post("accounts/admin").then((res) => console.log(res.data));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold">Статьи</h1>
      <p>Здесь будет список всех статей.</p>
    </div>
  );
};
