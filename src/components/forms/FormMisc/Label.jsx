import React from "react";
import { FormLabel } from "@chakra-ui/react";

const Label = ({ label, required, labelProps, id, ...rest }) => {
  return (
    <FormLabel
      id={id}
      htmlFor={id}
      mx={0}
      display={"flex"}
      fontSize={"13px"}
      {...labelProps}
      {...rest}
    >
      {label}
    </FormLabel>
  );
};

export default Label;
