import React, {createContext, useContext, useState} from 'react';
import {useColorScheme} from 'react-native';

// Define the theme colors
const lightTheme = {
  mode: 'light',
  background: '#FAFAFA',
  fontFamily: 'Poppins',
  text: '#000000',
  primary: '#6200EE',
  inputBackground: 'rgba(102, 102, 102, 0.08)',
  placeholderText: '#66666699',
  borderColor: '#C6BCC0',
  cardBackground: '#ffffff',
  cardBorder: '#C6BCC0',
  headerGradient: ['#F0597A', '#982F53'],
  iconColor: '#000000', // ← was #ffffff, changed to black for visibility
  sectionTitle: '#1A1A1A',
  sectionSubText: '#3A3A3A',
  infoCardBackground: '#F2F2F2',
  infoCardIconBg: '#E8D1D5',
  semiText: '#333333',
  subText: '#666666',
  upcoming: '#333333',
  dateNTime: '#666666',
  attachmentModal: '#fff',
  notificationsHeading: '#0D1823',
  highlightedText: '#8f8f90',
  sampleText: '#5A5A5BAD',
  appInfoHeading: '#F0597A',
  noData: '#FCDEE4',
  canceltn: '#e7e4e6',
};

const darkTheme = {
  mode: 'dark',
  background: '#000000',
  text: '#ffffff',
  primary: '#BB86FC',
  inputBackground: '#CCCCCC52',
  placeholderText: '#AAAAAA',
  borderColor: '#C6BCC0',
  cardBackground: '#1E1E1E',
  cardBorder: '#333333',
  headerGradient: ['#3A3A3A', '#1F1F1F'],
  iconColor: '#ffffff',
  sectionTitle: '#ffffff',
  sectionSubText: '#AAAAAA',

  infoCardBackground: '#121212',
  infoCardIconBg: '#2C1D20',
  fontFamily: 'Poppins',
  subText: '#CCCCCC',
  upcoming: '#CCC',
  dateNTime: '#C6BCC0',
  attachmentModal: '#333',

  notificationsHeading: '#FFFFFF',
  highlightedText: '#ccc',
  sampleText: '#fff',
  appInfoHeading: '#F0597A',
  noData: '#3e2027',
  canceltn: '#6e6a6b',
};

// Define the context type
type ThemeContextType = {
  theme: typeof lightTheme;
  toggleTheme: () => void;
  setTheme: (mode: 'light' | 'dark' | 'system') => void;
  isDarkMode: boolean;
};

// Create the context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Create the provider
export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'system'>(
    'system',
  );

  const getTheme = () => {
    if (themeMode === 'light') return lightTheme;
    if (themeMode === 'dark') return darkTheme;
    return systemScheme === 'dark' ? darkTheme : lightTheme;
  };

  const toggleTheme = () => {
    setThemeMode(prevMode => (prevMode === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (mode: 'light' | 'dark' | 'system') => {
    setThemeMode(mode);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: getTheme(),
        toggleTheme,
        setTheme,
        isDarkMode: themeMode === 'dark',
      }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook for easy access to theme
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
