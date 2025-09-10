"use client";
import { Sidebar } from "lucide-react";
import React, { useState } from "react";
import AppSidebar from "../components/menu/Sidebar";
import { useSidebar } from "../hooks/useSidebar";
import { Button } from "@/components/ui/button";
import Settings from "../components/GameSettings/Settings";

const Games = () => {
  const { isOpen, setIsOpen } = useSidebar();
  const [openSetings, setOpenSettings] = useState(false);

  return (
    <div className="w-screen h-screen flex">
      <AppSidebar open={isOpen} setOpen={setIsOpen} />
      <Settings open={openSetings} setOpen={setOpenSettings}/>
      <div className="flex-1 flex p-8">
        <Button onClick={() => setOpenSettings(true)}>New Game</Button>
      </div>
    </div>
  );
};

export default Games;
