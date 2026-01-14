import { createTheme } from "@mui/material";

export const poeToolTheme = createTheme({
    cssVariables: true,
    typography: {
        fontFamily: 'Roboto, Arial, sans-serif',
    },
    palette: {
        mode: 'dark',
        primary: {
            100: '#271900',
            200: '#412d00',
            300: '#5d4200',
            400: '#795910',
            500: '#957129',
            600: '#b18b40',
            700: '#cea557',
            800: '#ecc06f',
            900: '#ffdea6',
            main: '#ecc06f',
        },
        secondary: {
            100: '#261902',
            200: '#3c2e13',
            300: '#544427',
            400: '#6e5c3c',
            500: '#887453',
            600: '#a38e6b',
            700: '#bea883',
            800: '#dbc39d',
            900: '#f8dfb7',
            main: '#dbc39d',
        }, error: {
            100: '#410002',
            200: '#690005',
            300: '#93000a',
            400: '#ba1a1a',
            500: '#de3730',
            600: '#ff5449',
            700: '#ff897d',
            800: '#ffb4ab',
            900: '#ffdad6',
        }, background: {
            default: '#1e1e1e',
            paper: '#2c2c2c',
        },
        action: {
            active: '#ecc06f',
            hover: '#795910',
        },
        text: {
            primary: '#ecc06f',
            secondary: '#f8dfb7',
            disabled: '#dbc39d',
        },

    },
});