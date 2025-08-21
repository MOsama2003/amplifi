import {
  Avatar,
  Flex,
  Heading,
  SimpleGrid,
  IconButton,
} from "@chakra-ui/react";
import React from "react";
import FormFileUpload from "../../components/forms/FormFileUpload";
import { FILE_TYPES } from "../../constants/allowedFileTypes";
import { getColor, colorKeys } from "../../constants/colors";
import FormInput from "../../components/forms/FormInput";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import APP_ICONS from "../../constants/icons";
import userProfileContainer from "./userProfileContainer";
import UserPassword from "./UserPassword";
import { EMAIL_REGEX } from "../../constants/regex";
import { makeFullName } from "../../utils/stringUtils";

const UserProfile = () => {
  const {
    onChangeProfile,
    submit,
    profilePicture,
    pictureUploading,
    handleSubmit,
    errors,
    control,
    profileUpdating,
    colorMode,
    fileInputRef,
  } = userProfileContainer();
  return (
    <Flex
      p={"25px"}
      direction="column"
      mt={{ lg: "2%" }}
      mr={{ lg: "2%" }}
      bg={getColor(colorKeys.white, colorMode)}
      gap={"10px"}
      width={{ base: "100%", lg: "calc(100vw - 430px)" }}
    >
      <Heading fontSize="22px" fontWeight={"semibold"} fontFamily="Figtree">
        Profile
      </Heading>
      <FormFileUpload
        ref={fileInputRef}
        component={
          <IconButton
            position="absolute"
            top="12px"
            isLoading={pictureUploading}
            left={{ base: "200px", sm: "370px", md: "130px" }}
            zIndex="1"
            isRound={true}
            variant="solid"
            colorScheme="dark"
            aria-label="Done"
            fontSize="30px"
            icon={<APP_ICONS.CAMERA />}
          />
        }
        fileType={FILE_TYPES.IMAGE}
        id={"profile"}
        onChange={onChangeProfile}
        value={profilePicture}
      />
      <Avatar
        position="relative"
        boxSize={{ base: "120px", md: "170px" }}
        bg={getColor(colorKeys.lightShadeofGray, colorMode)}
        src={profilePicture}
        zIndex="0"
        mx={{ base: "auto", md: "0px" }}
      />
      <SimpleGrid columns={{ sm: 0, md: 2 }} spacing={4}>
        <FormInput
          id={"firstName"}
          label={"First Name"}
          required={true}
          errors={errors}
          control={control}
          inputProps={{ fontSize: "15px" }}
          containerStyles={{ mt: 3 }}
          placeholder="Enter your First Name"
        />
        <FormInput
          id={"lastName"}
          label={"Last Name"}
          required={true}
          errors={errors}
          control={control}
          inputProps={{ fontSize: "15px" }}
          containerStyles={{ mt: 3 }}
          placeholder="Enter your Last Name"
        />
        <FormInput
          id={"email"}
          label={"Email"}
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
          containerStyles={{ mt: 3 }}
          placeholder="Enter your Email"
        />
        <FormInput
          id={"phoneNumber"}
          label={"Contact"}
          type="number"
          required={true}
          rules={{
            pattern: {
              value: /^[0-9]{10,12}$/,
              message: "Phone number must be in a valid format e.g: 1234567890",
            },
            validate: (value) =>
              (value.length <= 12 && value.length >= 10) ||
              "Phone number length should be less than 12 digits",
          }}
          errors={errors}
          control={control}
          inputProps={{ fontSize: "15px" }}
          containerStyles={{ mt: 3 }}
          placeholder="Enter your Contact"
        />
      </SimpleGrid>
      <PrimaryButton
        mt={{ base: 10, md: "50px" }}
        alignSelf={"flex-end"}
        isLoading={profileUpdating}
        minW="10%"
        borderRadius={"lg"}
        w={{ base: "100%", lg: "342px" }}
        maxH={"50px"}
        onClick={handleSubmit(submit)}
        mb={{ base: 10, md: "inherit" }}
        bg={getColor(colorKeys.yellowishThemeColor, colorMode)}
      >
        Update
      </PrimaryButton>
      <UserPassword />
    </Flex>
  );
};

export default UserProfile;
