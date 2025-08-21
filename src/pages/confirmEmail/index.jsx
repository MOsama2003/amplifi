import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useConfirmEmail } from "../../services/apiServices/confirmEmailService";
import { Flex, Text, Spinner, Button } from "@chakra-ui/react";
import { queryStringToObject } from "../../utils/queryUtils";

const ConfirmEmail = () => {
  const {search} = useLocation();
  const {userId, code} = queryStringToObject(search)
  const { data, isLoading, error } = useConfirmEmail({ userId, code });
  if (isLoading) {
    return (
      <Flex
        height="100vh"
        width="100vw"
        align="center"
        justify="center"
        backgroundColor="gray.100"
      >
        <Spinner size="xl" color="blue.500" />
        <Text ml={4}>Verifying Your Email....</Text>
      </Flex>
    );
  }

  if (error) {
    return (
      <Flex
        height="100vh"
        width="100vw"
        align="center"
        justify="center"
        backgroundColor="gray.100"
      >
        <Text color="red.500">
          Unable to Verify your Email Address, please try with some other email
          address
        </Text>
      </Flex>
    );
  }

  return (
    <Flex
      height="100vh"
      width="100vw"
      align="center"
      justify="center"
      backgroundColor="gray.100"
      direction="column"
    >
      <Text fontSize={'xx-large'} color="green.500" mb={4}>
        Email Successfully Verified!
      </Text>
      <Button size={'lg'} as={Link} to="/home" colorScheme="blue" variant="solid">
        Go To Home Page
      </Button>
    </Flex>
  );
};

export default ConfirmEmail;
