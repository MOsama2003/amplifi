import { useMutation, useQuery } from "@tanstack/react-query";
import { API_CONSTANTS, CONTENT_TYPE } from "../../constants/api";
import { Get, Patch, Put } from "../../api";
import { STORAGE_KEYS } from "../../constants/queryKeys";
import { queryClient } from "../Client";

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: async (body) => {
      const data = await Put({
        path: API_CONSTANTS.PERSONAL.updateProfile,
        body,
        toastError: true,
        toastMessage: true,
      });
      return data;
    },
  });
};

export const useUpdatePassword = (options) => {
  return useMutation({
    mutationFn: async (body) => {
      const data = await Put({
        path: API_CONSTANTS.PERSONAL.updatePassword,
        body,
        toastError: true,
        toastMessage: true,
      });
      return data;
    },
    ...options,
    onSuccess: function () {
      options?.onSuccess?.apply(null, arguments);
      queryClient.invalidateQueries({
        queryKey: [STORAGE_KEYS.USER],
      });
    },
  });
};

export const useUpdateProfilePicture = () => {
  return useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();
      formData.append("Picture", file);
      const data = await Patch({
        path: API_CONSTANTS.PERSONAL.updateProfilePicture,
        body:formData,
        toastError: true,
        toastMessage: true,
        contentType: CONTENT_TYPE.FORM_DATA
      });
      return data;
    },
  });
};

export const useGetProfile = () => {
  return useQuery({
    queryKey: [STORAGE_KEYS.USER],
    queryFn: () => {
      return Get({
        path: API_CONSTANTS.PERSONAL.getProfile,
      });
    },
  });
};
