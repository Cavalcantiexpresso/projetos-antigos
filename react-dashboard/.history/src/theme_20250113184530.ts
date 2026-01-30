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
        fontFamily: "'Roboto', sans-serif",
        h6: {
            fontWeight: 600,
        },
        body1: {
            fontSize: "1rem",
            lineHeight: "1.5",
        },
    },
    spacting: 4,
});

export default theme;