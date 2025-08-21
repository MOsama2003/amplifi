import React, { useCallback, useEffect, useState } from "react";
import { useBearStore, useBoundStore } from "../../stores";
import { useGetAllPosts } from "../../services/apiServices/postService";
import { FEED_TAB } from "../../constants/enum";
import { queryClient } from "../../services/Client";
import { API_CONSTANTS } from "../../constants/api";

const FeedContainer = ({ ref }) => {

  const [scroll, setScroll] = useState(false);
  const [selectedTab, setSelectedTab] = useState(FEED_TAB.EXPLORE);

  const handleScrollParent = () => {
    setScroll(true)
  }
  const { setPosts, posts, likedPosts } = useBoundStore((state) => ({
    posts: state.posts,
    setPosts: state.setPosts,
    likedPosts: state.likedPosts
  }));

  const { isAuth } = useBearStore((state) => ({
    isAuth: state.isAuth,
  }));


  const {
    data: postsData,
    status,
    fetchNextPage,
    isLoading,
    isFetchingNextPage,
    refetch,

  } = useGetAllPosts({ Size: 5 });

  const getItemSize = () => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      return window.innerHeight - 170;
    } else {
      return window.innerHeight;
    }
  };

  let itemSize = getItemSize();
  let itemCount = selectedTab === FEED_TAB.EXPLORE ? posts.length : likedPosts.length;


  // Function to fetch the next page of data
  const handleFetchNextPage = useCallback(() => {
    const lastPage = postsData?.pages?.at(postsData?.pages?.length - 1);
    const isLastPage = lastPage?.isLastPage;
    const lastRecordId = lastPage?.data?.at(lastPage?.data?.length - 1)?.id;
    const firstAvailableId = postsData?.pages[0]?.data[0]?.id ?? 0;

    // If it's the last page, reset to the first available ID (simulate infinite scroll)
    fetchNextPage({ pageParam: isLastPage ? firstAvailableId : lastRecordId });
  }, [fetchNextPage, postsData]);

  // Function to handle scroll events
  const handleScroll = useCallback(() => {

    if (ref.current) {
      const { scrollTop, clientHeight } = ref.current._outerRef;
      const lastItemOffset = itemSize * (itemCount - 1);
      const maxScrollTop = lastItemOffset - clientHeight;

      const bottom = scrollTop >= maxScrollTop;

      // Check if we are at the bottom of the scroll container
      if (bottom && !isFetchingNextPage) {
        handleFetchNextPage();
      }
    }
  }, [isFetchingNextPage, handleFetchNextPage, ref]);

  // Effect to update posts state when postsData changes
  useEffect(() => {
    if (postsData?.pages?.length > 0) {
      const flatPosts = postsData.pages.flatMap((page) => page.data);
      setPosts(flatPosts);
    }
  }, [postsData, setPosts]);

  const refresh = () => {
    setPosts([]);
    queryClient.removeQueries([API_CONSTANTS.POST.base])
  }

  return {
    posts,
    status,
    selectedTab,
    setSelectedTab,
    scroll, setScroll,
    isLoading,
    handleScrollParent,
    isAuth,
    handleScroll,
    handleFetchNextPage,
    refresh
  };
};

export default FeedContainer;
