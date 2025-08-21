import { API_CONSTANTS, BASE_URL, RESPONSE_TYPE } from "../constants/api";

export function useNetwork() {
    const [isOnline, setNetwork] = useState(window.navigator.onLine);

    const updateNetwork = () => {
        setNetwork(window.navigator.onLine);
    };

    useEffect(() => {
        window.addEventListener("offline", updateNetwork);
        window.addEventListener("online", updateNetwork);
        return () => {
            window.removeEventListener("offline", updateNetwork);
            window.removeEventListener("online", updateNetwork);
        };
    });
    return isOnline;
}

export const isUnauthorized = (error) => {
    const allowedEndPoints = [
        `${BASE_URL}${API_CONSTANTS.AUTH.login}`,
    ]

    if (allowedEndPoints.includes(error?.config?.url)) return false
    return error.response?.status === 401
}

export const makeUrl = (url) => {
    if (!url) return ""
    url = url.replace("+", "%2B")
    return url
}

export const shortenErrorMessage = (message) => {
    if (message.length > 130) {
        return "Unknown Error!"
    }
    return message
}

export const getMessage = ({ data, type }) => {
    if (type === RESPONSE_TYPE.ERROR) {
        let validationErrors = data?.response?.data?.metadata?.validationErrors;
        if (validationErrors) {
            const firstValidationError = validationErrors?.at(0)
            const message = Object.values(firstValidationError)[0] || "Unknown Error!";
            return shortenErrorMessage(message)
        }
        let message = data?.response?.data?.metadata?.message || "Unknown Error!";
        return shortenErrorMessage(message)
    }
    if (type === RESPONSE_TYPE.SUCCESS) {
        let message = data?.data?.message?.message;
        if(!message){
            message = data?.data?.metadata?.message || "Success!"
        }
        return message
    }
    return "Unknown Error!"
}