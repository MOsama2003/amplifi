import {
  Input,
  FormControl,
  FormLabel,
  InputGroup,
  Box,
  InputLeftElement,
  Icon,
  Button,
} from "@chakra-ui/react";
import { FiFile } from "react-icons/fi";
import React, { useRef } from "react";
import { ALLOWED_FILE_TYPES } from "../../../constants/allowedFileTypes.js";
import {
  getFileExtention,
  DEFAULT_UPLOAD_SIZE,
  convertToMbs,
} from "../../../constants/fileHelper.js";
import { makeToast } from "../../../utils/toastUtils.js";

export const FormFileUpload = (
  {
    id,
    label,
    image,
    value,
    placeholder,
    acceptedFileTypes = "",
    isRequired = false,
    onChange,
    component,
    componentProps,
    fileType,
    containerProps,
    isDisabled,
    sizeLimit = DEFAULT_UPLOAD_SIZE,
  },
  ref
) => {
  const inputRef = useRef();

  if (fileType) {
    acceptedFileTypes = ALLOWED_FILE_TYPES[fileType].join(", ");
  }

  return (
    <>
      <input
        ref={ref}
        type="file"
        onChange={(e) => {
          if (
            acceptedFileTypes &&
            !acceptedFileTypes.includes(getFileExtention(e.target.files[0]))
          ) {
            makeToast({
              type: "error",
              message: `File type not allowed. Allowed file types are ${acceptedFileTypes}`,
            });
            return;
          }
          if (e.target.files[0].size > convertToMbs(sizeLimit)) {
            makeToast({
              type: "error",
              message: `File size should be less than ${sizeLimit} MB`,
            });
            return;
          }
          onChange({ name: id, file: e.target.files[0] });
        }}
        accept={acceptedFileTypes}
        name={id}
        // ref={inputRef}
        style={{ display: "none" }}
        disabled={isDisabled}
      />
      {component ? (
        <Button
          _hover={{ bg: "transparent !imporatant" }}
          w="fit-content"
          p="0"
          h="fit-content"
          isDisabled={isDisabled}
          onClick={() => ref.current.click()}
          {...componentProps}
        >
          {component}
        </Button>
      ) : (
        <FormControl isRequired={isRequired} {...containerProps}>
          {label && <FormLabel htmlFor="writeUpFile">{label}</FormLabel>}
          <InputGroup>
            <InputLeftElement pointerEvents="none">
              {!image ? (
                <Icon as={FiFile} />
              ) : (
                <Box
                  mt="1"
                  mr={"3"}
                  cursor="pointer"
                  as="img"
                  src={image}
                  alt="Gallery Icon"
                  style={{ cursor: "pointer" }}
                />
              )}
            </InputLeftElement>

            <Input
              border={"none"}
              cursor={"pointer"}
              placeholder={placeholder || "Your file ..."}
              onClick={() => ref.current.click()}
              readOnly={true}
              value={(value && value.id) || ""}
              accept={acceptedFileTypes || "*"}
            />
          </InputGroup>
        </FormControl>
      )}
    </>
  );
};

export default React.memo(React.forwardRef(FormFileUpload))
