import Header from "./components/layout/Header/Header";
import Sidebar from "./components/layout/Sidebar/Sidebar";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import ResourcePage from "./pages/ResourcePage";

export default function App() {
  return (
    <div className="flex flex-col w-full h-screen">
      <Header />
      <div className="flex flex-1 min-h-0">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-linear-to-b from-mist-deep/60 via-mist to-white dark:from-night dark:via-night dark:to-night">
          <div className="mx-auto max-w-6xl">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/:resource" element={<ResourcePage mode="list" />} />
              <Route path="/:resource/novo" element={<ResourcePage mode="new" />} />
              <Route path="/:resource/edit/:id" element={<ResourcePage mode="edit" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
