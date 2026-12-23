import { useId, useRef } from 'react';

import { KEYS } from '@pavelfedorov/react-shared/constants';
import { useBooleanState, useClickOutside, useKeyDown } from '@pavelfedorov/react-shared/hooks';

import { SelectContext } from '../../../model';
import type { TSelectProps } from './select-root.props';

import { getClassName } from '@shared/lib';

import './select-root.scss';

/** Хранит состояние и раздаёт его частям через контекст */
export const SelectRoot = ({
  value,
  onValueChange,
  className,
  children,
  ...props
}: TSelectProps) => {
  const [isOpen, { setIsFalse: close, toggleState: toggle }] = useBooleanState();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const closeWithFocus = () => {
    close();
    triggerRef.current?.focus();
  };

  const selectOption = (nextValue: string) => {
    onValueChange(nextValue);
    closeWithFocus();
  };

  useClickOutside(rootRef, close, isOpen);
  useKeyDown(KEYS.escape, closeWithFocus, isOpen);

  return (
    <SelectContext value={{ value, isOpen, listId, triggerRef, toggle, selectOption }}>
      <div {...props} ref={rootRef} className={getClassName({ block: 'select', className })}>
        {children}
      </div>
    </SelectContext>
  );
};
