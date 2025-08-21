import { useColorMode, useDisclosure } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { useBoundStore } from "../../stores";
import {
  useCreatePost,
  useGetAllPosts,
  useGetVideoToken,
} from "../../services/apiServices/postService";
import { useEffect, useRef, useState } from "react";
import { VideoUploader } from "@api.video/video-uploader";
import { TOAST_TYPES, makeToast } from "../../utils/toastUtils";
import { getUploadPercentage } from "../../utils/videoUtils";
import { API_CONSTANTS } from "../../constants/api";
import { queryClient } from "../../services/Client";
import FeedContainer from "./feedContainer";

const useAddPostContainer = ({ disclosure }) => {
  const fileInputRef = useRef()
  const { colorMode } = useColorMode();
  const { user } = useBoundStore((state) => ({
    user: state.user,
  }));
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0)

  const { mutateAsync: createPost, isPending } = useCreatePost();
  const { mutateAsync: getToken, isPending: videoUploading } =
    useGetVideoToken();

  const { refresh } = FeedContainer({});

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm();

  const clearForm = () => {
    setFile(null)
    if (fileInputRef.current?.target) {
      fileInputRef.current.value = ''
    }
    disclosure?.onClose()
    reset({
      title: ""
    });
  }

  const createVideo = async (values) => {
    const tokenRes = await getToken({ title: values?.title })
    const { token, videoId } = tokenRes?.body;
    const uploader = new VideoUploader({
      file,
      uploadToken: token,
      videoId,
    });
    uploader
      .upload()
      .then(() => {
        clearForm()
        makeToast({
          type: TOAST_TYPES.SUCCESS,
          message: 'Video uploaded successfully'
        });
        refresh()
      })
      .catch((error) => console.log(error.status, error.message));

    uploader.onProgress((e) => {
      const progressPercent = getUploadPercentage({ totalBytes: e?.totalBytes, uploadedBytes: e?.uploadedBytes })
      setProgress(progressPercent)
    })
  }

  const createImage = (values) => {
    createPost({
      file,
      Title: values?.title,
    })
      .then(() => {
        clearForm()
        refresh()
      })
      .catch((err) => console.log(err))
  }

  const onSubmit = async (values) => {
    if (file?.type.includes("image")) {
      createImage()
    }
    else if (file?.type.includes("video")) {
      createVideo(values)
    }
    else {
      makeToast({
        type: TOAST_TYPES.ERROR,
        message: 'Kindly upload any image/video'
      });
    }
  };

  useEffect(() => {
    if (progress === 100) {
      setProgress(0)
    }
  }, [progress])


  return {
    onSubmit,
    errors,
    control,
    handleSubmit,
    isPending,
    file,
    setFile,
    user,
    videoUploading,
    colorMode,
    isUploading: progress > 0,
    progress,
    fileInputRef
  };
};

export default useAddPostContainer;
