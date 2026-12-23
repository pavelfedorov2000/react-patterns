import { useEffect, useState } from 'react';

import { fetchUsers } from '../../api';
import type { TUser } from '../../model';
import { UserList } from '../user-list';

/** Container: получает данные и не содержит собственной разметки */
export const UserListContainer = () => {
  const [users, setUsers] = useState<TUser[]>();

  useEffect(() => {
    let isActual = true;

    fetchUsers().then((loadedUsers) => {
      if (isActual) setUsers(loadedUsers);
    });

    return () => {
      isActual = false;
    };
  }, []);

  return <UserList users={users ?? []} isLoading={!users} />;
};
