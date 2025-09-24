import React, {createContext, useContext, useState, ReactNode} from 'react';
import {darkTheme, lightTheme, Theme, useCustomTheme} from './Theme';

export interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider = ({children}: {children: ReactNode}) => {
  const initialTheme = useCustomTheme();
  const [theme, setTheme] = useState<Theme>(initialTheme);
  // const [theme, setTheme] = useState(lightTheme);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme.dark ? lightTheme : darkTheme));
  };

  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// export const getTheme = () => {
//   const {theme} = useTheme();
//   return theme;
// };
