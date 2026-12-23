import { useState } from 'react';

import type { TControllableStateParams } from '../types';

/** Позволяет одному компоненту работать в обоих режимах */
export const useControllableState = <T>({
  value,
  defaultValue,
  onChange,
}: TControllableStateParams<T>) => {
  const [innerValue, setInnerValue] = useState(defaultValue);
  const isControlled = value !== undefined;

  const setValue = (nextValue: T) => {
    if (!isControlled) {
      setInnerValue(nextValue);
    }

    onChange?.(nextValue);
  };

  return [isControlled ? value : innerValue, setValue] as const;
};
