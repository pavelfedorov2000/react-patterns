import { useTheme } from '../../model';
import type { TThemedCardProps } from './themed-card.props';

import { getClassName } from '@shared/lib';

import './themed-card.scss';

export const ThemedCard = ({ className, ...props }: TThemedCardProps) => {
  const { theme } = useTheme();

  return (
    <div {...props} className={getClassName({ block: 'themed-card', mods: [theme], className })} />
  );
};
