import axios from "axios";

const BASE_URL = "http://20.207.122.201/evaluation-service/notifications";

export const fetchNotifications = async (page = 1, limit = 10, type = "") => {
  let url = `${BASE_URL}?page=${page}&limit=${limit}`;

  if (type) {
    url += `&notification_type=${type}`;
  }

  const response = await axios.get(url);

  return response.data.notifications;
};
