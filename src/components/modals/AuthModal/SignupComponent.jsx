import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import React from "react";
import Logo from "../../../assets/Logo";
import { colorKeys, getColor } from "../../../constants/colors";
import FormInput from "../../forms/FormInput";
import PrimaryButton from "../../buttons/PrimaryButton";
import { AUTH_FORMS } from "../../../constants/enum";
import { EMAIL_REGEX } from "../../../constants/regex";
import useSignUpcontainer from "./signUpcontainer";
import { PasswordRules } from "../../../constants/formRules";

const SignupComponent = ({ authModalDisclosure, onFormChange }) => {
  
  const {
    handleSubmit,
    colorMode,
    getValues,
    isPending,
    control,
    errors,
    onSubmit} = useSignUpcontainer(onFormChange)

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Flex
        direction="column"
        justify="center"
        align="center"
        p={{ base: 0, md: 6 }}
        fontWeight="normal"
        w="100%"
        gap={6}
      >
        <Box
          w={{ base: "162px", md: "268px" }}
          h={{ base: "61px", md: "97px" }}
        >
          <Logo />
        </Box>
        <Flex direction="column" w="100%" maxW="615px" mb={5}>
          <Box alignSelf={"flex-start"}>
            <Heading
              fontSize={{ base: "xl", lg: "2xl" }}
              color={getColor(colorKeys.grayHeading, colorMode)}
              as="h2"
              mb={{ base: 1, md: 2, xl: 4 }}
            >
              Sign Up
            </Heading>
            <Text
              color={getColor(colorKeys.lightGrayText, colorMode)}
              fontSize={{ base: "sm", lg: "md" }}
              mt="4px"
              textAlign="center"
            >
              Create your account
            </Text>
          </Box>
          <Box as="form">
            <Flex direction="column" align="center">
              <FormInput
                id="firstName"
                label="First Name"
                required={true}
                errors={errors}
                control={control}
                inputProps={{ fontSize: "15px" }}
                containerStyles={{ mt: 5, width: "100%" }}
                placeholder="Enter your First Name"
              />
              <FormInput
                id="lastName"
                label="Last Name"
                required={true}
                errors={errors}
                control={control}
                inputProps={{ fontSize: "15px" }}
                containerStyles={{ mt: 5, width: "100%" }}
                placeholder="Enter your Last Name"
              />
              <FormInput
                id="email"
                label="Email"
                required={true}
                errors={errors}
                type="email"
                control={control}
                inputProps={{ fontSize: "15px" }}
                rules={{
                  pattern: {
                    value: EMAIL_REGEX,
                    message: "Please enter valid email",
                  },
                }}
                containerStyles={{ mt: 5, width: "100%" }}
                placeholder="Enter your Email"
              />
              <FormInput
                id="userName"
                label="User Name"
                required={true}
                errors={errors}
                control={control}
                inputProps={{ fontSize: "15px" }}
                containerStyles={{ mt: 5, width: "100%" }}
                placeholder="Enter your Username"
              />
              <FormInput
                id={"phoneNumber"}
                label={"Phone Number"}
                required={true}
                errors={errors}
                type="number"
                rules={{
                  pattern: {
                    value: /^[0-9]{10,12}$/,
                    message: "Phone number must be in a valid format e.g: 1234567890",
                  },
                  validate: (value) =>
                    (value.length <= 12 && value.length >= 10) || "Phone number length should be less than 12 digits",
                
                }}
                control={control}
                inputProps={{ fontSize: "15px",  maxLength: 12 }}
                containerStyles={{ mt: { base: 2, md: 5 } }}
                placeholder="Enter your Phone"
              />
              <FormInput
                id={"companyName"}
                label={"Company Name"}
                required={true}
                errors={errors}
                control={control}
                inputProps={{ fontSize: "15px" }}
                containerStyles={{ mt: { base: 2, md: 5 } }}
                placeholder="Enter your Company Name"
              />
              <FormInput
                id={"password"}
                label={"Password"}
                type="password"
                secure={true}
                required={true}
                errors={errors}
                control={control}
                inputProps={{ fontSize: "15px" }}
                containerStyles={{ mt: { base: 2, md: 5 } }}
                rules={PasswordRules.password}
                placeholder="Enter your password"
              />
              <PrimaryButton w={{ base: "100%", md: "50%" }} onClick={handleSubmit(onSubmit)} mt={{ base: 4, md: 8 }} isLoading={isPending} type="submit" mb={2}>
                Sign Up
              </PrimaryButton>
              <Box mt={4} fontSize="md" alignSelf="center">
                <Text
                  fontSize={{ base: "sm", lg: "md" }}
                  color={getColor(colorKeys.lightGrayText, colorMode)}
                  display="inline"
                >
                  Already have an account?{"  "}
                </Text>
                <Text
                  color={getColor(colorKeys.yellowishThemeColor, colorMode)}
                  display="inline"
                  onClick={() => onFormChange(AUTH_FORMS.LOGIN)}
                  cursor={"pointer"}
                >
                  Sign In
                </Text>
              </Box>
            </Flex>
          </Box>
        </Flex>
      </Flex>
    </form>
  );
};

export default SignupComponent;
