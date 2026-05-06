import { useEffect } from "react";
import { Log } from "./utils/logger";

useEffect(() => {
  Log(
    "frontend",
    "info",
    "utils",
    "Application started"
  );
}, []);