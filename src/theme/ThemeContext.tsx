import React, { createContext, useMemo, useState, useEffect } from "react";
import { ThemeProvider, createTheme, CssBaseline, PaletteMode } from "@mui/material";

interface ThemeContextProps {
  mode: PaletteMode;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextProps>({
  mode: "light",
  toggleTheme: () => {},
});

export const ThemeContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<PaletteMode>("light");

  // при загрузке читаем из localStorage
  useEffect(() => {
    const saved = localStorage.getItem("appTheme");
    if (saved === "dark" || saved === "light") setMode(saved);
  }, []);

  const toggleTheme = () => {
    setMode((prev) => {
      const newMode = prev === "light" ? "dark" : "light";
      localStorage.setItem("appTheme", newMode);
      return newMode;
    });
  };

  // динамическая тема MUI
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light"
            ? {
                background: {
                  default: "#f9f8ff",
                  paper: "#ffffff",
                },
                primary: { main: "#5a46c8" },
              }
            : {
                background: {
                  default: "#121212",
                  paper: "#1e1e2f",
                },
                primary: { main: "#9a8fff" },
                text: { primary: "#ffffff", secondary: "#b5b5b5" },
              }),
        },
        typography: {
          fontFamily: "'Inter', sans-serif",
        },
        components: {
          MuiPaper: {
            styleOverrides: {
              root: {
                transition: "background-color 0.3s ease, color 0.3s ease",
              },
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: {
                transition: "background-color 0.3s ease",
              },
            },
          },
        },
      }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};
