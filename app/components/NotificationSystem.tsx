'use client';

import React, { useEffect, useRef } from 'react';

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: Date;
}

interface NotificationSystemProps {
  notifications: Notification[];
  onRemoveNotification: (id: string) => void;
}

const NotificationSystem: React.FC<NotificationSystemProps> = ({ 
  notifications, 
  onRemoveNotification 
}) => {
  const timeoutsRef = useRef<Record<string, NodeJS.Timeout>>({});

  useEffect(() => {
    notifications.forEach(notification => {
      if (!timeoutsRef.current[notification.id]) {
        // set default timeout
        const timeout = setTimeout(() => {
          onRemoveNotification(notification.id);
          delete timeoutsRef.current[notification.id];
        }, 5000);
        timeoutsRef.current[notification.id] = timeout;
      }
    });

    return () => {
      Object.values(timeoutsRef.current).forEach(clearTimeout);
    };
  }, [notifications, onRemoveNotification]);

  const handleMouseEnter = (id: string) => {
    if (timeoutsRef.current[id]) {
      clearTimeout(timeoutsRef.current[id]);
      delete timeoutsRef.current[id];
    }
  };

  const handleMouseLeave = (id: string) => {
    if (!timeoutsRef.current[id]) {
      const timeout = setTimeout(() => {
        onRemoveNotification(id);
        delete timeoutsRef.current[id];
      }, 3000); 
      timeoutsRef.current[id] = timeout;
    }
  };

  const getNotificationStyle = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'bg-green-500 border-green-600';
      case 'warning':
        return 'bg-yellow-500 border-yellow-600';
      case 'error':
        return 'bg-red-500 border-red-600';
      default:
        return 'bg-blue-500 border-blue-600';
    }
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'error':
        return '❌';
      default:
        return 'ℹ️';
    }
  };

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          onMouseEnter={() => handleMouseEnter(notification.id)}
          onMouseLeave={() => handleMouseLeave(notification.id)}
          className={`${getNotificationStyle(notification.type)} text-white p-4 rounded-lg shadow-lg border-l-4 animate-fade-in transition transform hover:scale-[1.02]`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-lg">{getNotificationIcon(notification.type)}</span>
              <p className="text-sm font-medium">{notification.message}</p>
            </div>
            <button
              onClick={() => onRemoveNotification(notification.id)}
              className="text-white hover:text-gray-200 ml-2"
            >
              ×
            </button>
          </div>
          <p className="text-xs mt-1 opacity-75">
            {notification.timestamp.toLocaleTimeString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default NotificationSystem;
