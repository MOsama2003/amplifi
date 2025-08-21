import {
    useMutation
} from "@tanstack/react-query";
import { Post } from "../../api";
import { API_CONSTANTS } from "../../constants/api"
import { queryClient } from "../Client";

export const useLogin = () => {
    return useMutation({
        mutationFn: async (body) => {
            const data = await Post({
                path: API_CONSTANTS.AUTH.login,
                body,
                toastError: true,
                toastMessage: true
            })
            return data
        },
        onSuccess:()=>{
            queryClient.invalidateQueries(API_CONSTANTS.POST.base)
        }
    })
}

export const useLogout = () => {
    return useMutation({
        mutationFn: async (body) => {
            const data = await Post({
                path: API_CONSTANTS.AUTH.logout,
                body,
                toastError: true,
                toastMessage: true
            })
            return data
        },
        onSuccess:()=>{
            queryClient.invalidateQueries(API_CONSTANTS.POST.base)
        }
    })
}

export const useRegister = () => {
    return useMutation({
        mutationFn: async (body) => {
            const data = await Post({
                path: API_CONSTANTS.AUTH.signUp,
                body,
                toastError: true,
                toastMessage: true
            })
            return data
        },
    })
}

export const useForgotPassword = () => {
    return useMutation({
        mutationFn: async (body) => {
            const data = await Post({
                path: API_CONSTANTS.AUTH.forgotPassword,
                body,
                toastError: true,
                toastMessage: true
            })
            return data
        },
    })
}

export const useOTP = () => {
    return useMutation({
        mutationFn: async (body) => {
            const data = await Post({
                path: API_CONSTANTS.AUTH.verifyOTP,
                body,
                toastError: true,
                toastMessage: true
            })
            return data
        },
    })
}

export const useResetPassword = () => {
    return useMutation({
        mutationFn: async (body) => {
            const data = await Post({
                path: API_CONSTANTS.AUTH.resetPassword,
                body,
                toastError: true,
                toastMessage: true
            })
            return data
        },
    })
}