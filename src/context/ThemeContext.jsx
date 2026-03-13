// src/context/ThemeContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  // Check if user has theme preference in localStorage
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : false;
  });

  // Toggle theme
  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const newTheme = !prev;
      localStorage.setItem('theme', newTheme ? 'dark' : 'light');
      return newTheme;
    });
  };

  // Theme colors
  const theme = {
    isDarkMode,
    colors: isDarkMode ? {
      background: '#121212',
      surface: '#1e1e1e',
      text: '#ffffff',
      textSecondary: '#b0b0b0',
      border: '#333333',
      accent: '#ff4d4d', // Rangi moja tu ya accent
      accentHover: '#ff3333',
      cardBg: '#1e1e1e',
      inputBg: '#2d2d2d',
      overlay: 'rgba(0,0,0,0.8)',
      success: '#4caf50',
      error: '#f44336'
    } : {
      background: '#f5f5f5',
      surface: '#ffffff',
      text: '#000000',
      textSecondary: '#666666',
      border: '#e0e0e0',
      accent: '#ff4d4d', // Rangi moja tu ya accent
      accentHover: '#ff3333',
      cardBg: '#ffffff',
      inputBg: '#f8f9fa',
      overlay: 'rgba(0,0,0,0.6)',
      success: '#4caf50',
      error: '#f44336'
    }
  };

  return (
    <ThemeContext.Provider value={{ ...theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};