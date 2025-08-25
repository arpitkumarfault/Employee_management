// context/ThemeContext.tsx
"use client";

import React, { createContext, useContext } from "react";
import { theme,ThemeType } from "../src/Thems";

const ThemeContext = createContext<ThemeType>(theme);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
