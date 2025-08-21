const getColor = (color, colorMode) => {
  if (!colorMode) colorMode = "light";
  return colors[colorMode][color];
};

const colorKeys = {
  primary: "primary",
  background: "background",
  grayHeading: "grayHeading",
  lightGrayText: "lightGrayText",
  primaryButtonFill: "primaryButtonFill",
  primaryButtonFillHover: "primaryButtonFillHover",
  yellowishThemeColor: "yellowishThemeColor",
  ash: "ash",
  darkGray: "darkGray",
  lightGray: "lightGray",
  white: "white",
  lightGrayShade: "lightGrayShade",
  lightOrange: "lightOrange",
  DarkOrange: "DarkOrange",
  primaryButtonFill: "primaryButtonFill",
  gray: "gray",
  red: "red",
  black: "black",
};

const colors = {
  dark: {
    black: "#000000",
    red: "#FF0000",
    ash: "#DFDFDF",
    white: "#ffffff",
    primary: "#04be76",
    background: "#FFFFFF",
    gray: "#272727",
    grayHeading: "#222222",
    lightGrayText: "#555555",
    primaryButtonFill: "#47A7DD",
    primaryButtonFillHover: "#8CC8EA4D",
    yellowishThemeColor: "#CB8C47",
    darkGray: "#444444",
    lightGray: "#909090",
    lightGrayShade: "#CBD5E0",
    lightOrange: "#FFF3E0",
    DarkOrange: "#FFE0B2",
    primaryButtonFill: "#47A7DD",
  },
  light: {
    ash: "#DFDFDF",
    lightGrayShade: "#CBD5E0",
    white: "#ffffff",
    gray: "#272727",
    black: "#000000",
    primary: "#04be76",
    background: "#FFFFFF",
    grayHeading: "#222222",
    lightGrayText: "#555555",
    primaryButtonFill: "#202020",
    primaryButtonFillHover: "#000000",
    yellowishThemeColor: "#CB8C47",
    darkGray: "#444444",
    lightGray: "#909090",
    lightOrange: "#FFF3E0",
    DarkOrange: "#FFE0B2",
    primaryButtonFill: "#47A7DD",
    red: "#FF0000",
  },
};

export { getColor, colors, colorKeys };
