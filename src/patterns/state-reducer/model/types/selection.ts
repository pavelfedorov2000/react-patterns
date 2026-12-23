export type TSelectionState = readonly string[];

export type TSelectionAction = { type: 'toggle'; id: string } | { type: 'clear' };

export type TSelectionReducer = (
  state: TSelectionState,
  action: TSelectionAction,
) => TSelectionState;
