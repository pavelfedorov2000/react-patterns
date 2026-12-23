import type { ComponentPropsWithoutRef } from 'react';

export type TNumberedPaginationProps = Omit<ComponentPropsWithoutRef<'nav'>, 'children'> & {
  pageCount: number;
};
