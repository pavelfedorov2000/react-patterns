import { SelectList } from './select-list';
import { SelectOption } from './select-option';
import { SelectRoot } from './select-root';
import { SelectTrigger } from './select-trigger';

/** Dot notation: части доступны как Select.Trigger, Select.List, Select.Option */
export const Select = Object.assign(SelectRoot, {
  Trigger: SelectTrigger,
  List: SelectList,
  Option: SelectOption,
});
