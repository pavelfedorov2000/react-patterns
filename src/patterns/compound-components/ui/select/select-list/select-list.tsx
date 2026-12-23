import { moveOptionFocus } from '../../../lib';
import { useSelectContext } from '../../../model';
import type { TSelectListProps } from './select-list.props';

import { getClassName } from '@shared/lib';

import './select-list.scss';

export const SelectList = ({ className, ...props }: TSelectListProps) => {
  const { isOpen, listId } = useSelectContext();

  if (!isOpen) return null;

  return (
    <div
      {...props}
      id={listId}
      role="listbox"
      className={getClassName({ block: 'select-list', className })}
      onKeyDown={moveOptionFocus}
    />
  );
};
