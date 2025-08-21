import React from "react";
import IconTextButton from "../buttons/IconTextButton";
import { LIKE_TAG } from "../../constants/enum";
import { pluralize } from "../../utils/stringUtils";
import Like from "../../assets/Like";
import { colorKeys, getColor } from "../../constants/colors";
import { useColorMode } from "@chakra-ui/react";
import { useAuthModal } from "../../context/AuthModalContext/AuthModalContext";
import { useBearStore } from "../../stores";

const LikeButton = ({
  isLoading,
  reactCount,
  liked,
  likeOrDislikePost,
  like,
  setLike,
}) => {
  const { colorMode } = useColorMode();
  const { onOpen: onOpenAuthModal } = useAuthModal();
  const { isAuth } = useBearStore((state) => ({
    isAuth: state.isAuth,
  }));

  const onClickLike = () => {
    if (isAuth) {
      setLike(!liked);
      likeOrDislikePost();
      return;
    }
    onOpenAuthModal();
  };

  const likeBtn = like
    ? getColor(colorKeys.red, colorMode)
    : getColor(colorKeys.black, colorMode);

  return (
    <IconTextButton
      isLoading={isLoading}
      text={`${reactCount} ${pluralize(LIKE_TAG.LIKE, reactCount === 1)}`}
      onClick={onClickLike}
      icon={
        <Like
          objectfit="contain"
          maxheight="30px"
          maxwidth="30px"
          mt={1}
          color={likeBtn}
        />
      }
    />
  );
};

export default LikeButton;
