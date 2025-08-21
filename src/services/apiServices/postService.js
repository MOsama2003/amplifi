import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { Delete, Get, Post } from "../../api";
import { API_CONSTANTS, CONTENT_TYPE } from "../../constants/api";
import { queryClient } from "../Client";

export const useCreatePost = () => {
  return useMutation({
    mutationFn: async ({ file, Title }) => {
      const body = new FormData()
      body.append("Picture", file);
      body.append("Title", Title)
      const data = await Post({
        path: API_CONSTANTS.POST.uploadImage,
        body,
        toastError: true,
        toastMessage: true,
        contentType: CONTENT_TYPE.FORM_DATA
      });
      return data;
    },
  },
  );
};

export const useGetVideoToken = () => {
  return useMutation({
    mutationFn: async (body) => {
      const data = await Post({
        path: API_CONSTANTS.POST.getVideoToken,
        body,
        toastError: true,
        toastMessage: false,
      });
      return data;
    },
  },
  );
}

export const useGetAllPosts = (params, disabled) => {
  return useInfiniteQuery({
    queryKey: [API_CONSTANTS.POST.base, params],
    queryFn: async ({ pageParam = null }) => {
      params = {
        ...params,
        StartingId: pageParam,
      };
      const response = await Get({
        path: API_CONSTANTS.POST.base,
        params,
      });

      return {
        ...response,
        isLastPage: response.metadata.isLastRecord,
        firstId: response.data.length > 0 ? response.data[0].id : null,
      };
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.isLastPage) {
        return 0;
      }
      return lastPage.metadata.latestId;
    },
    enabled: !disabled
  });
};


export const useGetAllLikedPosts = (params, options) => {
  return useInfiniteQuery({
    queryKey: [API_CONSTANTS.POST.likedPosts, params],
    queryFn: async ({ pageParam = 0 }) => {
      params = {
        ...params,
        StartingId: pageParam,
      };
      return Get({
        path: API_CONSTANTS.POST.likedPosts,
        params,
      });
    },
    getNextPageParam: (lastPage) => {
      return lastPage?.metadata?.latestId;
    },
    ...options
  });
};

export const useAllLikedPosts = (options) => {
  return useQuery({
    queryKey: [API_CONSTANTS.POST.likedPosts],
    queryFn: () => {
      return Get({
        path: API_CONSTANTS.POST.likedPosts,
      });
    },
    ...options
  });
};

export const useLikePost = (id) => {
  return useMutation({
    mutationFn: async (body) => {
      const data = await Post({
        path: API_CONSTANTS.POST.likePost(id),
        body,
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(API_CONSTANTS.POST.likedPosts)
    }
  });
};

export const useDislikePost = (id) => {
  return useMutation({
    mutationFn: async () => {
      const data = await Delete({
        path: API_CONSTANTS.POST.likePost(id),
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(API_CONSTANTS.POST.likedPosts)
    }
  });
};
