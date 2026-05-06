import axios from "axios";

export const Log = async (stack, level, packageName, message) => {
  try {
    await axios.post("http://localhost:5000/logs", {
      stack,
      level,
      package: packageName,
      message,
    });
  } catch (error) {
    console.log(error);
  }
};
