import {
    useColorMode,
  } from "@chakra-ui/react";
  import { useForm } from "react-hook-form";
  import { AUTH_FORMS } from "../../../constants/enum";
  import { useForgotPassword } from "../../../services/apiServices/authService";
  import { useBearStore } from "../../../stores";

const useforgotPasswordContainer = (onFormChange) => {
    const { colorMode } = useColorMode();
    const {
      handleSubmit,
      control,
      formState: { errors },
    } = useForm();
  
    const { setResetEmail } = useBearStore((state) => ({
        setResetEmail: state.setResetEmail
    }));
  
    const {mutateAsync: forgotPassword, isPending} = useForgotPassword()
    const onSubmit = (values) => {
      forgotPassword(values)
      .then((res)=>{
        setResetEmail(values?.email)
        onFormChange(AUTH_FORMS.OTP)
      })
      .catch((err)=>console.warn(err))
    };
  return {
    colorMode,
    handleSubmit,
    control,
    errors,
    isPending,
    onSubmit
  }
}

export default useforgotPasswordContainer