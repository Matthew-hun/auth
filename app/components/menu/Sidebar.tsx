// Sidebar.tsx
import { Gamepad2, Home, LucideIcon, Settings, User, Search, Bell, HelpCircle } from 'lucide-react';
import React, { FC } from 'react';
import SidebarHeader from './SidebarHeader';
import SidebarContent from './SidebarContent';
import SidebarFooter from './SidebarFooter';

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
        title: "Profile",
        icon: User,
        href: "/profile",
    },
    {
        title: "Notifications",
        icon: Bell,
        href: "/notifications",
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
                flex flex-col border-r border-slate-700
                ${open ? "w-64" : "w-16"}
            `}
        >
            <SidebarHeader open={open} />
            <SidebarContent menu={menus} open={open} />
            <SidebarFooter open={open} />
        </div>
    );
};

export default Sidebar;