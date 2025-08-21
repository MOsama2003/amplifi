import { useColorMode } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { AUTH_FORMS } from "../../../constants/enum";
import { useRegister } from "../../../services/apiServices/authService";


const useSignUpcontainer = (onFormChange) => {
  const { colorMode } = useColorMode();
  const { mutateAsync: register, isPending } = useRegister();

  const {
    handleSubmit,
    control,
    getValues,
    formState: { errors },
  } = useForm();

  const onSubmit = (values) => {
    const payload = values;
    register(payload)
    .then((res)=>{
      onFormChange(AUTH_FORMS.LOGIN)
    }).catch((error) => console.warn(error));
  };

  return {
    handleSubmit,
    colorMode,
    isPending,
    control,
    getValues,
    errors,
    onSubmit
  }
}

export default useSignUpcontainer