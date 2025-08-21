import { Box, Icon, Progress, Text, useColorMode } from "@chakra-ui/react";
import React from "react";
import { colorKeys, getColor } from "../../constants/colors";
import APP_ICONS from "../../constants/icons";

const PostMediaUploadBox = ({ file, progress }) => {
  const { colorMode } = useColorMode();
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      height={{ base: "150px", md: "200px" }}
      width={"100%"}
      borderWidth="2px"
      borderStyle="dashed"
      borderColor={getColor(colorKeys.yellowishThemeColor, colorMode)}
      borderRadius="md"
      backgroundColor={getColor(colorKeys.lightOrange, colorMode)}
      cursor="pointer"
      _hover={{
        backgroundColor: getColor(colorKeys.DarkOrange, colorMode),
      }}
    >
      <Box w="full">
        {file ? (
          <Box>
            <Box
              color={getColor(colorKeys.darkGray, colorMode)}
              fontSize="sm"
              fontWeight="normal"
            >
              {file?.name.length > 30
                ? file?.name.slice(0, 30) + "..."
                : file?.name}{" "}
            </Box>
            {Number(progress) > 0 && <Text>{progress}%</Text>}
          </Box>
        ) : (
          <>
            <Icon as={APP_ICONS.LINK} boxSize={6} color="gray.500" />
            <Box
              ml={2}
              color={getColor(colorKeys.darkGray, colorMode)}
              fontSize="sm"
              fontWeight="normal"
            >
              Upload Image/Video
            </Box>
          </>
        )}
        {Number(progress) > 0 ? (
          <Box px="3px" pos={"absolute"} mt="-113px" w={"full"}>
            <Progress
              rounded={"md"}
              colorScheme="app"
              value={progress}
              opacity={"0.5"}
              h={{ base: "140px", md: "190px" }}
            />
          </Box>
        ) : null}
      </Box>
    </Box>
  );
};

export default PostMediaUploadBox;
