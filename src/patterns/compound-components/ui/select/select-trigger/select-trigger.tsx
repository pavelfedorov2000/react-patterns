import { useSelectContext } from '../../../model';
import type { TSelectTriggerProps } from './select-trigger.props';

import { getClassName } from '@shared/lib';

import './select-trigger.scss';

export const SelectTrigger = ({ className, ...props }: TSelectTriggerProps) => {
  const { isOpen, listId, triggerRef, toggle } = useSelectContext();

  return (
    <button
      {...props}
      ref={triggerRef}
      type="button"
      className={getClassName({ block: 'select-trigger', className })}
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      aria-controls={isOpen ? listId : undefined}
      onClick={toggle}
    />
  );
};
