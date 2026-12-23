import type { ComponentPropsWithoutRef } from 'react';

export type TDemoSectionProps = Omit<ComponentPropsWithoutRef<'section'>, 'title'> & {
  title: string;
};
