// src/contexts/ThemeContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    console.log("ThemeProvider rendered");
  const getInitialTheme = () => {
    // Check localStorage for a saved theme, default to 'light' if none found
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  };

  const [theme, setTheme] = useState(getInitialTheme);
  const [themes, setthemes] = useState(['light','dark','dark2'])

  useEffect(() => {
    // Update localStorage and the body's data-theme attribute whenever the theme changes
    localStorage.setItem('theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(themes[Math.floor(Math.random()*3)]);
    console.log(themes[Math.random()*3])
  };

  return (
    <ThemeContext.Provider value={{ theme,themes, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
