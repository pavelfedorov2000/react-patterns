import { useState } from 'react';

import { CityList } from '../city-list';
import { SearchField } from '../search-field';

/** Ближайший общий родитель поля и списка: состояние живёт здесь */
export const LiftingStateUpDemo = () => {
  const [query, setQuery] = useState('');

  return (
    <>
      <SearchField
        aria-label="Поиск города"
        placeholder="Например, Брест"
        value={query}
        onValueChange={setQuery}
      />
      <CityList query={query} />
    </>
  );
};
