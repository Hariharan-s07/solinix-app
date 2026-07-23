import React, { ReactNode } from 'react';
import { ThemeProvider } from './ThemeContext';
import { UserProvider } from './UserContext';
import { SettingsProvider } from './SettingsContext';

export const AppProviders = ({ children }: { children: ReactNode }) => {
  return (
    <ThemeProvider>
      <UserProvider>
        <SettingsProvider>
          {children}
        </SettingsProvider>
      </UserProvider>
    </ThemeProvider>
  );
};

export { useTheme } from './ThemeContext';
export { useUser } from './UserContext';
export { useSettings } from './SettingsContext';
