import { limitedSelectionReducer } from '../../lib';
import { MAX_TOPPINGS } from '../../model';
import { ToppingPicker } from '../topping-picker';

import { DemoSection } from '@shared/ui';

export const StateReducerDemo = () => (
  <>
    <DemoSection title="Правила по умолчанию: сколько угодно">
      <ToppingPicker />
    </DemoSection>
    <DemoSection title={`Свой reducer: не больше ${MAX_TOPPINGS}`}>
      <ToppingPicker reducer={limitedSelectionReducer} />
    </DemoSection>
  </>
);
