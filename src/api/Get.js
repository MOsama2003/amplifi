import axios from "axios";
import { BASE_URL, CONTENT_TYPE, RESPONSE_TYPE } from "../constants/api";
import { getMessage, isUnauthorized, makeUrl } from "../utils/apiUtils";
import { TOAST_TYPES, makeToast } from "../utils/toastUtils"
import { clearAllData } from "../services/webApiServices/storageService";

async function Get({
  path,
  toastMessage = false,
  toastError = false,
  contentType = CONTENT_TYPE.JSON,
  params = {},
  baseUrl = BASE_URL
}) {
  try {
    let url = baseUrl + makeUrl(path);
    const headers = { "Content-Type": contentType };
    const response = await axios.get(url, { headers, params });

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
    console.warn("Error in Get.js: ", error);
    throw new Error(error);
  }
}

export { Get };
