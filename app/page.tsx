"use client";
import AppSidebar from "./components/menu/Sidebar";
import { useState } from "react";
import { useSidebar } from "./hooks/useSidebar";

export default function Home() {
  const {isOpen, setIsOpen} = useSidebar();
  return (
    <div className="w-screen h-screen">
      <AppSidebar open={isOpen} setOpen={setIsOpen}/>
    </div>
  );
}
