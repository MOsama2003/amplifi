import axios from "axios";
import { STORAGE_KEYS } from "../constants/queryKeys";
import { getItem } from "../services/webApiServices/storageService";


axios.interceptors.request.use(function (config) {
  config.headers["ngrok-skip-browser-warning"] = "69420";

  // Do something before request is sent
  const token = getItem(STORAGE_KEYS.TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;

    const currentLoginRole = getItem(STORAGE_KEYS.CURRENT_ROLE);
    config.params.role_id = currentLoginRole;
  }
  return config;
});

export * from "./Delete";
export * from "./Get";
export * from "./Patch";
export * from "./Post";
export * from "./Put";

