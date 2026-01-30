import { createTheme } from "@mui/material";


const theme = createTheme({
    palette: {
        primary: {
            main: "#1976d2"
        },
        secondary: {
            main: "#ff4081"
        },
        background: {
            default: "#f4f6f8",
        },
    },
    typography: {
        fontFamily: "'Roboto', sans-serif"
    }
});

export default theme;