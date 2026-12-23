import type { RefObject } from 'react';

export type TSelectContext = {
  value: string;
  isOpen: boolean;
  listId: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
  toggle: () => void;
  selectOption: (value: string) => void;
};
