import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import Logo from "../../../assets/Logo";
import { colorKeys, getColor } from "../../../constants/colors";
import FormInput from "../../forms/FormInput";
import PrimaryButton from "../../buttons/PrimaryButton";
import { AUTH_FORMS } from "../../../constants/enum";
import { EMAIL_REGEX } from "../../../constants/regex";
import useLoginContainer from "./loginContainer";

const LoginComponent = ({ authModalDisclosure, onFormChange }) => {
 
  const { 
    onSubmit,
    control,
    handleSubmit,
    errors,
    isPending,
    colorMode} = useLoginContainer()
 
    return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Flex
        my={5}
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
        <Flex direction="column" w="100%" maxW="700px">
          <Heading
            alignSelf={"flex-start"}
            as="h2"
            fontSize={{ base: "xl", lg: "2xl" }}
            color={getColor(colorKeys.grayHeading, colorMode)}
            mb={{base: 1, md: 2, xl: 3}}
            textAlign="center"
            fontFamily='Josefin Sans'
          >
            Sign In
          </Heading>
          <Text
            alignSelf={"flex-start"}
            color={getColor(colorKeys.lightGrayText, colorMode)}
            fontSize={{ base: "sm", lg: "md" }}
            mb="6"
            textAlign="center"
            fontFamily='Manrope'
          >
            Enter credentials to login
          </Text>
          <Flex direction="column" gap={3} align="center">
            <FormInput
              id="Email"
              label="Email"
              required={true}
              errors={errors}
              control={control}
              type="email"
              inputProps={{ fontSize: "15px" }}
              containerStyles={{ mb: 4, width: "100%" }}
              rules={{
                pattern: {
                  value: EMAIL_REGEX,
                  message: "Please enter valid email",
                },
              }}
              placeholder="Enter your email"
            />
            <FormInput
              id="password"
              label="Password"
              type="password"
              secure={true}
              required={true}
              errors={errors}
              control={control}
              inputProps={{ fontSize: "15px" }}
              containerStyles={{ mb: 6, width: "100%" }}
              placeholder="Enter your password"
            />
            <Text
              fontWeight="500"
              color={getColor(colorKeys.yellowishThemeColor, colorMode)}
              alignSelf="flex-end"
              fontSize={{ base: "sm", lg: "md" }}
              mb={4}
              cursor="pointer"
              fontFamily='Manrope'
              onClick={() => onFormChange(AUTH_FORMS.FORGOT_PASSWORD)}
              mt={-10}
            >
              Forgot Password?
            </Text>
            <PrimaryButton
              w={{ base: "100%", md: "50%" }}
              isLoading={isPending}
              type="submit"
              onClick={handleSubmit(onSubmit)}
              mb={{ base: 2, lg: 4 }}
            >
              Sign In
            </PrimaryButton>
            <Text fontSize={{ base: "sm", lg: "md" }} fontFamily='Manrope' textAlign="center">
              Don't have an account?{"  "}
              <Text
                color={getColor(colorKeys.yellowishThemeColor, colorMode)}
                display="inline"
                cursor={"pointer"}
                onClick={() => {
                  onFormChange(AUTH_FORMS.SIGNUP)
                }}
              >
                Sign Up
              </Text>
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </form>
  );
};

export default LoginComponent;
