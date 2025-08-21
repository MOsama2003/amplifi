import {
    FormControl,
    chakra,
    FormErrorMessage,
    FormLabel,
    Icon,
    Input,
    InputGroup,
    InputRightElement,
    useColorMode,
    FormHelperText,
    Flex,
    Box,
    Text,
  } from "@chakra-ui/react";
  import React from "react";
  import { Controller } from "react-hook-form";
  import APP_ICONS from "../../../constants/icons";
  import { accessValue } from "../../../utils/stringUtils";
  import Label from "../FormMisc/Label";
  import FormRules from '../../../constants/formRules';
  import { FormInputProps } from "./types";
  import { colorKeys, getColor } from "../../../constants/colors";
  
  const ruleMap = {
    email: FormRules.email,
    phone: FormRules.phoneNumber,
    website: FormRules.website,
  };
  
  const FormInput = ({
    label,
    id,
    required = false,
    errors = {},
    control,
    rules,
    containerStyles,
    type,
    leftAddon,
    rightAddon,
    inputProps,
    secure,
    size = "md",
    messageContainerProps,
    labelProps,
    iconProps,
    customError,
    feedbackMessage,
    labelContainerProps,
    groupProps,
    rightElement,
    placeholder,
    validaionType,
    viewOnly,
    onChangeValueInterceptor,
  }: FormInputProps) => {
    const [show, setShow] = React.useState(false);
    const { colorMode } = useColorMode();
  
    if (required) {
      required = `${label ?? placeholder} is required`;
    }
  
    return (
      <Controller
        control={control}
        name={id}
        rules={{
          required,
          pattern: validaionType ? ruleMap[validaionType] : undefined,
          ...rules,
        }}
        render={({ field: { onChange, onBlur, value, ref, ...rest } }) => (
          <Box py={1} w="full">
            <FormControl
              isInvalid={errors[id] || accessValue(errors, `${id}.message`)}
              variant="floating"
              id="first-name"
              isRequired={!!required}
              {...containerStyles}
            >
              <InputGroup size={size} {...groupProps} flexDir={"column"}>
                {leftAddon}
                {label && viewOnly ? (<Text fontSize="xs" >{label}</Text>) : null}
                <Input
                  value={value}
                  onChange={(e) => onChange(onChangeValueInterceptor?.(e) ?? e)}
                  onBlur={onBlur}
                  ref={ref}
                  id={id}
                  placeholder={placeholder ? placeholder : `Enter ${label}`}
                  type={secure ? (show ? "text" : "password") : type}
                  _disabled={{ color: getColor(colorKeys.primaryText, colorMode), bg: getColor(colorKeys.disabledInputBackground, colorMode) }}
                  disabled={viewOnly}
                  {...inputProps}
                  {...rest}
                />
                {label && !viewOnly && (
                  <Label
                    id={id}
                    label={label}
                    required={required}
                    labelProps={labelProps}
                    
                  />
                )}
                {!rightElement ? (
                  secure ? (
                    <InputRightElement mt={accessValue(errors, `${id}.message`) ? "-16px" : "-5px"} h="full" cursor={"pointer"}>
                      <Icon
                        as={show ? APP_ICONS.EYE : APP_ICONS.EYE_OFF}
                        boxSize={5}
                        onClick={() => setShow(!show)}
                        {...iconProps}
                      />
                    </InputRightElement>
                  ) : null
                ) : (
                  rightElement
                )}
                {rightAddon}
                <FormErrorMessage {...messageContainerProps}>
                  {customError || accessValue(errors, `${id}.message`)}
                </FormErrorMessage>
                <FormHelperText {...messageContainerProps}>
                  {feedbackMessage}
                </FormHelperText>
              </InputGroup>
            </FormControl>
          </Box>
        )}
      />
    );
  };
  
  export default FormInput;
  