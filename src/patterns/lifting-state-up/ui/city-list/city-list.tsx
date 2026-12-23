import { getFilteredCities } from '../../lib';
import type { TCityListProps } from './city-list.props';

export const CityList = ({ query }: TCityListProps) => {
  const cities = getFilteredCities(query);

  if (cities.length === 0) {
    return <p>Ничего не найдено</p>;
  }

  return (
    <ul>
      {cities.map((city) => (
        <li key={city}>{city}</li>
      ))}
    </ul>
  );
};
