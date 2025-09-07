import React, { FC } from 'react';
import { Menu, X } from 'lucide-react';

interface SidebarHeaderProps {
    open: boolean;
}

const SidebarHeader: FC<SidebarHeaderProps> = ({ open }) => {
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
                {!open && (
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto">
                        <span className="text-white font-bold text-sm">A</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SidebarHeader;