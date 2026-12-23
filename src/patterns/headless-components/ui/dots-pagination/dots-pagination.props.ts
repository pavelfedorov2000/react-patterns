import type { ComponentPropsWithoutRef } from 'react';

export type TDotsPaginationProps = Omit<ComponentPropsWithoutRef<'nav'>, 'children'> & {
  pageCount: number;
};
