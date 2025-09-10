"use client";
import { useSession } from 'next-auth/react';
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, ChevronUp } from 'lucide-react';
import SignOutButton from './SignOutButton';

interface SidebarFooterProps {
    open: boolean;
}

const SidebarFooter = ({ open }: SidebarFooterProps) => {
    const { data: session, status } = useSession();
    
    const userInitials = session?.user?.name
        ?.split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase() || 'U';

    if (status === "loading") {
        return (
            <div className="border-t border-slate-700 p-4">
                <div className="animate-pulse">
                    <div className="w-10 h-10 bg-slate-600 rounded-full"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="border-t border-slate-700 p-4">
            <div className={`flex items-center gap-3 ${!open ? 'justify-center' : ''}`}>
                <div className="relative">
                    <Avatar className="w-10 h-10">
                        <AvatarImage 
                            src={session?.user?.image || "https://github.com/shadcn.png"} 
                            alt="User avatar"
                        />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">
                            {userInitials}
                        </AvatarFallback>
                    </Avatar>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-slate-800 rounded-full"></div>
                </div>

                {open && (
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                            <div className="min-w-0 flex-1">
                                <p className="text-white font-medium truncate text-sm">
                                    {session?.user?.name || 'User'}
                                </p>
                                <p className="text-slate-400 truncate text-xs">
                                    {session?.user?.email || 'user@example.com'}
                                </p>
                            </div>
                            <SignOutButton />
                        </div>
                    </div>
                )}

                {!open && (
                    <div className="absolute left-full ml-2 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap">
                        <div className="font-medium">{session?.user?.name || 'User'}</div>
                        <div className="text-xs text-slate-400">{session?.user?.email || 'user@example.com'}</div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SidebarFooter;