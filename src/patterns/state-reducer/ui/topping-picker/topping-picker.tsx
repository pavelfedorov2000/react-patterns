import { TOPPINGS, useSelection } from '../../model';
import type { TToppingPickerProps } from './topping-picker.props';

import { Button, BUTTON_MODS } from '@shared/ui';

import './topping-picker.scss';

/** О лимите ничего не знает: правила приходят в reducer */
export const ToppingPicker = ({ reducer }: TToppingPickerProps) => {
  const { selectedIds, toggle, clear } = useSelection(reducer);

  return (
    <div className="topping-picker">
      {TOPPINGS.map((topping) => (
        <Button
          key={topping}
          mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}
          aria-pressed={selectedIds.includes(topping)}
          onClick={() => toggle(topping)}
        >
          {topping}
        </Button>
      ))}
      <Button mods={[BUTTON_MODS.size.small]} onClick={clear}>
        Очистить
      </Button>
    </div>
  );
};
