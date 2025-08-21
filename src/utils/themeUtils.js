import { extendTheme } from "@chakra-ui/react";
import { getItem } from "../services/webApiServices/storageService";
import { useLocation } from "react-router-dom";
import '@fontsource/manrope/400.css';
import '@fontsource/josefin-sans/400.css'

const config = {
    initialColorMode: "light",
    useSystemColorMode: getItem("systemColorMode") || false,
};

const activeLabelStyles = {
    transform: "scale(0.85) translateY(-24px)"
};

const formVariants = {
    variants: {
        floating: {
            container: {
                _focusWithin: {
                    label: {
                        ...activeLabelStyles
                    }
                },
                "input:not(:placeholder-shown) + label, .chakra-select__wrapper + label, textarea:not(:placeholder-shown) ~ label": {
                    ...activeLabelStyles
                },
                "input:not(:focus)::-webkit-input-placeholder": { color: 'transparent' },
                label: {
                    top: 0,
                    left: 0,
                    zIndex: 2,
                    position: "absolute",
                    backgroundColor: "white",
                    h: "20px",
                    rounded: "md",
                    pointerEvents: "none",
                    m: "10px",
                    px: 1,
                    transformOrigin: "left top"
                }
            }
        }
    }
}

const components = {
    Form: formVariants
}

const colors = {
    dark: {
        500: "#000000",
        600: "#000000",
    },
    app: {
        500: '#CB8C47',
        900: '#CB8C47',
    },
}

export const theme = extendTheme({
    config,
    components,
    colors,
    fonts:
    {
        heading: `'Manrope', sans-serif`,
        body: `'Josefin Sans', sans-serif`

    }
});

export const SideBarOpened = (path) => {
    const location = useLocation();
    return !location.pathname.includes(path);
};