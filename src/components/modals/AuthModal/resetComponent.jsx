import React from "react";
import { Flex, Box, Heading, Text } from "@chakra-ui/react";
import FormInput from "../../forms/FormInput";
import { getColor, colorKeys } from "../../../constants/colors";
import PrimaryButton from "../../buttons/PrimaryButton";
import Logo from "../../../assets/Logo";
import useResetContainer from "./resetContainer";
import { PasswordRules } from "../../../constants/formRules";

const ResetPassword = ({ onFormChange }) => {

  const {
    colorMode,
    newPassword,
    getValues,
    onSubmit,
    isPending,
    handleSubmit,
    control,
    errors,
  } = useResetContainer(onFormChange);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Flex
        my={{ base: 8, xl: 10 }}
        gap={12}
        direction="column"
        justify="center"
        align="center"
        p={{ base: 0, md: 6, xl: 10 }}
      >
        <Box
          w={{ base: "162px", md: "268px" }}
          h={{ base: "61px", md: "97px" }}
        >
          <Logo />
        </Box>
        <Flex direction="column" w="100%" maxW="600px">
          <Heading
            alignSelf={"flex-start"}
            as="h2"
            fontFamily="Josefin Sans"
            fontSize={{ base: "xl", lg: "2xl" }}
            color={getColor(colorKeys.grayHeading, colorMode)}
            mb={{ base: 1, md: 2, xl: 3 }}
            textAlign="center"
          >
            Reset Password
          </Heading>
          <Text
            alignSelf={"flex-start"}
            color={getColor(colorKeys.lightGrayText, colorMode)}
            fontSize="md"
            mb="6"
            fontFamily="Manrope"
            textAlign="center"
          >
            Update your password
          </Text>

          <Flex direction="column" gap={3} align="center">
            <FormInput
              id="password"
              label="New Password"
              type="password"
              secure={true}
              required={true}
              errors={errors}
              control={control}
              rules={PasswordRules.password}
              inputProps={{ fontSize: "15px" }}
              containerStyles={{ mb: { base: 0, md: 6 }, width: "100%" }}
              placeholder="Enter your password"
            />
            <FormInput
              id="confirmPassword"
              label="Confirm Password"
              type="password"
              secure={true}
              required={true}
             rules={PasswordRules.confirmPassword(getValues("password"))}
              errors={errors}
              control={control}
              inputProps={{ fontSize: "15px" }}
              containerStyles={{ mb: { base: 0, md: 6 }, width: "100%" }}
              placeholder="Enter your password"
            />

            <PrimaryButton
              w={{ base: "100%", md: "50%" }}
              isLoading={isPending}
              onClick={handleSubmit(onSubmit)}
              type="submit"
              mb={4}
            >
              Change Password
            </PrimaryButton>
          </Flex>
        </Flex>
      </Flex>
    </form>
  );
};

export default ResetPassword;
