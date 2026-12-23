import type { ComponentPropsWithoutRef, Key, ReactNode } from 'react';

export type TListProps<T> = Omit<ComponentPropsWithoutRef<'ul'>, 'children'> & {
  items: readonly T[];
  getKey: (item: T) => Key;
  /** Render prop: как выглядит элемент, решает родитель */
  renderItem: (item: T, index: number) => ReactNode;
};
