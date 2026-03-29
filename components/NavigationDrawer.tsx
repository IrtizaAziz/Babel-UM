import React from 'react';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: 'home' | 'profile' | 'details' | 'saved';
  onNavigate: (view: 'home' | 'profile' | 'saved') => void;
  onLogout: () => void;
  onComingSoon: (feature: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const NavigationDrawer: React.FC<NavigationDrawerProps> = ({ 
  isOpen, 
  onClose, 
  currentView, 
  onNavigate, 
  onLogout, 
  onComingSoon,
  isDarkMode,
  onToggleTheme
}) => {
  const navItems = [
    { id: 'home', label: 'Dashboard', icon: 'dashboard', action: () => onNavigate('home') },
    { id: 'profile', label: 'My Profile', icon: 'person', action: () => onNavigate('profile') },
    { id: 'saved', label: 'Saved Papers', icon: 'bookmark', action: () => onNavigate('saved') },
    { id: 'history', label: 'History', icon: 'history', action: () => onComingSoon('History') },
    { id: 'settings', label: 'Settings', icon: 'settings', action: () => onComingSoon('Settings') },
  ];

  const externalLinks = [
    { id: 'eprints', label: 'UM Research Repo', icon: 'inventory_2', url: 'https://eprints.um.edu.my/' },
    { id: 'libguides', label: 'UM A-Z Databases', icon: 'library_books', url: 'https://umlibguides.um.edu.my/az/databases?s=62576' },
    { id: 'exampapers', label: 'UM Exam Papers', icon: 'description', url: 'https://exampaper-um-edu-my.eu1.proxy.openathens.net/' }
  ];

  const DrawerContent = () => (
    <div className="flex flex-col h-full bg-surface-light dark:bg-surface-dark border-r border-[#e9ebf2] dark:border-gray-800 transition-colors duration-300">
      <div className="p-6 pb-2">
        <h3 className="text-xs font-bold text-text-sub uppercase tracking-wider mb-4 px-2">Menu</h3>
        <nav className="flex flex-col gap-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                item.action();
                if (window.innerWidth < 1024) onClose();
              }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${
                currentView === item.id || (item.id === 'home' && currentView === 'details')
                  ? 'bg-primary/10 text-primary dark:text-accent'
                  : 'text-text-main dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
              }`}
            >
              <span className={`material-symbols-outlined text-[20px] ${
                currentView === item.id || (item.id === 'home' && currentView === 'details') ? 'fill-1' : ''
              }`}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="px-6 py-4">
        <h3 className="text-xs font-bold text-text-sub uppercase tracking-wider mb-4 px-2">University Ecosystem</h3>
        <nav className="flex flex-col gap-1">
          {externalLinks.map(item => (
             <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-text-main dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors text-sm font-medium group"
              onClick={() => {
                 if (window.innerWidth < 1024) onClose();
              }}
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.label}
              </div>
              <span className="material-symbols-outlined text-[16px] text-text-sub opacity-0 group-hover:opacity-100 transition-opacity">open_in_new</span>
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-gray-100 dark:border-gray-800">
        <h3 className="text-xs font-bold text-text-sub uppercase tracking-wider mb-4 px-2">Support</h3>
        <nav className="flex flex-col gap-1">
          <button
            onClick={() => onComingSoon('Help Center')}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-main dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors text-sm font-medium"
          >
            <span className="material-symbols-outlined text-[20px]">help</span>
            Help Center
          </button>
          
          <button
            onClick={onToggleTheme}
            className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-text-main dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors text-sm font-medium"
          >
             <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px]">{isDarkMode ? 'dark_mode' : 'light_mode'}</span>
                {isDarkMode ? 'Dark Mode' : 'Light Mode'}
             </div>
             <div className={`w-8 h-4 rounded-full relative transition-colors ${isDarkMode ? 'bg-primary' : 'bg-gray-300'}`}>
                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-200 ${isDarkMode ? 'translate-x-[18px]' : 'translate-x-[2px]'}`}></div>
             </div>
          </button>

          <button
            onClick={() => {
              onLogout();
              if (window.innerWidth < 1024) onClose();
            }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors text-sm font-medium mt-1"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            Log Out
          </button>
        </nav>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Drawer */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto custom-scrollbar">
        <DrawerContent />
      </aside>

      {/* Mobile/Tablet Overlay Drawer */}
      <div className={`fixed inset-0 z-[100] lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        ></div>
        <div className={`absolute top-0 left-0 bottom-0 w-72 bg-surface-light dark:bg-surface-dark shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="h-full overflow-y-auto custom-scrollbar">
             <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3 text-primary dark:text-white">
                    <span className="material-symbols-outlined text-[28px]">school</span>
                    <span className="text-lg font-bold">babel@um</span>
                </div>
                <button onClick={onClose} className="text-text-sub hover:text-primary">
                    <span className="material-symbols-outlined">close</span>
                </button>
             </div>
             <DrawerContent />
          </div>
        </div>
      </div>
    </>
  );
};

export default NavigationDrawer;