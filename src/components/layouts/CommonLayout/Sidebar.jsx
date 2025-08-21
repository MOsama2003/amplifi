import React from "react";
import { Box, VStack, Flex } from "@chakra-ui/react";
import NavItem from "./NavItems";
import Footer from "./Footer";
import { useBearStore } from "../../../stores";
import APP_ICONS from "../../../constants/icons";

const Sidebar = ({ width }) => {
  const { isAuth } = useBearStore((state) => ({
    isAuth: state.isAuth,
  }));

  return (
    <Flex
      display={{ base: "none", lg: "flex" }}
      align="center"
      justifyContent="space-between"
      direction="column"
      as="nav"
      pos="fixed"
      left="0"
      zIndex="sticky"
      h="calc(100vh - 83px)"
      pb="10"
      overflowX="hidden"
      overflowY="auto"
      transition=".3s ease"
      transitionDelay=".2s"
      w={width}
      borderRight={"1px solid #DFDFDF"}
      bg="white"
    >
      <Box width="82%">
        <Flex direction="column" width="82%">
          <VStack
            spacing={1}
            mt={4}
            direction="column"
            as="nav"
            fontSize="sm"
            color="primaryText"
            aria-label="Main Navigation"
          >
            <NavItem icon={APP_ICONS.HOME} title={"Explore"} link={"/home"} />
            {isAuth && (
              <NavItem
                icon={APP_ICONS.PROFILE}
                title={"Profile"}
                link={"/profile"}
              />
            )}
          </VStack>
        </Flex>
      </Box>
      <Box>
        <Footer />
      </Box>
    </Flex>
  );
};

export default Sidebar;
