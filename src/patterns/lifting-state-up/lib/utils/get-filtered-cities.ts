import { CITIES } from '../../model';

export const getFilteredCities = (query: string) =>
  CITIES.filter((city) => city.toLowerCase().includes(query.trim().toLowerCase()));
