import type { MouseEvent } from 'react';

import type { TSlotProps } from '../../model';

/** Классы складываются, оба onClick срабатывают, остальное берётся у дочернего элемента */
export const mergeProps = (slotProps: TSlotProps, childProps: TSlotProps): TSlotProps => ({
  ...slotProps,
  ...childProps,
  className: [slotProps.className, childProps.className].filter(Boolean).join(' '),
  onClick: (event: MouseEvent<HTMLElement>) => {
    childProps.onClick?.(event);
    slotProps.onClick?.(event);
  },
});
