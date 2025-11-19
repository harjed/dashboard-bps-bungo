
import React from 'react';
import { DashboardIcon, AdminIcon } from './icons';

interface HeaderProps {
  currentView: 'dashboard' | 'admin';
  setView: (view: 'dashboard' | 'admin') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const buttonBase = "flex items-center justify-center px-3 py-2 rounded-md transition-colors duration-200 focus:outline-none";
  const activeClass = "bg-white text-bps-orange font-medium shadow-sm";
  const inactiveClass = "text-white hover:bg-orange-600 hover:text-white";

  return (
    <header className="w-full bg-bps-orange text-white p-4 shadow-md mb-4">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center">
        <div className="flex items-center space-x-3 mb-4 sm:mb-0">
             <div>
                <h1 className="text-lg font-bold leading-none">BPS KABUPATEN BUNGO</h1>
                <p className="text-xs opacity-90">Dasbor Data Strategis & Informasi Publik</p>
             </div>
        </div>
        
        <nav className="flex space-x-2 bg-bps-orange/80 p-1 rounded-lg">
            <button
              onClick={() => setView('dashboard')}
              className={`${buttonBase} ${currentView === 'dashboard' ? activeClass : inactiveClass}`}
              title="Dasbor"
            >
                <DashboardIcon className="h-6 w-6" />
            </button>
            <button
              onClick={() => setView('admin')}
              className={`${buttonBase} ${currentView === 'admin' ? activeClass : inactiveClass}`}
              title="Admin"
            >
                <AdminIcon className="h-6 w-6" />
            </button>
        </nav>
      </div>
    </header>
  );
};
