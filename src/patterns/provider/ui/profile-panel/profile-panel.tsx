import { ThemeButton } from '../theme-button';
import { ThemedCard } from '../themed-card';

/** Промежуточный компонент: о теме не знает и ничего не передаёт дальше */
export const ProfilePanel = () => (
  <ThemedCard>
    <p>Карточка и кнопка берут тему из контекста.</p>
    <ThemeButton />
  </ThemedCard>
);
