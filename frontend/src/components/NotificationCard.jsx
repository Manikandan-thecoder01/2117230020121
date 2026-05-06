import { Card, CardContent, Typography, Chip } from "@mui/material";

const getColor = (type) => {
  switch (type) {
    case "Placement":
      return "success";

    case "Result":
      return "primary";

    case "Event":
      return "warning";

    default:
      return "default";
  }
};

const NotificationCard = ({ notification, viewed }) => {
  return (
    <Card
      sx={{
        mb: 2,
        opacity: viewed ? 0.5 : 1,
      }}
    >
      <CardContent>
        <Typography variant="h6">{notification.Message}</Typography>

        <Chip
          label={notification.Type}
          color={getColor(notification.Type)}
          sx={{ mt: 1 }}
        />

        <Typography sx={{ mt: 1 }}>{notification.Timestamp}</Typography>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
