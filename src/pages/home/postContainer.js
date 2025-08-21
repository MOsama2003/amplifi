import { useColorMode, useDisclosure } from "@chakra-ui/react";
import { useState, useEffect, useRef, useCallback } from "react";
import { useAuthModal } from "../../context/AuthModalContext/AuthModalContext";
import { useBearStore, useBoundStore } from "../../stores";
import {
  useDislikePost,
  useLikePost,
} from "../../services/apiServices/postService";
import { scrollToNextPost } from "../../utils/scrollUtils";

const usePostContainer = ({
  liked, // Initial liked state of the post
  likeCount, // Initial count of likes
  id, // Post ID
  likedPosts: likedPostsActive, // Active liked posts
}) => {
  // Refs for managing timers and DOM elements
  const timerRef = useRef();
  const observerRef = useRef();
  const imgRef = useRef();
  const playerRef = useRef(null);
  const containerRef = useRef(null);

  // State hooks for managing component state
  const [like, setLike] = useState(liked); // State for like status
  const { colorMode } = useColorMode(); // State for current color mode
  const [reactCount, setReactCount] = useState(likeCount); // State for reaction count
  const [isPlaying, setIsPlaying] = useState(false); // State for play status
  const [isLoading, setIsLoading] = useState(true); // State for loading status

  // Hook for managing modal disclosure state
  const disclosure = useDisclosure()

  // Access and manage global state using zustand store
  const { posts, setPosts, likedPosts, setLikedPosts } = useBoundStore(
    (state) => ({
      posts: state.posts,
      likedPosts: state.likedPosts,
      setPosts: state.setPosts,
      setLikedPosts: state.setLikedPosts,
    })
  );

  // Effect hook for handling play/pause based on intersection observer
  useEffect(() => {
    const handlePlayPause = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Logic to play the media if the post is in view
          if (playerRef.current && playerRef.current.getInternalPlayer) {
            const player = playerRef.current.getInternalPlayer();
            if (player && player.play) {
              player.play();
            }
          }
        } else {
          if (playerRef.current && playerRef.current.getInternalPlayer) {
            const player = playerRef.current.getInternalPlayer();
            if (player && player.pause) {
              player.pause();
            }
          }
        }
      });
    };

    const observer = new IntersectionObserver(handlePlayPause, {
      threshold: 1,
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
      observer.disconnect();
    };
  }, []);


  const { mutateAsync: likePost, isPending: likePending } = useLikePost(id);
  const { mutateAsync: dislikePost, isPending: dislikePending } =
    useDislikePost(id);

  const likeOrDislikePost = () => {
    if (liked === null) {
      const updatedPosts = !likedPostsActive
        ? posts.map((post) => {
          if (post?.id === id) {
            return {
              ...post,
              ownReaction: { id: 0, name: "like" },
              reactionCount: reactCount + 1,
            };
          }
          return post;
        })
        : likedPosts.map((post) => {
          if (post?.id === id) {
            return {
              ...post,
              ownReaction: { id: 0, name: "like" },
              reactionCount: reactCount + 1,
            };
          }
          return post;
        });

      !likedPostsActive ? setPosts(updatedPosts) : setLikedPosts(updatedPosts);
      likePost({ reaction: 0 });
      setReactCount(reactCount + 1);
      setLike({ id: 0, name: "like" });
    } else {
      const updatedPosts = !likedPostsActive
        ? posts.map((post) => {
          if (post?.id === id) {
            return {
              ...post,
              ownReaction: null,
              reactionCount: reactCount - 1,
            };
          }
          return post;
        })
        : likedPosts.map((post) => {
          if (post?.id === id) {
            return {
              ...post,
              ownReaction: null,
              reactionCount: reactCount - 1,
            };
          }
          return post;
        });
      likedPostsActive ? setLikedPosts(updatedPosts) : setPosts(updatedPosts);
      dislikePost();
      setLike(null);
      setReactCount(reactCount - 1);
    }
  };


  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsPlaying(true);
          } else {
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const imgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            timerRef.current = setTimeout(
              () => scrollToNextPost(containerRef.current),
              5000
            );
            return () => timerRef.current && clearTimeout(timerRef.current);
          } else {
            timerRef.current && clearTimeout(timerRef.current);
            timerRef.current = null;
          }
        });
      },
      { threshold: 0.5 }
    );

    if (imgRef.current) {
      imgObserver.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        imgObserver.unobserve(imgRef.current);
      }
    };
  }, [imgRef]);

  return {
    colorMode,
    containerRef,
    reactCount,
    likeOrDislikePost,
    likePending,
    dislikePending,
    playerRef,
    disclosure,
    imgRef,
    observerRef,
    isPlaying,
    setIsLoading,
    isLoading,
    togglePlayPause,
    like,
    setLike
  };
};

export default usePostContainer;
