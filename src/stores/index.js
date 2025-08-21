import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CreateUserSlice } from "./UserSlice";
import { CreatePostSlice } from "./PostSlice";
import { CreateLikedPostSlice } from "./likedPostSlice";

export const useBoundStore = create((set) => ({
    ...CreateUserSlice(set),
    ...CreatePostSlice(set),
    ...CreateLikedPostSlice(set)
}));

export const useBearStore = create(
    persist(
        (set) => ({
            isAuth: 0,
            setIsAuth: (payload) => set({ isAuth: payload }),
            resetEmail: "",
            resetCode: "",
            setResetEmail: (payload) => set({ resetEmail: payload }),
            setResetCode: (payload) => set({ resetCode: payload }),

        }),
        {
            name: "authentication", // name of the item in the storage (must be unique)
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
        }
    )
);


export const useVideoStore = create((set) => ({
    currentPlayingVideoId: null,
    setCurrentPlayingVideoId: (videoId) => set({ currentPlayingVideoId: videoId }),
  }));
