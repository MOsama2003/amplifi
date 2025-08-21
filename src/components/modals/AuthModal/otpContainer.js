import { useColorMode } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { useOTP } from "../../../services/apiServices/authService";
import { AUTH_FORMS } from "../../../constants/enum";
import { useBearStore } from "../../../stores";

const useOtpContainer = (onFormChange) => {
    const { colorMode } = useColorMode();

    const {
      handleSubmit,
      control,
      formState: { errors },
    } = useForm();
  
    const { setResetCode } = useBearStore((state) => ({
      setResetCode: state.setResetCode
  }));
     
    const { resetEmail, } = useBearStore((state) => ({
      resetEmail: state.resetEmail
  }));
  
    const {mutateAsync: otp, isPending} = useOTP()
    const onSubmit = (values) => {
      const payload = {
        email: resetEmail,
        code: values?.token
      }
      otp(payload).then(()=>{
        setResetCode(values?.token)
        onFormChange(AUTH_FORMS.RESET_PASSWORD)
      })
    };
  
  return {
    onSubmit,
    isPending,
    errors,
    control,
    handleSubmit,
    colorMode
  }
}

export default useOtpContainer