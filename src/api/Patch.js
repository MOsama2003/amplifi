import axios from "axios";
import { BASE_URL, CONTENT_TYPE, RESPONSE_TYPE } from "../constants/api";
import { getMessage, isUnauthorized } from "../utils/apiUtils";
import { TOAST_TYPES, makeToast } from "../utils/toastUtils"
import { clearAllData, getItem } from "../services/webApiServices/storageService";
import { STORAGE_KEYS } from "../constants/queryKeys";

async function Patch({
  path,
  body = {},
  toastError,
  toastMessage,
  contentType = CONTENT_TYPE.JSON,
  params = {},
  baseUrl = BASE_URL,
  customHeaders,
}) {
  try {
    let url = baseUrl + path;
    let headers = { "Content-Type": contentType };
    const token = getItem(STORAGE_KEYS.TOKEN);

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    headers = {
      ...headers,
      ...customHeaders,
    };
    const response = await axios.patch(url, body, { headers, params });

    if (toastMessage) {
      makeToast({
        type: TOAST_TYPES.SUCCESS,
        message: getMessage({ data: response, type: RESPONSE_TYPE.SUCCESS })
      });
    }
    return response.data;
  } catch (error) {
    if (toastError) {
      makeToast({
        type: TOAST_TYPES.ERROR,
        message: getMessage({ data: error, type: RESPONSE_TYPE.ERROR })
      });
    }
    // if (isUnauthorized(error)) {
    //   clearAllData();
    //   window.location.reload();
    //   return;
    // }
    console.warn("Error in Patch.js: ", error);
    throw new Error(error);
  }
}

export { Patch };
