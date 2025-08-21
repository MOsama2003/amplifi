import React, { useCallback, useEffect } from "react";
import { useBearStore, useBoundStore } from "../../stores";
import { useGetAllLikedPosts } from "../../services/apiServices/postService";

const likedPostsContainer = ({ ref }) => {
  const { setLikedPosts, likedPosts } = useBoundStore((state) => ({
    likedPosts: state.likedPosts,
    setLikedPosts: state.setLikedPosts,
  }));

  const { isAuth } = useBearStore((state) => ({ isAuth: state.isAuth }));

  const {
    data: postsData,
    status,
    error,
    fetchNextPage,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
  } = useGetAllLikedPosts({ Size: 5 }, {
    enabled: Boolean(isAuth)
  });
  // this function will hit api for next data in infinite scroll
  const handleFetchNextPage = useCallback(() => {
    const lastPage = postsData?.pages?.at(postsData?.pages?.length - 1);
    const isLastPage = lastPage?.metadata?.isLastRecord;
    const lastRecordId = lastPage?.data?.at(lastPage?.length - 1)?.id;
    // this is a function given by React Query to hit api in infinite scroll
    fetchNextPage({ pageParam: isLastPage ? 0 : lastRecordId });
  }, [fetchNextPage, postsData?.pages?.length]);

  const handleScroll = useCallback(() => {
    if (ref.current) {
      const bottom =
        ref.current.scrollHeight - ref.current.scrollTop ===
        ref.current.clientHeight;
      // bottom will inform us regarding the bottom, if it gets true means it's at bottom
      if (bottom && !isFetchingNextPage) {
        handleFetchNextPage();
      }
    }
  }, [isFetchingNextPage, handleFetchNextPage, ref]);

  useEffect(() => {
    if (postsData?.pages?.length > 0) {
      //here when'll we have more than 0 arrays of pages it'll flat them
      const flatPosts = postsData?.pages.flatMap((page) => page?.data);
      setLikedPosts([...flatPosts]);
    }
  }, [postsData?.pages?.length]);

  return {
    likedPosts,
    status,
    isLoading,
    handleScroll,
  };
};

export default likedPostsContainer;
