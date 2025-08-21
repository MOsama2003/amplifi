import { Box, Flex, Text, useColorMode } from "@chakra-ui/react";
import React from "react";
import { colorKeys, getColor } from "../../../constants/colors";
import { Link } from "react-router-dom";

const Footer = () => {
  const { colorMode } = useColorMode();

  return (
    <Flex
      fontFamily={"Manrope"}
      fontSize="15px"
      direction="column"
      width="100%"
      align="center"
      gap="16px"
      color={getColor(colorKeys.lightGray, colorMode)}
    >
      <Box width="82%">
        <Text display={"inline"} as={Link} to="#">
          {" "}
          Help
        </Text>{" "}
        |{" "}
        <Text display={"inline"} to="#" as={Link}>
          Safety
        </Text>{" "}
        |
        <Text to="#" display={"inline"} as={Link}>
          {" "}
          Community Guidelines
        </Text>{" "}
        <Text to="#" display={"inline"} as={Link}>
          {" "}
          Terms
        </Text>{" "}
        |{" "}
        <Text to="#" display={"inline"} as={Link}>
          Privacy
        </Text>{" "}
        |{" "}
        <Text to="#" display={"inline"} as={Link}>
          Copyright
        </Text>
      </Box>
      <Box width="82%">
        <Text>
          © {new Date().getFullYear()}{" "}
          <Text display={"inline"} whiteSpace="nowrap" as={Link} to="/home">
            {" "}
            Amplifi - Elevation by Motivation
          </Text>
        </Text>
      </Box>
    </Flex>
  );
};

export default Footer;
