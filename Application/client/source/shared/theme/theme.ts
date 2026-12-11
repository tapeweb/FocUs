import { createTheme } from "@mui/material/styles";

const typography = {
  fontFamily: '"Inter", sans-serif',

  h1: {
    fontSize: "2.5rem",
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: "-0.04em",
  },
  h2: {
    fontSize: "2rem",
    fontWeight: 600,
    lineHeight: 1.25,
    letterSpacing: "-0.03em",
  },
  h3: {
    fontSize: "1.5rem",
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: "-0.02em",
  },
  h4: {
    fontSize: "1.25rem",
    fontWeight: 600,
    lineHeight: 1.4,
  },
  h5: {
    fontSize: "1.125rem",
    fontWeight: 500,
    lineHeight: 1.5,
  },
  h6: {
    fontSize: "1rem",
    fontWeight: 600,
    lineHeight: 1.5,
  },
  body1: {
    fontSize: "0.9375rem",
    fontWeight: 400,
    lineHeight: 1.6,
  },
  body2: {
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: 1.5,
  },
  subtitle1: {
    fontSize: "1rem",
    fontWeight: 500,
    lineHeight: 1.5,
  },
  subtitle2: {
    fontSize: "0.875rem",
    fontWeight: 500,
    lineHeight: 1.5,
  },
  button: {
    fontSize: "0.875rem",
    fontWeight: 500,
    textTransform: "none" as const,
  },
  caption: {
    fontSize: "0.75rem",
    fontWeight: 400,
    lineHeight: 1.5,
  },
};

const components = {
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        margin: 0,
        minHeight: "100vh",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      },
      "*": {
        boxSizing: "border-box" as const,
      },
    },
  },
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        padding: "8px 16px",
        boxShadow: "none",
      },
      contained: {
        "&:hover": {
          boxShadow: "none",
        },
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        boxShadow: "none",
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      size: "small" as const,
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: 8,
      },
    },
  },
};

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2563EB",
      dark: "#1D4ED8",
      light: "#DBEAFE",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#FFFFFF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#171717",
      secondary: "#737373",
    },
    divider: "#E5E5E5",
    error: { main: "#DC2626" },
    success: { main: "#16A34A" },
  },
  typography,
  shape: { borderRadius: 8 },
  spacing: 8,
  components,
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#60A5FA",
      dark: "#3B82F6",
      light: "#93C5FD",
      contrastText: "#0F172A",
    },
    background: {
      default: "#111111",
      paper: "#1A1A1A",
    },
    text: {
      primary: "#F5F5F5",
      secondary: "#A3A3A3",
    },
    divider: "#333333",
    error: { main: "#F87171" },
    success: { main: "#4ADE80" },
  },
  typography,
  shape: { borderRadius: 8 },
  spacing: 8,
  components,
});
