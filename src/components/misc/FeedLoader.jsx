import { Flex, Spinner, useColorMode } from "@chakra-ui/react";
import React from "react";
import { colorKeys, getColor } from "../../constants/colors";

const FeedLoader = () => {
  const { colorMode } = useColorMode();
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
};

export default FeedLoader;
