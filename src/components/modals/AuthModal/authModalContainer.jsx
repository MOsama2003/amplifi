import { useEffect, useState } from "react";
import { useAuthModal } from "../../../context/AuthModalContext/AuthModalContext";
import { AUTH_FORMS } from "../../../constants/enum";
import LoginComponent from "./LoginComponent";
import SignupComponent from "./SignupComponent";
import ForgotPasswordComponent from "./ForgotPasswordComponent";
import OTPComponent from "./OTPComponent";
import ResetPassword from "./resetComponent";

export const useAuthModalConatiner = () => {
  const authModalDisclosure = useAuthModal();
  const [form, setForm] = useState(AUTH_FORMS.LOGIN);

  const onFormChange = (form) => {
    setForm(form);
  };

  const renderForm = () => {
    const props = {
      authModalDisclosure,
      onFormChange,
    };
    switch (form) {
      case AUTH_FORMS.LOGIN:
        return <LoginComponent {...props} />;
      case AUTH_FORMS.SIGNUP:
        return <SignupComponent {...props} />;
      case AUTH_FORMS.FORGOT_PASSWORD:
        return <ForgotPasswordComponent {...props} />;
      case AUTH_FORMS.OTP:
        return <OTPComponent {...props} />;
      case AUTH_FORMS.RESET_PASSWORD:
        return <ResetPassword {...props}/>;
        
      default:
        return <LoginComponent {...props} />;
    }
  };

  useEffect(() => {
    if (authModalDisclosure.isOpen) return;
    setForm(AUTH_FORMS.LOGIN);
  }, [authModalDisclosure.isOpen]);

  return {
    renderForm,
    authModalDisclosure,
  };
};
