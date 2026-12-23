import type { ElementType } from 'react';

import type { TTextProps } from './text.props';

import { getClassName } from '@shared/lib';

import './text.scss';

export const Text = <TTag extends ElementType = 'p'>({
  as,
  mods,
  className,
  ...props
}: TTextProps<TTag>) => {
  const Component: ElementType = as ?? 'p';

  return <Component {...props} className={getClassName({ block: 'text', mods, className })} />;
};
