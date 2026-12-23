import type { TUser } from '../model';

const RESPONSE_DELAY_MS = 1000;

const USERS: TUser[] = [
  { id: 1, name: 'Анна', role: 'Дизайнер' },
  { id: 2, name: 'Илья', role: 'Разработчик' },
];

/** Имитация запроса к серверу */
export const fetchUsers = () =>
  new Promise<TUser[]>((resolve) => {
    setTimeout(() => resolve(USERS), RESPONSE_DELAY_MS);
  });
