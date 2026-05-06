import axios from "axios";

const LOG_API = "http://20.207.122.201/evaluation-service/logs";

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYW5pa2FuZGFuLnAuMjAyMy5jc2VAcml0Y2hlbm5haS5lZHUuaW4iLCJleHAiOjE3NzgwNDU5MjYsImlhdCI6MTc3ODA0NTAyNiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjI1OWZkM2I2LTk1NTMtNDNhYi1hYjIwLTEyYTA4MWM4ZTA5YyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbmlrYW5kYW4gcCIsInN1YiI6ImFhMDc1Y2IyLWJkM2UtNGRjZS04ZDkxLTI4ZjZhYjQxMGNmMiJ9LCJlbWFpbCI6Im1hbmlrYW5kYW4ucC4yMDIzLmNzZUByaXRjaGVubmFpLmVkdS5pbiIsIm5hbWUiOiJtYW5pa2FuZGFuIHAiLCJyb2xsTm8iOiIyMTE3MjMwMDIwMTIxIiwiYWNjZXNzQ29kZSI6IkJUQ0RxVCIsImNsaWVudElEIjoiYWEwNzVjYjItYmQzZS00ZGNlLThkOTEtMjhmNmFiNDEwY2YyIiwiY2xpZW50U2VjcmV0IjoiUFhySGJwVHVWUWpEZXhQYSJ9.-CM0OXRBfqmoxUk2CAaI7WAzQVm51ZDS-0wAz2w0ymw";

export const Log = async (stack, level, packageName, message) => {
  try {
    const response = await axios.post(
      LOG_API,
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error(error);
  }
};
