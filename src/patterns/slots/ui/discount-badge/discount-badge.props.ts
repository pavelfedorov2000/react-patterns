import type { ComponentPropsWithoutRef } from 'react';

export type TDiscountBadgeProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  percent: number;
};
