import type { ComponentPropsWithoutRef } from 'react';

export type TRatingProps = Omit<
  ComponentPropsWithoutRef<'fieldset'>,
  'children' | 'defaultValue' | 'name'
> & {
  legend: string;
  /** Имя поля в форме */
  name: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
};
