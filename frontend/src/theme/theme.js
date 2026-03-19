import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0D47A1", // azul institucional
    },
    secondary: {
      main: "#00ACC1",
    },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
});

export default theme;