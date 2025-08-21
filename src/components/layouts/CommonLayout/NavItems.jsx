import { Flex, Icon, Text, useColorMode } from "@chakra-ui/react";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { getColor, colorKeys } from "../../../constants/colors";

const NavItem = ({ icon, link = "#", title }) => {
  const { colorMode } = useColorMode();
  const { pathname } = useLocation();
  const isActive = pathname === link;

  return (
    <Flex
      as={Link}
      align="center"
      p="12px 25px"
      gap="10px"
      w="full"
      cursor="pointer"
      role="group"
      fontSize={"16px"}
      transition=".15s ease"
      fontWeight="500"
      to={link}
      onClick={(e) => {
        if (isActive) {
          e.preventDefault();
          window.location.reload();
        }
      }}
    >
      {icon && (
        <Icon
          color={getColor(colorKeys.yellowishThemeColor, colorMode)}
          className="nav-icon"
          w="23px"
          h="30px"
          as={icon}
        />
      )}
      <Text
        fontFamily="Josefin Sans"
        color={getColor(colorKeys.gray, colorMode)}
        fontWeight={"semibold"}
        fontSize="1rem"
        ml={2}
      >
        {title}
      </Text>
    </Flex>
  );
};

export default React.memo(NavItem);
