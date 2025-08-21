import {
  Box,
  Flex,
  Heading,
  Icon,
  IconButton,
  Text,
} from "@chakra-ui/react";
import React from "react";
import Logo from "../../../assets/Logo";
import { colorKeys, getColor } from "../../../constants/colors";
import PrimaryButton from "../../buttons/PrimaryButton";
import FormInput from "../../forms/FormInput";
import APP_ICONS from "../../../constants/icons";
import { AUTH_FORMS } from "../../../constants/enum";
import { EMAIL_REGEX } from "../../../constants/regex";
import useforgotPasswordContainer from "./forgotPasswordContainer";

const ForgotPasswordComponent = ({ authModalDisclosure, onFormChange }) => {
  
  const {
    colorMode,
    handleSubmit,
    control,
    errors,
    onSubmit,
    isPending
  } = useforgotPasswordContainer(onFormChange);
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
    <Flex
      my={{ base: 0, xl: 10 }}
      gap={10}
      direction="column"
      justify="center"
      align="center"
      p={{ base: 2, md: 6, xl: 10 }}
    >
      <Flex>
        <IconButton
          pos="absolute"
          top={4}
          left={5}
          variant={"ghost"}
          icon={<Icon boxSize={8} as={APP_ICONS.LeftArrow} />}
          onClick={() => onFormChange(AUTH_FORMS.LOGIN)}
        />
      </Flex>
      <Box w={{ base: "162px", md: "268px" }} h={{ base: "61px", md: "97px" }}>
        <Logo />
      </Box>
      <Flex direction="column" w="100%" maxW="600px">
        <Heading
          alignSelf={"flex-start"}
          as="h2"
          fontSize={{ base: "xl", lg: "2xl" }}
          color={getColor(colorKeys.grayHeading, colorMode)}
          mb={{ base: 1, md: 2, xl: 3 }}
          textAlign="center"
          fontFamily='Josefin Sans'
        >
          Forgot Password
        </Heading>
        <Text
          alignSelf={"flex-start"}
          color={getColor(colorKeys.lightGrayText, colorMode)}
          fontSize={{ base: "sm", lg: "md" }}
          fontFamily='Manrope'
          mb={6}
        >
          Enter email to get otp
        </Text>
        <Flex direction="column" gap={3} align="center">
          <FormInput
            id="email"
            label="Email"
            required={true}
            errors={errors}
            control={control}
            type="email"
            inputProps={{ fontSize: "15px" }}
            containerStyles={{ mb: 4, width: "100%" }}
            placeholder="Enter your email"
            rules={{
              pattern: {
                value: EMAIL_REGEX,
                message: "Please enter valid email",
              },
            }}
          />
          <PrimaryButton w={{ base: "100%", md: "50%" }} fontFamily='Manrope' isLoading={isPending} onClick={handleSubmit(onSubmit)} type="submit" mb={4}>
            Submit
          </PrimaryButton>
        </Flex>
      </Flex>
    </Flex>
    </form>
  );
};

export default ForgotPasswordComponent;
