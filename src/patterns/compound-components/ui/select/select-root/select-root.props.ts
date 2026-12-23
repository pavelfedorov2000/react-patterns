import type { ComponentPropsWithoutRef } from 'react';

export type TSelectProps = ComponentPropsWithoutRef<'div'> & {
  value: string;
  onValueChange: (value: string) => void;
};
