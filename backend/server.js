const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

const PORT = 5000;

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYW5pa2FuZGFuLnAuMjAyMy5jc2VAcml0Y2hlbm5haS5lZHUuaW4iLCJleHAiOjE3NzgwNDU5MjYsImlhdCI6MTc3ODA0NTAyNiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjI1OWZkM2I2LTk1NTMtNDNhYi1hYjIwLTEyYTA4MWM4ZTA5YyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbmlrYW5kYW4gcCIsInN1YiI6ImFhMDc1Y2IyLWJkM2UtNGRjZS04ZDkxLTI4ZjZhYjQxMGNmMiJ9LCJlbWFpbCI6Im1hbmlrYW5kYW4ucC4yMDIzLmNzZUByaXRjaGVubmFpLmVkdS5pbiIsIm5hbWUiOiJtYW5pa2FuZGFuIHAiLCJyb2xsTm8iOiIyMTE3MjMwMDIwMTIxIiwiYWNjZXNzQ29kZSI6IkJUQ0RxVCIsImNsaWVudElEIjoiYWEwNzVjYjItYmQzZS00ZGNlLThkOTEtMjhmNmFiNDEwY2YyIiwiY2xpZW50U2VjcmV0IjoiUFhySGJwVHVWUWpEZXhQYSJ9.-CM0OXRBfqmoxUk2CAaI7WAzQVm51ZDS-0wAz2w0ymw";

app.get("/notifications", async (req, res) => {
  try {
    const { page = 1, limit = 10, notification_type = "" } = req.query;

    let url = `http://20.207.122.201/evaluation-service/notifications?page=${page}&limit=${limit}`;

    if (notification_type) {
      url += `&notification_type=${notification_type}`;
    }

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      error: "Failed to fetch notifications",
    });
  }
});

app.post("/logs", async (req, res) => {
  try {
    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      req.body,
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      },
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      error: "Logging failed",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend is running on port ${PORT}`);
});
