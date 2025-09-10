// Sidebar.tsx
import {
  Gamepad2,
  Home,
  LucideIcon,
  Settings,
  HelpCircle,
  SidebarCloseIcon,
  SidebarOpenIcon,
  Users,
  UserStar,
} from "lucide-react";
import React, { FC } from "react";
import SidebarHeader from "./SidebarHeader";
import SidebarContent from "./SidebarContent";
import SidebarFooter from "./SidebarFooter";

export interface ISidebarMenu {
  title: string;
  icon: LucideIcon;
  href: string;
  badge?: number;
}

const menus: ISidebarMenu[] = [
  {
    title: "Home",
    icon: Home,
    href: "/",
  },
  {
    title: "Games",
    icon: Gamepad2,
    href: "/games",
  },
  {
    title: "Team Manager",
    icon: Users,
    href: "/team-manager",
  },
  {
    title: "Friends",
    icon: UserStar,
    href: "/friends",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/settings",
  },
  {
    title: "Help",
    icon: HelpCircle,
    href: "/help",
  },
];

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const Sidebar: FC<SidebarProps> = ({ open, setOpen }) => {
  return (
    <div
      className={`
                h-screen bg-slate-800 shadow-xl transition-all duration-300 ease-in-out
                flex flex-col border-r border-slate-700 relative
                ${open ? "w-64" : "w-22"}
            `}
    >
      <SidebarHeader open={open} setOpen={setOpen}/>
      <SidebarContent menu={menus} open={open} />
      <SidebarFooter open={open} />
    </div>
  );
};

export default Sidebar;
