import { Heading, SimpleGrid, useColorMode } from "@chakra-ui/react";
import React from "react";
import FormInput from "../../components/forms/FormInput";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import { colorKeys, getColor } from "../../constants/colors";
import { useForm, useWatch } from "react-hook-form";
import { useUpdatePassword } from "../../services/apiServices/profileServices";
import { useNavigate } from "react-router-dom";
import { PasswordRules } from "../../constants/formRules";

const UserPassword = () => {
  const { colorMode } = useColorMode();
  const { mutateAsync: updatePassword, isPending } = useUpdatePassword();
  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    getValues,
    formState: { errors },
  } = useForm();

  const submit = async (values) => {
    try {
      const response = await updatePassword(values);
      console.log('API Response:', response); // Log the API response
      navigate("/home");
    } catch (error) {
      console.error('Error updating password:', error);
    }
  };

  const newPassword = useWatch({
    control,
    name: "newPassword",
    defaultValue: "",
  });

  return (
    <>
      <Heading
        my={"1%"}
        fontSize="xl"
        fontFamily={"Figtree"}
        fontWeight={"semibold"}
      >
        Update Password
      </Heading>

      <SimpleGrid columns={{ sm: 1, lg: 2 }} spacing={4}>
        <FormInput
          id={"password"}
          label={"Current Password"}
          type="password"
          secure={true}
          required={true}
          errors={errors}
          control={control}
          rules={PasswordRules.password}
          inputProps={{ fontSize: "15px" }}
          containerStyles={{ mt: 5 }}
          iconProps={{ color: {} }}
          placeholder="Enter your Current Password"
        />
        <FormInput
          id={"newPassword"}
          label={"New Password"}
          type="password"
          secure={true}
          required={true}
          errors={errors}
          rules={PasswordRules.password}
          control={control}
          inputProps={{ fontSize: "15px" }}
          containerStyles={{ mt: 5 }}
          iconProps={{ color: {} }}
          placeholder="Enter your New Password"
        />
        <FormInput
          id={"confirmNewPassword"}
          label={"Confirm New Password"}
          type="password"
          secure={true}
          required={true}
          errors={errors}
          control={control}
          rules={PasswordRules.confirmPassword(getValues("newPassword"))}
          inputProps={{ fontSize: "15px" }}
          containerStyles={{ mt: 5 }}
          iconProps={{ color: {} }}
          placeholder="Confirm your New Password"
        />
      </SimpleGrid>
      <PrimaryButton
        mt="50px"
        alignSelf={"flex-end"}
        minW="10%"
        isLoading={isPending}
        borderRadius={"lg"}
        w={{ base: "100%", lg: "342px" }}
        maxH={"50px"}
        onClick={handleSubmit(submit)}
        bg={getColor(colorKeys.yellowishThemeColor, colorMode)}
      >
        Update
      </PrimaryButton>
    </>
  );
};

export default UserPassword;
