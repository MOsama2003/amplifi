import {
  Avatar,
  Heading,
  Button,
  Text,
  Box,
  Flex,
  Progress,
} from "@chakra-ui/react";
import { colorKeys, getColor } from "../../constants/colors";
import FormFileUpload from "../../components/forms/FormFileUpload";
import FormModal from "../../components/forms/FormModal";
import Logo from "../../assets/Logo";
import { makeFullName } from "../../utils/stringUtils";
import PostMediaUploadBox from "../../components/misc/PostMediaUploadBox";
import FormInput from "../../components/forms/FormInput";
import useAddPostContainer from "./addPostContainer";
import { FILE_TYPES } from "../../constants/allowedFileTypes";

const AddPost = ({ disclosure }) => {
  const {
    onSubmit,
    errors,
    control,
    handleSubmit,
    videoUploading,
    isPending,
    file,
    setFile,
    user,
    colorMode,
    isUploading,
    progress,
    fileInputRef
  } = useAddPostContainer({ disclosure });

  return (
    <FormModal
      disclosure={disclosure}
      hideFooter={true}
      maxW={"40rem"}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Flex
        direction="column"
        alignItems="center"
        justifyContent="center"
        gap={6}
        p={{ base: 0, md: 6, xl: 10 }}
        mb={10}
      >
        <Box
          w={{ base: "162px", md: "268px" }}
          h={{ base: "61px", md: "97px" }}
        >
          <Logo />
        </Box>
        <Flex alignSelf={"flex-start"} gap={3}>
          <Avatar
            h="41px"
            w="41px"
            src={user?.imageUrl}
            name={makeFullName(user)}
          />
          <Box>
            <Heading fontSize={{ base: "gl", lg: "xl" }}>Add Post</Heading>
            <Text
              fontSize={{ base: "xs", lg: "md" }}
              color={getColor(colorKeys.lightGrayText, colorMode)}
            >
              Upload a video/Image below to share!
            </Text>
          </Box>
        </Flex>
        <FormInput
          id="title"
          label="Caption"
          errors={errors}
          control={control}
          groupProps={{ size: "md" }}
          containerStyles={{ mb: 4, width: "100%" }}
          placeholder="Caption here..."
        />
        <FormFileUpload
          componentProps={{ w: "100%" }}
          value={file}
          ref={fileInputRef}
          component={<PostMediaUploadBox progress={progress} isPending={isPending} file={file} />}
          sizeLimit={200}
          id={"image"}
          fileType={FILE_TYPES.VIDEOANDIMG}
          onChange={(e) => setFile(e?.file)}
        />
        <Button
          type="submit"
          isLoading={isPending || videoUploading || isUploading}
          borderRadius="md"
          bg={getColor(colorKeys.yellowishThemeColor, colorMode)}
          w="45%"
          h={{ base: "40px", md: "50px" }}
          color={getColor(colorKeys.white, colorMode)}
        >
          Post
        </Button>
      </Flex>
    </FormModal>
  );
};

export default AddPost;
