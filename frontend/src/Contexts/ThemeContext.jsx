// contexts/ThemeContext.js
import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "cityLight"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
    // Optional: apply to document
    document.documentElement.classList.toggle("dark", theme === "cityDark");
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "cityLight" ? "cityDark" : "cityLight"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
