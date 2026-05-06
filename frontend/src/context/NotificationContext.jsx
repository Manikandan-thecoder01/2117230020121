import { createContext, useState } from "react";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [viewedNotifications, setViewedNotifications] = useState([]);
  const markAsViewed = (id) => {
    if (!viewedNotifications.includes(id)) {
      setViewedNotifications([...viewedNotifications, id]);
    }
  };

  return (
    <NotificationContext.Provider value={{ viewedNotifications, markAsViewed }}>
      {children}
    </NotificationContext.Provider>
  );
};
