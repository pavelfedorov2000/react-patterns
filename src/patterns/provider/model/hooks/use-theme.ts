import { useContext } from 'react';

import { ThemeContext } from '../context';

/** Компоненты читают контекст только через этот хук: null проверяется в одном месте */
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme нужно вызывать внутри ThemeProvider');
  }

  return context;
};
