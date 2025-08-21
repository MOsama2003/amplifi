import { Avatar, Flex } from "@chakra-ui/react";
import IconTextButton from "../../components/buttons/IconTextButton";
import LikeButton from "../../components/misc/LikeButton";
import PostPreview from "../../components/misc/PostPreview";
import { colorKeys, getColor } from "../../constants/colors";
import APP_ICONS from "../../constants/icons";
import { webShare } from "../../services/webApiServices/webShareService";
import usePostContainer from "./postContainer";
import ShareModal from "./ShareModal";
import { makeFullName } from "../../utils/stringUtils";

const Post = ({
  mediaURL,
  liked,
  likeCount,
  id,
  videoEnded,
  likedPosts = false,
  ProfilePicture,
  postType,
  caption,
  style,
  postStyles,
  user,
}) => {
  const {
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
    setLike,
  } = usePostContainer({
    liked,
    mediaURL,
    likeCount,
    id,
    likedPosts,
    postType,
    caption,
  });

  return (
    <Flex
      ref={containerRef}
      pos={{ base: "relative", md: "static" }}
      h="calc(100vh - 70px)"
      w={{ base: "100vw", md: "100%", lg: "initial" }}
      gap={12}
      justify="center"
      scrollSnapAlign="start"
      id={id}
      className="gradient"
      style={style}
    >
      <PostPreview
        postType={postType}
        togglePlayPause={togglePlayPause}
        observerRef={observerRef}
        playerRef={playerRef}
        mediaURL={mediaURL}
        isPlaying={isPlaying}
        setIsLoading={setIsLoading}
        videoEnded={videoEnded}
        containerRef={containerRef}
        isLoading={isLoading}
        imgRef={imgRef}
        caption={caption}
        postStyles={postStyles}
      />
      <Flex
        color={{
          base: getColor(colorKeys.white, colorMode),
          md: getColor(colorKeys.black, colorMode),
        }}
        position={{ base: "absolute", md: "static" }}
        right="5%"
        bottom={16}
        fontSize="14px"
        alignSelf="flex-end"
        gap={7}
        direction={"column"}
      >
        {user ? (
          <Avatar
            alignSelf={"center"}
            bg={getColor(colorKeys.green, colorMode)}
            color={getColor(colorKeys.white, colorMode)}
            src={user?.imageUrl}
            userSelect={"none"}
            boxSize={"50px"}
            cursor="pointer"
            className="top-nav-avatar"
            name={makeFullName(user)}
          />
        ) : null}

        <LikeButton
          isLoading={likePending || dislikePending}
          reactCount={reactCount}
          liked={liked}
          likeOrDislikePost={likeOrDislikePost}
          id={id}
          like={like}
          setLike={setLike}
        />

        <IconTextButton
          text={"Share"}
          color={getColor(colorKeys.black, colorMode)}
          onClick={() =>
            webShare({
              title: "Share this post",
              text: "Check out this post",
              url: window.location.href,
              errorCallback: () => disclosure.onOpen(),
            })
          }
          icon={<APP_ICONS.SHARE size="27px" />}
        />
      </Flex>
      <ShareModal
        disclosure={disclosure}
        clipBoardValue={window.location.href}
      />
    </Flex>
  );
};

export default Post;
