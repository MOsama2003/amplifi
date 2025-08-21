import { useDisclosure } from "@chakra-ui/react";
import React, { createContext, useContext } from "react";

const AuthModalContext = createContext();

export const AuthModalProvider = ({ children }) => {
  const authModalDisclosure = useDisclosure();
  return (
    <AuthModalContext.Provider value={authModalDisclosure}>
      {children}
    </AuthModalContext.Provider>
  );
};

export const useAuthModal = () => useContext(AuthModalContext);
