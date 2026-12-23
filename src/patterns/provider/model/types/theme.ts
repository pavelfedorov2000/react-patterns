export type TTheme = 'light' | 'dark';

export type TThemeContext = {
  theme: TTheme;
  toggleTheme: () => void;
};
