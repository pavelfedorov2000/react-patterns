import type { ComponentPropsWithoutRef } from 'react';
import type { Components } from 'react-markdown';

export type TMarkdownProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  children: string;
  /** Замена стандартных тегов: ссылки, заголовки */
  components?: Components;
};
