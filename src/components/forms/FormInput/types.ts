export type FormInputProps = {
    label?: string;
    id: string;
    required?: boolean;
    errors?: any;
    control?: any;
    rules?: any;
    containerStyles?: any;
    type?: string;
    leftAddon?: any;
    rightAddon?: any;
    inputProps?: any;
    secure?: boolean;
    size?: string;
    messageContainerProps?: any;
    labelProps?: any;
    iconProps?: any;
    customError?: any;
    feedbackMessage?: any;
    labelContainerProps?: any;
    groupProps?: any;
    rightElement?: any;
    placeholder?: string;
    validaionType?: "email" | "phone" | "website";
    viewOnly?: boolean;
    onChangeValueInterceptor?: (
      event: React.ChangeEvent<HTMLInputElement>
    ) => React.ChangeEvent<HTMLInputElement>;
  };
  