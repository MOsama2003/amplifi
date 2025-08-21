import { Image, Box } from "@chakra-ui/react";
import React from "react";
import IMAGES from "../../constants/images";

const PostCard = ({ imagePath }) => {
  return (
    <Box w={"230px"} h={"300px"} bg="black">
      <Image
        w={"230px"}
        h={"300px"}
        fallbackSrc={IMAGES.Reelplaceholder}
        objectFit={"contain"}
        src={imagePath}
        alt="Post"
      />
    </Box>
  );
};

export default PostCard;
