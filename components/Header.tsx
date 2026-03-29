import React, { useState } from 'react';
import { Notification } from './NotificationSystem';

interface HeaderProps {
  onNavigate: (page: 'home' | 'profile') => void;
  onLogout: () => void;
  onMenuClick: () => void;
  notifications: Notification[];
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, onLogout, onMenuClick, notifications, isDarkMode, onToggleTheme }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleProfileClick = () => {
      onNavigate('profile');
      setShowUserMenu(false);
  };

  const handleLogoutClick = () => {
      setShowUserMenu(false);
      onLogout();
  };

  return (
    <>
      {(showNotifications || showUserMenu) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
              setShowNotifications(false);
              setShowUserMenu(false);
          }}
        ></div>
      )}
      <header className="sticky top-0 z-50 bg-surface-light dark:bg-surface-dark border-b border-[#e9ebf2] dark:border-gray-800 px-6 lg:px-10 py-3 shadow-sm transition-colors duration-300">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
                onClick={onMenuClick}
                className="lg:hidden text-text-main dark:text-white hover:text-primary transition-colors p-1 -ml-1"
            >
                <span className="material-symbols-outlined text-[28px]">menu</span>
            </button>
            <div 
                className="flex items-center gap-3 text-primary dark:text-white cursor-pointer"
                onClick={() => onNavigate('home')}
            >
                <div className="size-8 text-primary dark:text-accent">
                <span className="material-symbols-outlined text-[32px]">school</span>
                </div>
                <h2 className="text-primary dark:text-white text-xl font-bold leading-tight tracking-tight">babel@um</h2>
            </div>
          </div>
          <div className="hidden md:flex flex-1 justify-end items-center gap-8">
            <div className="flex items-center gap-6">
              <div className="relative z-50">
                <button 
                    className={`flex items-center gap-2 transition-colors relative ${showNotifications ? 'text-primary dark:text-white' : 'text-text-sub dark:text-gray-400 hover:text-primary dark:hover:text-white'}`}
                    onClick={() => {
                        setShowNotifications(!showNotifications);
                        setShowUserMenu(false);
                    }}
                >
                  <span className="material-symbols-outlined">notifications</span>
                  {notifications.length > 0 && (
                      <span className="absolute top-0 right-0 flex h-2.5 w-2.5 translate-x-1/4 -translate-y-1/4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 ring-2 ring-white dark:ring-surface-dark"></span>
                      </span>
                  )}
                </button>
                
                {showNotifications && (
                    <div className="absolute right-0 top-full mt-4 w-80 bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="p-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5 flex justify-between items-center">
                            <h3 className="font-bold text-sm text-text-main dark:text-white">Notifications</h3>
                            <span className="text-[10px] text-text-sub uppercase tracking-wider font-semibold">History</span>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                            {notifications.length > 0 ? (
                                notifications.map(n => (
                                    <div key={n.id} className="p-3 border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex gap-3">
                                        <div className={`mt-0.5 shrink-0 size-2 rounded-full ${n.type === 'success' ? 'bg-green-500' : 'bg-primary'}`}></div>
                                        <div>
                                            <p className="text-xs text-text-sub dark:text-gray-300 leading-relaxed font-medium">{n.message}</p>
                                            <span className="text-[10px] text-gray-400 mt-1 block">Just now</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-text-sub flex flex-col items-center gap-2">
                                    <span className="material-symbols-outlined text-gray-300 dark:text-gray-700 text-3xl">notifications_off</span>
                                    <p className="text-xs">No recent notifications</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
              </div>

              <div className="relative z-50">
                  <div 
                    onClick={() => {
                        setShowUserMenu(!showUserMenu);
                        setShowNotifications(false);
                    }}
                    className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl cursor-pointer hover:bg-primary/20 transition-colors select-none"
                  >
                    IA
                  </div>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="p-3 border-b border-gray-100 dark:border-gray-800">
                            <p className="text-sm font-bold text-text-main dark:text-white">IrtizaAziz</p>
                            <p className="text-xs text-text-sub truncate">irtiza.aziz@babel.um.edu</p>
                        </div>
                        <button 
                            onClick={handleProfileClick}
                            className="w-full text-left px-4 py-2.5 text-sm text-text-main dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined text-[18px]">person</span>
                            My Profile
                        </button>
                        
                        {/* Dark Mode Toggle */}
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleTheme();
                            }}
                            className="w-full text-left px-4 py-2.5 text-sm text-text-main dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[18px]">{isDarkMode ? 'dark_mode' : 'light_mode'}</span>
                                <span>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</span>
                            </div>
                            <div className={`w-8 h-4 rounded-full relative transition-colors ${isDarkMode ? 'bg-primary' : 'bg-gray-300'}`}>
                                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-200 ${isDarkMode ? 'translate-x-[18px]' : 'translate-x-[2px]'}`}></div>
                            </div>
                        </button>

                        <button 
                            onClick={handleLogoutClick}
                            className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 border-t border-gray-100 dark:border-gray-800"
                        >
                            <span className="material-symbols-outlined text-[18px]">logout</span>
                            Log Out
                        </button>
                    </div>
                  )}
              </div>

              <button className="hidden lg:flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-md transition-all">
                <span className="truncate">Submit Project</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;