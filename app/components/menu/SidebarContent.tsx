import React, { FC, useState } from 'react';
import { ISidebarMenu } from './Sidebar';
import Link from 'next/link';
import { Search } from 'lucide-react';

interface SidebarContentProps {
    menu: ISidebarMenu[];
    open: boolean;
}

const SidebarContent: FC<SidebarContentProps> = ({ menu, open }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeItem, setActiveItem] = useState('/');

    const filteredMenu = menu.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex-1 overflow-y-auto px-4 py-4">
            {/* Search Input */}
            {open && (
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                </div>
            )}

            {/* Menu Items */}
            <nav className="space-y-2">
                {filteredMenu.map((menuItem, menuIdx) => {
                    const isActive = activeItem === menuItem.href;
                    
                    return (
                        <Link
                            href={menuItem.href}
                            key={menuIdx}
                            onClick={() => setActiveItem(menuItem.href)}
                            className={`
                                flex items-center gap-3 p-3 rounded-lg transition-all duration-200
                                hover:bg-slate-700 group relative
                                ${isActive 
                                    ? 'bg-blue-600 text-white shadow-lg' 
                                    : 'text-slate-300 hover:text-white'
                                }
                                ${!open ? 'justify-center' : ''}
                            `}
                        >
                            <div className="relative">
                                <menuItem.icon className="w-5 h-5 flex-shrink-0" />
                                {menuItem.badge && (
                                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                        {menuItem.badge > 99 ? '99+' : menuItem.badge}
                                    </span>
                                )}
                            </div>
                            
                            {open && (
                                <span className="font-medium truncate">
                                    {menuItem.title}
                                </span>
                            )}

                            {/* Tooltip for collapsed state */}
                            {!open && (
                                <div className="absolute left-full ml-2 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap">
                                    {menuItem.title}
                                    {menuItem.badge && (
                                        <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-1">
                                            {menuItem.badge}
                                        </span>
                                    )}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
};

export default SidebarContent;