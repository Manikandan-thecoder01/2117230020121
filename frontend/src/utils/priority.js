const getWeight = (type) => {
  switch (type) {
    case "Placement":
      return 3;

    case "Result":
      return 2;

    case "Event":
      return 1;

    default:
      return 0;
  }
};

export const getTopNotifications = (notifications, limit = 10) => {
  return notifications
    .map((notification) => {
      const weight = getWeight(notification.Type);

      const timeDifference =
        Date.now() - new Date(notification.Timestamp).getTime();

      const recencyScore = 100 - timeDifference / (1000 * 60);

      return {
        ...notification,
        priorityScore: weight * 100 + recencyScore,
      };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, limit);
};
