import React from "react";
import { Box, Flex, Text, Spinner, useColorMode } from "@chakra-ui/react";
import Post from "./Post";
import { Link } from "react-router-dom";
import APP_ICONS from "../../constants/icons";
import likedPostsContainer from "./likedPostscontainer";
import { useRef } from "react";
import { colorKeys, getColor } from "../../constants/colors";

const LikedPosts = () => {
  const ref = useRef();
  const { colorMode } = useColorMode();
  const { likedPosts, isLoading, handleScroll } = likedPostsContainer({ ref });

  if (isLoading) {
    return (
      <Flex justify="center" align="center" h="100vh" w="100vw">
        <Spinner
          thickness="4px"
          speed="0.65s"
          emptyColor="gray.200"
          color={getColor(colorKeys.yellowishThemeColor, colorMode)}
          size="xl"
        />
      </Flex>
    );
  }

  if (likedPosts.length === 0) {
    return (
      <Flex justify="center" align="center" h="100vh" w="100vw">
        <Text fontFamily="Josefin Sans" fontWeight={"semibold"} fontSize="1rem">
          Your liked posts will appear here
        </Text>
      </Flex>
    );
  }

  return (
    <Box w={"100vw"} h={"100vh"} bg={"gray.50"}>
      <Flex w="90%" mx="auto" justify="center" mt="1.5%">
        <Flex h="2%" gap={2} align="center" as={Link} to="/home">
          <Box bg="gray.200" rounded={"3xl"} p={2}>
            <APP_ICONS.ARROW />
          </Box>
          <Text>Back</Text>
        </Flex>
        <Flex
          direction="column"
          ref={ref}
          mr="4%"
          gap={7}
          onScroll={handleScroll}
          width={"100%"}
          height="calc(100vh - 170px)"
          className="scrollY-none"
          overflowY="scroll"
          scrollSnapType="y mandatory"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {likedPosts?.map((item) => {
            return (
              <Post
                likedPosts
                postType={item.postType}
                key={item?.id}
                caption={item?.title}
                id={item?.id}
                mediaURL={item?.mediaUrl}
                liked={item?.ownReaction}
                likeCount={item?.reactionCount}
                postStyles={{ h: "250px" }}
                user={item.user}
              />
            );
          })}
        </Flex>
      </Flex>
    </Box>
  );
};

export default LikedPosts;
