import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C]">
      {/* Sidebar for desktop */}
      <Sidebar />
      
      {/* Main content - adjust margin for sidebar on desktop */}
      <div className="min-h-screen pb-6 md:pl-72">
        {children}
      </div>
    </div>
  );
}
