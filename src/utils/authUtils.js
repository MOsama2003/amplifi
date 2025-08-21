import { removeItem } from "../services/webApiServices/storageService";
import { useBearStore, useBoundStore } from "../stores";

export const configureLogout = (...keys) => {
  const { setIsAuth } = useBearStore((state) => ({
    setIsAuth: state.setIsAuth,
  }));
  const { setUser } = useBoundStore((state) => ({
    setUser: state.setUser,
  }));
  setIsAuth(false);
  setUser({});
    keys.forEach(key => {
        removeItem(key);
      });
}