import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout({ user, onLogout }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-100">
      <Sidebar open={open} setOpen={setOpen} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header setOpen={setOpen} user={user} onLogout={onLogout} />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
        <Footer user={user} />
      </div>
    </div>
  );
}
