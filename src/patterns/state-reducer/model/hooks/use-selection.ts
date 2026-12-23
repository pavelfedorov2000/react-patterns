import { useReducer } from 'react';

import { selectionReducer } from '../../lib/reducers';
import type { TSelectionReducer } from '../types';

/** Хук владеет состоянием, а правила его изменения можно подменить */
export const useSelection = (reducer: TSelectionReducer = selectionReducer) => {
  const [selectedIds, dispatch] = useReducer(reducer, []);

  return {
    selectedIds,
    toggle: (id: string) => dispatch({ type: 'toggle', id }),
    clear: () => dispatch({ type: 'clear' }),
  };
};
