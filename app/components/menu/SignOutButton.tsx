"use client";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import React from "react";

const SignOutButton = () => {
  const handleSignOut = () => {
    signOut({ callbackUrl: "/login" });
  };

  return (
    <button 
      onClick={handleSignOut}
      className="text-slate-400 hover:text-white transition-colors p-1"
    >
      <LogOut className="w-4 h-4" />
    </button>
  );
};

export default SignOutButton;