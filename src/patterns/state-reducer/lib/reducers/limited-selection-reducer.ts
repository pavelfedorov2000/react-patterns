import { MAX_TOPPINGS } from '../../model/constants';
import type { TSelectionReducer } from '../../model/types';
import { selectionReducer } from './selection-reducer';

/** Своё правило поверх стандартного: лишний выбор не принимается */
export const limitedSelectionReducer: TSelectionReducer = (state, action) => {
  const nextState = selectionReducer(state, action);

  return nextState.length > MAX_TOPPINGS ? state : nextState;
};
