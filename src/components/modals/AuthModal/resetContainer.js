import {
  useColorMode,
} from "@chakra-ui/react";
import { useForm, useWatch } from "react-hook-form";
import { useResetPassword } from "../../../services/apiServices/authService";
import { useBearStore } from "../../../stores";
import { AUTH_FORMS } from "../../../constants/enum";

const useResetContainer = (onFormChange) => {
  const { colorMode } = useColorMode();
  const {
    handleSubmit,
    getValues,
    control,
    formState: { errors },
  } = useForm();
  
  const { resetCode, setResetEmail, resetEmail, setResetCode  } = useBearStore((state) => ({
    resetCode: state.resetCode,
    setResetEmail: state.setResetEmail,
    resetEmail: state.resetEmail,
    setResetCode: state.setResetCode
}));
   

  const {mutateAsync: resetPassword, isPending} = useResetPassword();

  const onSubmit = (values) => {
    const payload = {
        email: resetEmail,
        password: values?.password,
        token: resetCode
    }
    resetPassword(payload).then(()=>{
        setResetCode("");
        setResetEmail("")
        onFormChange(AUTH_FORMS.LOGIN)
    })
  };

  const newPassword = useWatch({
    control,
    name: 'password',
    defaultValue: ''
  })



  return {
    colorMode,
    newPassword,
    onSubmit,
    getValues,
    isPending,
    handleSubmit,
    control,
    errors
  }
}

export default useResetContainer