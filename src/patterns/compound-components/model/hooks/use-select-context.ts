import { useContext } from 'react';

import { SelectContext } from '../context';

export const useSelectContext = () => {
  const context = useContext(SelectContext);

  if (!context) {
    throw new Error('Части Select должны находиться внутри <Select>');
  }

  return context;
};
