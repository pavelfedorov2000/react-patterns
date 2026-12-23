import type { ComponentPropsWithoutRef } from 'react';

export type TPillButtonProps = ComponentPropsWithoutRef<'button'> & {
  /** Не выводить <button>, а передать вид и поведение дочернему элементу */
  asChild?: boolean;
};
