import type { KeyboardEvent } from 'react';

import { KEYS } from '@pavelfedorov/react-shared/constants';

const STEPS: Record<string, number> = { [KEYS.arrowDown]: 1, [KEYS.arrowUp]: -1 };

/** Стрелки вверх и вниз переводят фокус между опциями по кругу */
export const moveOptionFocus = (event: KeyboardEvent<HTMLElement>) => {
  const step = STEPS[event.key];

  if (!step) return;

  event.preventDefault();

  const options = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="option"]')];
  const index = options.findIndex((option) => option === document.activeElement);

  options.at((index + step) % options.length)?.focus();
};
