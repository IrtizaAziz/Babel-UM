import React from 'react';

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'info';
}

interface NotificationSystemProps {
  notifications: Notification[];
  onDismiss: (id: number) => void;
}

const NotificationSystem: React.FC<NotificationSystemProps> = ({ notifications, onDismiss }) => {
  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[100] flex flex-col-reverse gap-3 pointer-events-none">
      {notifications.map(notification => (
        <div 
          key={notification.id} 
          className="pointer-events-auto bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 min-w-[320px] max-w-sm p-4 rounded-xl shadow-xl flex items-start gap-3 animate-in slide-in-from-left-10 fade-in duration-300"
          role="alert"
        >
          <div className={`mt-0.5 p-1 rounded-full ${notification.type === 'success' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-accent'}`}>
            <span className="material-symbols-outlined text-[20px]">
              {notification.type === 'success' ? 'check_circle' : 'notifications'}
            </span>
          </div>
          <div className="flex-1">
             <h4 className={`font-bold text-sm mb-0.5 ${notification.type === 'success' ? 'text-green-700 dark:text-green-400' : 'text-primary dark:text-white'}`}>
               {notification.type === 'success' ? 'Success' : 'Notification'}
             </h4>
             <p className="text-xs text-text-sub dark:text-gray-400 leading-relaxed">{notification.message}</p>
          </div>
          <button 
            onClick={() => onDismiss(notification.id)} 
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationSystem;