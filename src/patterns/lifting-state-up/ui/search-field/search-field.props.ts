import type { ComponentPropsWithoutRef } from 'react';

export type TSearchFieldProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'onChange'> & {
  value: string;
  onValueChange: (value: string) => void;
};
