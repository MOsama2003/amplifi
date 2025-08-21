import { Box, Button, Flex, Image, Text, useColorMode } from "@chakra-ui/react";
import React, { useState } from "react";
import { colorKeys, getColor } from "../../constants/colors";
import { POST_TYPE } from "../../constants/enum";
import ReactPlayer from "react-player";
import { scrollToNextPost } from "../../utils/scrollUtils";
import { trimString } from "../../utils/stringUtils";
import VideoLoader from "./VideoLoader";
import VideoPlayButton from "./VideoPlayButton";

const PostPreview = ({
  postType,
  togglePlayPause,
  observerRef,
  playerRef,
  mediaURL,
  isPlaying,
  setIsLoading,
  videoEnded,
  containerRef,
  isLoading,
  imgRef,
  caption,
  postStyles,
}) => {
  const { colorMode } = useColorMode();
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <Flex
      w={{ base: "100vw", md: "400px", lg: "450px" }}
      h={{ base: "inherit", md: "calc(100vh - 170px)" }}
      pos={"relative"}
      align="center"
      bgColor={getColor(colorKeys.black, colorMode)}
      {...postStyles}
    >
      {postType?.name === POST_TYPE.VIDEO ? (
        <Flex
          position="relative"
          width="inherit"
          height="100%"
          onClick={togglePlayPause}
          cursor="pointer"
          ref={observerRef}
        >
          <ReactPlayer
            ref={playerRef}
            width="inherit"
            height="100%"
            url={mediaURL}
            playing={isPlaying}
            controls={false}
            onReady={() => setIsLoading(false)}
            onBuffer={() => setIsLoading(true)}
            muted={false}
            onEnded={() => {
              videoEnded();
              scrollToNextPost(containerRef.current);
            }}
            style={{ objectFit: "cover" }}
          />
          <VideoLoader isLoading={!!isLoading} />
          {!isPlaying && !isLoading && (
            <VideoPlayButton togglePlayPause={togglePlayPause} />
          )}
        </Flex>
      ) : (
        <Image
          src={mediaURL}
          ref={imgRef}
          w="inherit"
          h={"100%"}
          objectFit="contain"
        />
      )}
      <Box
        serSelect={"none"}
        bgColor={getColor(colorKeys.black, colorMode)}
        alignSelf={"center"}
      >
        <Text
          color={getColor(colorKeys.white, colorMode)}
          pos={"absolute"}
          bottom={{ base: 45, md: "15px" }}
          fontFamily="Manrope"
          left={"20px"}
          userSelect={"none"}
          zIndex={10}
          fontSize={{ base: "1rem", md: "1.25rem" }}
        >
          {trimString(caption, 50, !isExpanded)}
          {caption.length > 50 && (
            <Text
              as={Button}
              bg="none"
              color="gray.400"
              _hover={{ bg: "none" }}
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {!isExpanded ? "more" : "less"}
            </Text>
          )}
        </Text>
      </Box>
    </Flex>
  );
};

export default PostPreview;
