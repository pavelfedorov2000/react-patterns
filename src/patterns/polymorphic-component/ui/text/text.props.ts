import type { ComponentPropsWithoutRef, ElementType } from 'react';

import type { TEXT_MODS } from './text.constants';

type TTextModGroups = typeof TEXT_MODS;

type TTextMod = {
  [Group in keyof TTextModGroups]: TTextModGroups[Group][keyof TTextModGroups[Group]];
}[keyof TTextModGroups];

type TTextOwnProps<TTag extends ElementType> = {
  /** Тег или компонент корневого элемента */
  as?: TTag;
  mods?: readonly TTextMod[];
  className?: string;
};

/** Собственные пропсы и все пропсы выбранного тега: href появится только при as="a" */
export type TTextProps<TTag extends ElementType> = TTextOwnProps<TTag> &
  Omit<ComponentPropsWithoutRef<TTag>, keyof TTextOwnProps<TTag>>;
