import { Flex, IconButton } from "@chakra-ui/react";
import React from "react";
import { FaPlay } from "react-icons/fa";

const VideoPlayButton = ({ togglePlayPause }) => {
  return (
    <Flex
      position="absolute"
      top="50%"
      left="50%"
      transform="translate(-50%, -50%)"
      justifyContent="center"
      alignItems="center"
      zIndex={1}
      onClick={(e) => e.stopPropagation()}
    >
      <IconButton
        aria-label="Play video"
        icon={<FaPlay />}
        size="lg"
        colorScheme="whiteAlpha"
        borderRadius="full"
        onClick={(e) => {
          e.stopPropagation();
          togglePlayPause();
        }}
      />
    </Flex>
  );
};

export default VideoPlayButton;
