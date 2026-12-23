import type { TListProps } from './list.props';

import { getClassName } from '@shared/lib';

import './list.scss';

export const List = <T,>({ items, getKey, renderItem, className, ...props }: TListProps<T>) => {
  if (items.length === 0) {
    return <p>Список пуст</p>;
  }

  return (
    <ul {...props} className={getClassName({ block: 'list', className })}>
      {items.map((item, index) => (
        <li key={getKey(item)}>{renderItem(item, index)}</li>
      ))}
    </ul>
  );
};
