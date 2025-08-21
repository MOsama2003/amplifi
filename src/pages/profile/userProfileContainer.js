import { useColorMode } from "@chakra-ui/react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { STORAGE_KEYS } from "../../constants/queryKeys";
import {
  useUpdateProfile,
  useUpdateProfilePicture,
} from "../../services/apiServices/profileServices";
import { setItem } from "../../services/webApiServices/storageService";
import { useBoundStore } from "../../stores";

const userProfileContainer = () => {
  const fileInputRef = useRef()
  const navigate = useNavigate();

  const {
    mutateAsync: updateProfilePicture,
    isPending: pictureUploading
  } = useUpdateProfilePicture();

  const {
    mutateAsync: updateProfile,
    isPending: profileUpdating
  } = useUpdateProfile();

  const { setUser, user } = useBoundStore((state) => ({
    setUser: state.setUser,
    user: state.user,
  }));

  const [profilePicture, setProfilePicture] = useState(user?.imageUrl);
  const { colorMode } = useColorMode();

  const {
    handleSubmit,
    control,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: user,
  });

  const submit = async (values) => {
    try {
      await updateProfile(values);
      const updatedUser = { ...user, ...values };
      setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
      setUser(updatedUser);
      navigate("/home");
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  const onChangeProfile = async (e) => {
    try {
      const res = await updateProfilePicture(e?.file);
      const response = res?.body;
      const updatedUser = { ...user, ...response };
      setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
      setUser(updatedUser);
      setProfilePicture(updatedUser.imageUrl);
    } catch (error) {
      console.error("Error updating profile picture:", error);
    }
  };

  return {
    user,
    onChangeProfile,
    submit,
    profilePicture,
    setProfilePicture,
    handleSubmit,
    errors,
    pictureUploading,
    getValues,
    control,
    profileUpdating,
    colorMode,
    fileInputRef
  };
};

export default userProfileContainer;
