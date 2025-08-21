import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import React from "react";
import Logo from "../../../assets/Logo";
import FormPinInput from "../../forms/FormPinInput";
import PrimaryButton from "../../buttons/PrimaryButton";
import { getColor, colorKeys } from "../../../constants/colors";
import useOtpContainer from "./otpContainer";

const OTPComponent = ({ authModalDisclosure, onFormChange }) => {
  
  const {
    onSubmit,
    isPending,
    errors,
    control,
    handleSubmit,
    colorMode
  } = useOtpContainer(onFormChange)

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Flex
      my={{ base: 5, xl: 10 }}
      gap={12}
      direction="column"
      justify="center"
      align="center"
      p={{ base: 0, md: 6, xl: 10 }}
    >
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
          OTP
        </Heading>
        <Text
          alignSelf={"flex-start"}
          color={getColor(colorKeys.lightGrayText, colorMode)}
          fontSize={{ base: "sm", lg: "md" }}
          mb="6"
          textAlign="center"
          fontFamily='Manrope'
        >
          Enter OTP
        </Text>

        <Flex direction="column" align="center">
          <Flex mb={10}>
            <FormPinInput
              control={control}
              id={"token"}
              errors={errors}
              rules={{
                required: "OTP is required",
                minLength: {
                  value: 6,
                  message: "Minimum length should be 6",
                },
                maxLength: {
                  value: 6,
                  message: "Maximum length should be 6",
                },
                pattern: {
                  value: /^[0-9]*$/,
                  message: "Only numbers are allowed",
                },
              }}
            />
          </Flex>
          <PrimaryButton
            isLoading={isPending}
            w={{ base: "100%", md: "50%" }}
            onClick={handleSubmit(onSubmit)}
            type="submit"
            w={{ base: "95%", sm: "80%", md: "50%" }}
          >
            Submit
          </PrimaryButton>
        </Flex>
      </Flex>
    </Flex>
    </form>
  );
};

export default OTPComponent;
