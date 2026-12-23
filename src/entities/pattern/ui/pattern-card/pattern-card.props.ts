import type { ComponentPropsWithoutRef } from 'react';
import type { Link } from 'react-router';

import type { TPattern } from '../../model';

export type TPatternCardProps = Omit<ComponentPropsWithoutRef<typeof Link>, 'to' | 'children'> & {
  pattern: TPattern;
};
