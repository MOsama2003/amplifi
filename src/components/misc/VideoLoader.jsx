import { Flex, Spinner, useColorMode } from "@chakra-ui/react";
import React from "react";
import { colorKeys, getColor } from "../../constants/colors";

const VideoLoader = ({ isLoading }) => {
  const { colorMode } = useColorMode();
  if (!isLoading) return null;
  return (
    <Flex
      position="absolute"
      top="50%"
      left="50%"
      transform="translate(-50%, -50%)"
      justifyContent="center"
      alignItems="center"
      zIndex={1}
    >
      <Spinner
        thickness="4px"
        speed="0.65s"
        emptyColor="gray.200"
        color={getColor(colorKeys.yellowishThemeColor, colorMode)}
        size="xl"
      />
    </Flex>
  );
};

export default VideoLoader;
