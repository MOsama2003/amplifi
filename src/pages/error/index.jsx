import { Link, useRouteError } from "react-router-dom";
import { Box, Button, Flex, HStack, Heading, Image, Text, VStack } from "@chakra-ui/react";
import IMAGES from '../../constants/images';
import PrimaryButton from "../../components/buttons/PrimaryButton";
import { colorKeys, getColor } from "../../constants/colors";

const ErrorPage = () => {
    const error = useRouteError();
    console.warn("Unhandled Error Occurred! ", error);
    return (
        <Flex id="error-page" minH="100vh" direction={{ base: "column", md: "row" }} justify="center" align="center" p={4}>
            <Box>
                <Image 
                    h={{ base: '30vh', md: '50vh' }} 
                    src={IMAGES.ErrorImage} 
                    mb={{ base: 4, md: 0 }}
                />
            </Box>
            <Box textAlign={{ base: "center", md: "left" }} ml={{ md: 8 }}>
                <Heading 
                    fontSize={{ base: '2xl', md: 'xxx-large' }} 
                    color={getColor(colorKeys.yellowishThemeColor)}
                >
                    Oops!
                </Heading>
                <Text fontSize={{ base: 'md', md: 'xl' }} mt={4}>
                    Sorry, an unexpected error has occurred.
                </Text>
                <Text fontSize={{ base: 'md', md: 'xl' }}>
                    {error.statusText || error.message}
                </Text>
                <HStack 
                    spacing={5} 
                    mt={5} 
                    justify={{ base: "center", md: "flex-start" }}
                >
                    <PrimaryButton>
                        <Link to="/home">
                            Back To Homepage
                        </Link>
                    </PrimaryButton>
                    <PrimaryButton onClick={() => window.location.reload()}>
                        Reload Page
                    </PrimaryButton>
                </HStack>
            </Box>
        </Flex>
    );
}

export default ErrorPage;
