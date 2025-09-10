"use client";
import React, { FC, useState } from "react";
import { ISidebarMenu } from "./Sidebar";
import Link from "next/link";
import { Search } from "lucide-react";
import { usePathname } from "next/navigation";

interface SidebarContentProps {
  menu: ISidebarMenu[];
  open: boolean;
}

const SidebarContent: FC<SidebarContentProps> = ({ menu, open }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const pathname = usePathname();

  const filteredMenu = menu.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-4">
      {/* Search Input */}
      <div className="relative mb-4">
        <Search 
          className={`absolute top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 transition-all duration-300 ${
            open ? 'left-4' : 'left-1/2 -translate-x-1/2'
          }`} 
        />
        {open && (
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
          />
        )}
        {!open && (
          <div className="w-full h-10 bg-slate-700 rounded-lg border border-slate-600 cursor-pointer hover:bg-slate-600 transition-colors" />
        )}
      </div>

      {/* Menu Items */}
      <nav className="space-y-2">
        {filteredMenu.map((menuItem, menuIdx) => {
          const isActive = pathname === menuItem.href;

          return (
            <Link key={menuIdx} href={menuItem.href}>
              <div
                className={`mt-2 flex p-4 gap-2 items-center text-white ${
                  isActive ? "bg-primary" : "bg-transparent"
                } rounded-lg cursor-pointer hover:bg-slate-700`}
              >
                <div id="icon">
                  <menuItem.icon />
                </div>
                {open && (
                  <div id="title" className="flex-1">
                    {menuItem.title}
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default SidebarContent;