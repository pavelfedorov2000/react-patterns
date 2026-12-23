import { ProfilePanel } from '../profile-panel';
import { ThemeProvider } from '../theme-provider';

export const ProviderDemo = () => (
  <ThemeProvider>
    <ProfilePanel />
  </ThemeProvider>
);
