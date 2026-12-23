import type { TSelectionReducer } from '../../model/types';

/** Поведение по умолчанию: без ограничений */
export const selectionReducer: TSelectionReducer = (state, action) => {
  switch (action.type) {
    case 'toggle':
      return state.includes(action.id)
        ? state.filter((id) => id !== action.id)
        : [...state, action.id];
    case 'clear':
      return [];
  }
};
