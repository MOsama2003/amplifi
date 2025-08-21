import { EMAIL_REGEX, PHONE_REGEX, WEBSITE_REGEX } from "./regex";

const FormRules = {
  phoneNumber: {
    value: PHONE_REGEX,
    message: "Phone number must be in a valid format e.g: (281)388-0388",
  },
  email: {
    value: EMAIL_REGEX,
    message: "Invalid email address",
  },
  website: {
    value: WEBSITE_REGEX,
    message: "Invalid website address",
  },
};

export const PasswordRules = {
  password: {
    minLength: {
      value: 8,
      message: "Password must be at least 8 characters long",
    },
    validate: (value) => {
      return (
        [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].every((pattern) =>
          pattern.test(value)
        ) ||
        "Password must include a number, a lowercase letter, an uppercase letter, and a special character"
      );
    },
  },
  confirmPassword: (password) => ({
    validate: (value) => {
      return value === password || "Passwords do not match";
    },
  }),
};

export default FormRules;
