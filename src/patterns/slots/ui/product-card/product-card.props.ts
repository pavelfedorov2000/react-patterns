import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type TProductCardProps = Omit<ComponentPropsWithoutRef<'article'>, 'title' | 'children'> & {
  title: string;
  price: number;
  /** Слот для действия: в каталоге и в избранном оно разное */
  action: ReactNode;
  /** Необязательный слот рядом с названием */
  badge?: ReactNode;
};
