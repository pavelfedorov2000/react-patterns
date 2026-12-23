import { cloneElement, isValidElement } from 'react';

import { mergeProps } from '../../lib';
import type { TSlotProps } from '../../model';

/** Своего тега не выводит: отдаёт полученные пропсы единственному дочернему элементу */
export const Slot = ({ children, ...props }: TSlotProps) => {
  if (!isValidElement<TSlotProps>(children)) {
    throw new Error('Slot ожидает ровно один React-элемент');
  }

  return cloneElement(children, mergeProps(props, children.props));
};
