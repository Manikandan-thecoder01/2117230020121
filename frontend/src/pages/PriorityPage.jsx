import { Container, Typography } from "@mui/material";

import { useEffect, useState } from "react";

import { fetchNotifications } from "../services/api";

import NotificationCard from "../components/NotificationCard";

import { getTopNotifications } from "../utils/priority";

const PriorityPage = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadPriority();
  }, []);

  const loadPriority = async () => {
    const data = await fetchNotifications();

    const top = getTopNotifications(data);

    setNotifications(top);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Priority Notifications
      </Typography>

      {notifications.map((notification) => (
        <NotificationCard
          key={notification.ID}
          notification={notification}
          viewed={false}
        />
      ))}
    </Container>
  );
};

export default PriorityPage;
