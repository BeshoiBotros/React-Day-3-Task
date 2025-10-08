import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === "light") return "dark";
      return "light";
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("theme must use inside ThemeProvider only");
  }
};
export type { Theme };
