// src/App.tsx
import { Outlet } from "react-router-dom";
import { Header } from "./components/Header";

function App() {
  return (
    <div>
      <Header />
      <main className="container mx-auto p-4">
        <Outlet /> {/* Сюда будут подставляться наши страницы */}
      </main>
    </div>
  );
}

export default App;
