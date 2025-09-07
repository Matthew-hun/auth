"use client";
import AppSidebar from "./components/menu/Sidebar";
import { useState } from "react";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  return (
    <div className="w-screen h-screen">
      <AppSidebar open={sidebarOpen} setOpen={setSidebarOpen}/>
    </div>
  );
}
