import type { ComponentPropsWithoutRef } from 'react';

export type TSelectOptionProps = Omit<ComponentPropsWithoutRef<'button'>, 'value' | 'onClick'> & {
  value: string;
};
