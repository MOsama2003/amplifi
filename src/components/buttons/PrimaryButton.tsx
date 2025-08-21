import React from "react";
import { Button, ButtonProps, useColorMode } from "@chakra-ui/react";
import { colorKeys, getColor } from "../../constants/colors";

type PrimaryButtonProps = ButtonProps;

const PrimaryButton = (props: PrimaryButtonProps) => {
  const { colorMode } = useColorMode();
  return (
    <Button
      bg={getColor(colorKeys.yellowishThemeColor, colorMode)}
      h={{ base: "40px", md: "50px" }}
      rounded="lg"
      fontWeight="bold"
      fontSize="md"
      color={getColor(colorKeys.white, colorMode)}
      lineHeight={"unset"}
      _hover={{
        bg: getColor(colorKeys.primaryButtonFillHover, colorMode),
      }}
      _active={{
        bg: getColor(colorKeys.primaryButtonFillHover, colorMode),
      }}
      {...props}
    />
  );
};

export default PrimaryButton;
