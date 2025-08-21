import { Button, ButtonGroup, Flex, useColorMode } from "@chakra-ui/react";
import { useRef } from "react";
import LikedPost from "./LikedPost";
import Post from "./Post";
import feedContainer from "./feedContainer";
import { colorKeys, getColor } from "../../constants/colors";
import likedPostsContainer from "./likedPostscontainer";
import { FEED_TAB } from "../../constants/enum";
import { FixedSizeList as List } from "react-window";
import AutoSizer from "react-virtualized-auto-sizer";
import FeedLoader from "../../components/misc/FeedLoader";

const Feed = () => {
  const { colorMode } = useColorMode();
  const postRef = useRef();

  const {
    posts,
    selectedTab,
    setSelectedTab,
    handleScroll,
    isLoading,
    handleScrollParent,
    isAuth,
  } = feedContainer({
    ref: postRef,
  });

  const {
    likedPosts,
    isLoading: likedIsLoading,
    handleScroll: likedHandleScroll,
  } = likedPostsContainer({
    ref: postRef,
  });

  if (isLoading || likedIsLoading) {
    return <FeedLoader />;
  }

  const Row = ({ index, style }) => {
    const item =
      selectedTab === FEED_TAB.EXPLORE ? posts[index] : likedPosts[index];
    return (
      <Post
        key={index}
        style={style}
        likedPosts={selectedTab === FEED_TAB.LIKED_POST}
        postType={item.postType}
        id={item.id}
        caption={item.title}
        mediaURL={item.mediaUrl}
        liked={item.ownReaction}
        videoEnded={() => handleScrollParent()}
        likeCount={item.reactionCount}
        user={item.user}
      />
    );
  };

  return (
    <Flex
      w={{
        base: "100%",
        md: "calc(100vw - 100px)",
        lg: "calc(100vw - 430px)",
      }}
    >
      <Flex
        direction="column"
        mt={{ base: "0px", md: "2%" }}
        mr={{ base: "0px", md: "5%" }}
        ml={{ base: "0px", lg: "-2.5%" }}
        gap={{ base: 3, md: 7 }}
        width={{
          base: "100%",
          lg: `calc(calc(100vw - 430px) - 350px)`,
        }}
        height={{ base: "100vh", md: "calc(100vh - 170px)" }}
        className="scrollY-none"
      >
        {Boolean(isAuth) && (
          <ButtonGroup
            zIndex={9}
            display={{ md: "none" }}
            top="80px"
            fontFamily="Josefin Sans"
            left={3}
            pos="fixed"
            spacing="-10px"
          >
            <Button
              fontSize="18px"
              bg="transparent"
              color={selectedTab === FEED_TAB.EXPLORE ? "white" : "gray.500"}
              _hover={{ bg: "none" }}
              _active={{ bg: "none" }}
              _focus={{ boxShadow: "none" }}
              onClick={() => setSelectedTab(FEED_TAB.EXPLORE)}
            >
              Explore
            </Button>
            <Button
              fontSize="18px"
              bg="none"
              color={selectedTab === FEED_TAB.LIKED_POST ? "white" : "gray.500"}
              _hover={{ bg: "none" }}
              _active={{ bg: "none" }}
              _focus={{ boxShadow: "none" }}
              onClick={() => setSelectedTab(FEED_TAB.LIKED_POST)}
            >
              Liked Posts
            </Button>
          </ButtonGroup>
        )}
        <AutoSizer>
          {({ height, width }) => (
            <List
              ref={postRef}
              height={height}
              itemCount={
                selectedTab === FEED_TAB.EXPLORE
                  ? posts.length
                  : likedPosts.length
              }
              itemSize={height}
              width={width}
              onScroll={() => {
                selectedTab === FEED_TAB.EXPLORE
                  ? handleScroll()
                  : likedHandleScroll();
              }}
              className="scrollY-none"
              style={{
                overflow: "scroll",
                WebkitOverflowScrolling: "touch",
                scrollSnapType: "y mandatory",
              }}
            >
              {Row}
            </List>
          )}
        </AutoSizer>
      </Flex>
      <Flex
        bg={getColor(colorKeys.white, colorMode)}
        h="calc(100vh - 85px)"
        display={{ base: "none", md: "flex" }}
        width={"310px"}
      >
        <LikedPost width={"310px"} />
      </Flex>
    </Flex>
  );
};

export default Feed;
