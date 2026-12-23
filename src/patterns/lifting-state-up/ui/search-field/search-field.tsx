import type { TSearchFieldProps } from './search-field.props';

import { getClassName } from '@shared/lib';

import './search-field.scss';

export const SearchField = ({ onValueChange, className, ...props }: TSearchFieldProps) => (
  <input
    {...props}
    type="search"
    className={getClassName({ block: 'search-field', className })}
    onChange={(event) => onValueChange(event.target.value)}
  />
);
