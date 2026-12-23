import type { TUserListProps } from './user-list.props';

/** Presentational: только пропсы и разметка, без запросов и эффектов */
export const UserList = ({ users, isLoading = false }: TUserListProps) => {
  if (isLoading) {
    return <p>Загрузка…</p>;
  }

  if (users.length === 0) {
    return <p>Сотрудников пока нет</p>;
  }

  return (
    <ul>
      {users.map(({ id, name, role }) => (
        <li key={id}>
          {name}, {role}
        </li>
      ))}
    </ul>
  );
};
