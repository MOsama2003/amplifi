import React from "react";
import { Flex, useColorMode, Box, useDisclosure, Text } from "@chakra-ui/react";
import { colorKeys, getColor } from "../../../constants/colors";
import { Link } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import APP_ICONS from "../../../constants/icons";
import AddPost from "../../../pages/home/AddPost";
import Logo from "../../../assets/Logo";
import { useBearStore } from "../../../stores";
import PrimaryButton from "../../buttons/PrimaryButton";
import { useAuthModal } from "../../../context/AuthModalContext/AuthModalContext";

const Header = () => {
  
  const { colorMode } = useColorMode();
  const disclosure = useDisclosure();
  const { onOpen: onOpenAuthModal } = useAuthModal();
  const { isAuth } = useBearStore((state) => ({
    isAuth: state.isAuth,
  }));
  
  return (
    <Flex
      as="header"
      align="center"
      justify="space-between"
      w="100%"
      px={{ base: 5, lg: 20 }}
      minH={{ base: "62px", md: "82px" }}
      h="14"
      pos="sticky"
      top="0"
      zIndex={99}
      bg={getColor(colorKeys.white, colorMode)}
      borderBottom={`1px solid ${getColor(colorKeys.ash, colorMode)}`}
    >
      <Box
        to="/home"
        as={Link}
        w={{ base: "100px", md: "185px" }}
        h={{ base: "30px", md: "60px" }}
      >
        <Logo />
      </Box>
      <Flex w="fit-content" h={"100%"} gap={{ base: 1, md: 5 }} align="center">
        <PrimaryButton
          w="fit-content"
          size={{ base: "sm", md: "md" }}
          h={{ base: "50%", md: "50%" }}
          display="flex"
          borderRadius="md"
          leftIcon={<APP_ICONS.ADD size="20px" />}
          onClick={isAuth ? disclosure.onOpen : onOpenAuthModal}
        >
          <Text
            fontWeight={"medium"}
            fontFamily="Josefin Sans"
            display={{ base: "none", md: "block" }}
          >
            Create New Post
          </Text>
          <Text
            fontWeight={"medium"}
            fontFamily="Josefin Sans"
            display={{ base: "block", md: "none" }}
          >
            Create
          </Text>
        </PrimaryButton>
        <ProfileMenu />
      </Flex>
      <AddPost disclosure={disclosure} />
    </Flex>
  );
};

export default Header;
