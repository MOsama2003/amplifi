import { STORAGE_KEYS } from "../constants/queryKeys";

const initialUserSlice = {
    user: JSON.parse(localStorage.getItem(STORAGE_KEYS.USER)) || {}
};

export const CreateUserSlice = (set) => ({
    ...initialUserSlice,
    setUser: (payload) => {
        set((state) => ({
            ...state,
            user: payload,
        }));
    },
    setToken: (payload) => {
        set((state) => ({
            ...state,
            user: {
                ...state?.user,
                token: payload
            },
        }));
    },
});
