import {
  Avatar,
  Box,
  Button,
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  useColorMode,
} from "@chakra-ui/react";
import React, { useEffect } from "react";
import APP_ICONS from "../../../constants/icons";
import {
  removeItem,
} from "../../../services/webApiServices/storageService";
import { useNavigate } from "react-router-dom";
import { colorKeys, getColor } from "../../../constants/colors";
import { useBearStore, useBoundStore } from "../../../stores";
import PrimaryButton from "../../buttons/PrimaryButton";
import { useAuthModal } from "../../../context/AuthModalContext/AuthModalContext";
import { makeFullName } from "../../../utils/stringUtils";
import { useLogout } from "../../../services/apiServices/authService";
import { STORAGE_KEYS } from "../../../constants/queryKeys";

const ProfileMenu = () => {
  const { colorMode } = useColorMode();
  const navigate = useNavigate();
  const { isAuth, setIsAuth } = useBearStore((state) => ({
    isAuth: state.isAuth,
    setIsAuth: state.setIsAuth,
  }));
  const { user, setUser } = useBoundStore((state) => ({
    user: state.user,
    setUser: state.setUser,
  }));

  const { onOpen: onOpenAuthModal } = useAuthModal();
  const { mutateAsync: logOut, isPending } = useLogout();
  const handleLogout = () => {
    logOut()
      .then(() => {
        setIsAuth(false);
        setUser({});
        removeItem(STORAGE_KEYS.TOKEN)
        removeItem(STORAGE_KEYS.USER)
        navigate("/home")
      })
      .catch((err) => console.warn(err));
  };

  if (!isAuth) {
    return (
      <PrimaryButton
        size={{ base: "sm", md: "md" }}
        h="50%"
        onClick={onOpenAuthModal}
        fontWeight={"medium"}
      >
        Signin
      </PrimaryButton>
    );
  }

  return (
    <Menu>
      <MenuButton
        mb={{ base: 0, md: 2 }}
        ml={1}
        as={Button}
        variant={"unstyled"}
      >
        <Flex align="center" gap={"20px"}>
          <Box display={{ base: "none", md: "block" }} ml={2}>
            <Text
              color={getColor(colorKeys.darkGray, colorMode)}
              fontSize={"20px"}
              fontWeight="semiBold"
              textAlign={"left"}
              fontFamily={"Manrope"}
            >
              {makeFullName(user)}
            </Text>
          </Box>
          <Avatar
            bg={getColor(colorKeys.green, colorMode)}
            color={getColor(colorKeys.white, colorMode)}
            src={user?.imageUrl}
            name={makeFullName(user)}
            boxSize={{ base: "40px", md: "54px" }}
            cursor="pointer"
            className="top-nav-avatar"
          />
        </Flex>
      </MenuButton>
      <MenuList>
        {[
          {
            name: "Profile",
            action: () => navigate("/profile"),
          },
          {
            name: isPending ? "Logging Out...." : "Log Out",
            icon: APP_ICONS.LOGOUT,
            isDisabled: isPending,
            action: handleLogout,
          },
        ].map((item, index) => (
          <MenuItem
            fontSize={"14px"}
            icon={item.icon && <Icon as={item.icon} boxSize="4" />}
            key={index}
            onClick={item.action}
          >
            {item.name}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default ProfileMenu;
