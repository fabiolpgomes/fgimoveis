
import React from 'react';
import type { User } from '../types';
import { HomeIcon, UserCircleIcon, ClipboardListIcon, LoginIcon, LogoutIcon, PlusIcon } from './Icons';

interface HeaderProps {
  user: User | null;
  onNavigate: (view: 'list' | 'login' | 'dashboard') => void;
  onLogout: () => void;
  onAdvertise: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onNavigate, onLogout, onAdvertise }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center max-w-7xl">
        <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => onNavigate('list')}>
          <HomeIcon className="h-8 w-8 text-blue-600 transition-transform group-hover:scale-110" />
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">FG <span className="text-blue-600">Imóveis</span></h1>
        </div>
        <nav className="flex items-center space-x-4 md:space-x-6">
          <button 
             onClick={onAdvertise}
             className="hidden md:flex items-center space-x-1 text-gray-600 hover:text-blue-600 font-medium transition-colors"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Anunciar</span>
          </button>

          {user ? (
            <>
              <button
                onClick={() => onNavigate('dashboard')}
                className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors font-medium"
              >
                <ClipboardListIcon className="h-5 w-5" />
                <span className="hidden md:inline">Meus Anúncios</span>
              </button>
              <div className="flex items-center space-x-2 text-gray-700">
                <UserCircleIcon className="h-7 w-7 text-gray-400" />
                <span className="font-medium hidden md:inline text-sm">{user.name.split(' ')[0]}</span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 text-red-500 hover:text-red-600 transition-colors"
                title="Sair"
              >
                <LogoutIcon className="h-6 w-6" />
              </button>
            </>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              className="flex items-center space-x-2 bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 font-medium"
            >
              <LoginIcon className="h-5 w-5" />
              <span>Entrar</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
