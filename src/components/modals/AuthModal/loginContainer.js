import { useColorMode } from "@chakra-ui/react";
import { useBearStore, useBoundStore } from "../../../stores";
import { useLogin } from "../../../services/apiServices/authService";
import { useForm } from "react-hook-form";
import {
  getItem,
  setItem,
} from "../../../services/webApiServices/storageService";
import { STORAGE_KEYS } from "../../../constants/queryKeys";
import { useAuthModal } from "../../../context/AuthModalContext/AuthModalContext";

const useLoginContainer = () => {
    const { onClose: onCloseAuthModal } = useAuthModal();
    const { setIsAuth } = useBearStore((state) => ({
        setIsAuth: state.setIsAuth,
      }));
      const { setUser } = useBoundStore((state) => ({
        setUser: state.setUser,
      }));
    
      const { colorMode } = useColorMode();
    
      const { mutateAsync: login, isPending } = useLogin();
      const {
        handleSubmit,
        control,
        formState: { errors },
      } = useForm();
    
      const onSubmit = (values) => {
        const payload = {
          ...values,
          fcmToken: getItem(STORAGE_KEYS.PUSH_TOKEN),
          DeviceId: "1",
        };
        login(payload)
          .then((res) => {
            const token = res?.body?.token;
            setItem(STORAGE_KEYS.USER, JSON.stringify(res?.body));
            setItem(STORAGE_KEYS.TOKEN, token);
            setUser(res?.body);
            setIsAuth(true);
            onCloseAuthModal()
          })
          .catch((error) => console.warn(error));
      };
  return {
    onSubmit,
    control,
    handleSubmit,
    onCloseAuthModal,
    errors,
    isPending,
    colorMode,
  }
}

export default useLoginContainer