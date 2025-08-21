import { Button, Flex, Text } from "@chakra-ui/react";
import React from "react";

const IconTextButton = ({ onClick, icon, text, ...rest }) => {
  return (
    <Flex direction="column" align={"center"}>
      <Flex
        bg="gray.200"
        as={Button}
        variant={'unstyled'}
        rounded="full"
        p="4px"
        h="42px"
        userSelect={"none"}
        w="42px"
        display="flex"
        cursor="pointer"
        alignItems="center"
        justifyContent="center"
        onClick={onClick}
        {...rest}
      >
        {icon}
      </Flex>
      {text && <Text whiteSpace="nowrap">{text}</Text>}
    </Flex>
  );
};

export default IconTextButton;
