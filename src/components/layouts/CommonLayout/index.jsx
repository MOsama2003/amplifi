import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import ScrollToTopOnRouteChange from "../../../hooks/ScrollToTop";
import { Box, Flex } from "@chakra-ui/react";
import { SideBarOpened } from "../../../utils/themeUtils";

const CommonLayout = () => {
  const sidebar = SideBarOpened("liked-posts");
  return (
    <Box bg={"gray.50"}>
      <Header />
      <ScrollToTopOnRouteChange />
      <Flex justify={"flex-end"}>
        {sidebar && <Sidebar width={"351px"} />}
        <Outlet />
      </Flex>
    </Box>
  );
};

export default CommonLayout;
