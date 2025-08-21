import axios from "axios";
import { BASE_URL, CONTENT_TYPE, RESPONSE_TYPE } from "../constants/api";
import { getMessage, isUnauthorized } from "../utils/apiUtils";
import { TOAST_TYPES, makeToast } from "../utils/toastUtils"
import { clearAllData, getItem } from "../services/webApiServices/storageService";
import { STORAGE_KEYS } from "../constants/queryKeys";

async function Delete({
  path,
  toastError,
  toastMessage,
  contentType = CONTENT_TYPE.JSON,
  params = {},
  baseUrl = BASE_URL
}) {
  let url = baseUrl + path;
  try {
    const headers = { "Content-Type": contentType };
    const token = getItem(STORAGE_KEYS.TOKEN);

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await axios.delete(url, { headers, params });

    if (toastMessage) {
      makeToast({
        type: TOAST_TYPES.SUCCESS,
        message: getMessage({ data: response, type: RESPONSE_TYPE.SUCCESS })
      });
    }
    return response.data;
  } catch (error) {
    if (isUnauthorized(error)) {
      clearAllData();
      window.location.reload();
      return;
    }

    if (toastError) {
      makeToast({
        type: TOAST_TYPES.ERROR,
        message: getMessage({ data: error, type: RESPONSE_TYPE.ERROR })
      });
    }
    console.warn("Error in Delete.js: ", error);
    throw new Error(error);
  }
}

export { Delete };
