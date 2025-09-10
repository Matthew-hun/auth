// contexts/SidebarContext.tsx
"use client";
import { createContext, useContext, useState, ReactNode } from 'react';

type SidebarContextType = {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
  setIsOpen: (value: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType | null>(null);

// Export the context if needed elsewhere
export { SidebarContext };

export function SidebarProvider({ children, initialState = true }: { 
  children: ReactNode; 
  initialState?: boolean; 
}) {
  const [isOpen, setIsOpen] = useState(initialState);
  const toggle = () => setIsOpen(prev => !prev);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  
  return (
    <SidebarContext.Provider value={{ isOpen, toggle, open, close, setIsOpen }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}