import type { ComponentPropsWithoutRef } from 'react';

export type TSelectTriggerProps = Omit<ComponentPropsWithoutRef<'button'>, 'onClick'>;
