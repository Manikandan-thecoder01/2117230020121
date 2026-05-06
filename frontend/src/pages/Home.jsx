import {
  Container,
  Typography,
  Pagination,
  CircularProgress,
} from "@mui/material";

import { useEffect, useState, useContext } from "react";

import { fetchNotifications } from "../services/api";

import NotificationCard from "../components/NotificationCard";

import Filters from "../components/Filters";

import { NotificationContext } from "../context/NotificationContext";

import { Log } from "../utils/logger";

const Home = () => {
  const [notifications, setNotifications] = useState([]);

  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);

  const [type, setType] = useState("");

  const { viewedNotifications, markAsViewed } = useContext(NotificationContext);

  useEffect(() => {
    loadNotifications();
  }, [page, type]);

  const loadNotifications = async () => {
    try {
      Log("frontend", "info", "utils", "Fetching notifications");

      setLoading(true);

      const data = await fetchNotifications(page, 10, type);

      setNotifications(data);

      Log("frontend", "info", "utils", "Notifications fetched successfully");
    } catch (error) {
      Log("frontend", "error", "utils", "Failed to fetch notifications");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        All Notifications
      </Typography>

      <Filters type={type} setType={setType} />

      {notifications.map((notification) => {
        const viewed = viewedNotifications.includes(notification.ID);

        return (
          <div
            key={notification.ID}
            onClick={() => markAsViewed(notification.ID)}
          >
            <NotificationCard notification={notification} viewed={viewed} />
          </div>
        );
      })}

      <Pagination
        count={10}
        page={page}
        onChange={(e, value) => setPage(value)}
        sx={{ mt: 4 }}
      />
    </Container>
  );
};

export default Home;
