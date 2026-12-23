import { useCallback, useMemo, useState } from 'react';

import type { TTheme } from '../../model';
import { ThemeContext } from '../../model';
import type { TThemeProviderProps } from './theme-provider.props';

export const ThemeProvider = ({ children }: TThemeProviderProps) => {
  const [theme, setTheme] = useState<TTheme>('light');

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    [],
  );

  // Без useMemo потребители обновлялись бы при каждом рендере провайдера
  const contextValue = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext value={contextValue}>{children}</ThemeContext>;
};
