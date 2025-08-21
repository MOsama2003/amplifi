import APP_CONFIG from "../config";

export const PAGE_SIZE = 10;

export const STALE_TIME = 60 * 1000;

export const CACHE_TIME = 1000 * 60 * 60 * 24;

export const BASE_URL = APP_CONFIG.BASE_URL

export const CONTENT_TYPE = {
    JSON: "application/json",
    FORM_DATA: "multipart/form-data",
};

export const RESPONSE_TYPE = {
    SUCCESS: "success",
    ERROR: "error",
}

export const API_CONSTANTS = {
    AUTH: {
        login: "/tokens",
        signUp: "/users/self-register",
        forgotPassword: '/users/forgot-password',
        logout: '/tokens/logout',
        verifyOTP: '/users/verify-otp',
        resetPassword: '/users/reset-password',
        confirmEmail: '/users/confirm-email'
    },
    POST: {
        base: "/post",
        likePost: (id) => `/post/${id}/reaction`,
        likedPosts: "/post/reacted",
        uploadImage: "/post/upload-image-post",
        getVideoToken: "/post/upload-token"
    },
    PERSONAL: {
        updateProfile: '/personal/profile',
        updatePassword: '/personal/change-password',
        getProfile: '/personal/profile',
        updateProfilePicture: '/personal/profile-picture',
    }
};