import axios from "axios";

const LOG_API = "http://20.207.122.201/evaluation-service/logs";

const ACCESS_TOKEN = "YOUR_ACCESS_TOKEN";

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
