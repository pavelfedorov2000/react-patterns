import { useTheme } from '../../model';

import { Button, BUTTON_MODS } from '@shared/ui';

export const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button mods={[BUTTON_MODS.variant.primary]} onClick={toggleTheme}>
      Включить {theme === 'light' ? 'тёмную' : 'светлую'} тему
    </Button>
  );
};
