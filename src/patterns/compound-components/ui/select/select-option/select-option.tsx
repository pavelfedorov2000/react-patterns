import { useSelectContext } from '../../../model';
import type { TSelectOptionProps } from './select-option.props';

import { getClassName } from '@shared/lib';

import './select-option.scss';

/** Сама узнаёт из контекста, выбрана ли она, и сама сообщает о выборе */
export const SelectOption = ({ value, className, ...props }: TSelectOptionProps) => {
  const { value: selectedValue, selectOption } = useSelectContext();
  const isSelected = value === selectedValue;

  return (
    <button
      {...props}
      type="button"
      role="option"
      className={getClassName({ block: 'select-option', className })}
      aria-selected={isSelected}
      // Список только что открылся: фокус сразу на выбранной опции
      autoFocus={isSelected}
      onClick={() => selectOption(value)}
    />
  );
};
