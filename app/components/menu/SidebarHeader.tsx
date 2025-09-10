import React, { FC } from "react";
import { Menu, SidebarCloseIcon, SidebarOpenIcon, X } from "lucide-react";

interface SidebarHeaderProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const SidebarHeader: FC<SidebarHeaderProps> = ({ open, setOpen }) => {
  return (
    <div className="p-4 border-b border-slate-700">
      <div className="flex items-center justify-between">
        {open && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <h1 className="text-white font-semibold text-lg">AppName</h1>
          </div>
        )}
        <div
          className="cursor-pointer text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <SidebarCloseIcon className="w-6 h-6" />
          ) : (
            <SidebarOpenIcon className="w-6 h-6" />
          )}
        </div>
      </div>
    </div>
  );
};

export default SidebarHeader;
