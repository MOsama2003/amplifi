import FormModal from "../../forms/FormModal";
import { useAuthModalConatiner } from "./authModalContainer";

const AuthModal = () => {
  const { renderForm, authModalDisclosure } = useAuthModalConatiner();

  return (
    <FormModal
      disclosure={authModalDisclosure}
      hideFooter={true}
      maxW={"40rem"}
    >
      {renderForm()}
    </FormModal>
  );
};

export default AuthModal;
