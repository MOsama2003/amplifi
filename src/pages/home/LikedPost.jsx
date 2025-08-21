import { Flex, Heading, Text, useColorMode } from "@chakra-ui/react";
import React from "react";
import PostCard from "./PostCard";
import { Link } from "react-router-dom";
import { colorKeys, getColor } from "../../constants/colors";
import { useBearStore } from "../../stores";
import { useAllLikedPosts } from "../../services/apiServices/postService";

const LikedPost = ({ width }) => {
  const { colorMode } = useColorMode();

  const { isAuth } = useBearStore((state) => ({
    isAuth: state.isAuth,
  }));
  
  const { data } = useAllLikedPosts( {
    enabled: Boolean(isAuth)
  });
  
  return (
    <Flex
      width={width}
      direction="column"
      display={{ base: "none", md: "flex" }}
      bg={getColor(colorKeys.white, colorMode)}
      h="calc(100vh - 100px)"
      pb="10"
      align={"center"}
      overflowX="hidden"
      overflowY="auto"
      gap={10}
    >
      <Flex
        w={"80%"}
        fontWeight={"semibold"}
        justify={"space-between"}
        mt={6}
        mb={-5}
      >
        <Heading fontFamily="Josefin Sans" fontSize={"xl"}>
          Liked Posts
        </Heading>
        {isAuth ? (
          <Text
            as={Link}
            cursor={data?.data.length===0 ? "not-allowed" : 'pointer'}
            fontFamily="Josefin Sans"
            color={getColor(colorKeys.yellowishThemeColor, colorMode)}
            to={data?.data.length===0 ? "#" : "/home/liked-posts"}
          >
            View All
          </Text>
        ) : null}
      </Flex>
      {!!isAuth && data?.data.length > 0 ? (
        data?.data?.map((item) => {
          return <PostCard key={item?.id} imagePath={item?.defaultThumbnail} />;
        })
      ) : isAuth ? (
        <Flex
          direction="column"
          align="center"
          justify="center"
          w="100%"
          h="100%"
          px={2}
        >
          <Heading
            textAlign='center'
            fontSize="2xl"
            color={getColor(colorKeys.grayHeading, colorMode)}
          >
            You have not liked any video Yet
          </Heading>
        </Flex>
      ) : 
      <Flex
      direction="column"
      align="center"
      justify="center"
      w="100%"
      h="100%"
      px={2}
    >
      <Heading
        fontSize="2xl"
        color={getColor(colorKeys.grayHeading, colorMode)}
      >
        You are not logged in
      </Heading>
      <Text
        fontSize="lg"
        color={getColor(colorKeys.lightGrayText, colorMode)}
        textAlign="center"
      >
        Please login to view your liked posts
      </Text>
    </Flex>
      }
    </Flex>
  );
};

export default LikedPost;
