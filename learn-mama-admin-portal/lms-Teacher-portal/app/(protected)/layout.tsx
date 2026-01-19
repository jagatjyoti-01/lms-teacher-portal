"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      router.replace("/login");
    } else {
      setCheckingAuth(false);
    }
  }, [router]);

  if (checkingAuth) return null; // prevent flicker

  return (
    <div className="flex h-screen overflow-hidden">

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-white border-r">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 w-64 h-full bg-white shadow-lg">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Right side */}
      <div className="flex flex-col flex-1">

        {/* Header */}
        <header className="h-16 border-b bg-white">
          <Header onToggleSidebar={() => setMobileOpen(true)} />
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 overflow-x-hidden bg-gray-100">
          {children}
        </main>

      </div>
    </div>
  );
}
