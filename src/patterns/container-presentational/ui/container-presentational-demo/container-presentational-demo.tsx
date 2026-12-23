import { useState } from 'react';

import { UserList } from '../user-list';
import { UserListContainer } from '../user-list-container';

import { Button, BUTTON_MODS, DemoSection } from '@shared/ui';

export const ContainerPresentationalDemo = () => {
  const [loadKey, setLoadKey] = useState(0);

  return (
    <>
      <DemoSection title="UserListContainer: данные с «сервера»">
        <UserListContainer key={loadKey} />
        <Button
          mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}
          onClick={() => setLoadKey((prev) => prev + 1)}
        >
          Загрузить заново
        </Button>
      </DemoSection>
      <DemoSection title="UserList без контейнера: данные переданы вручную">
        <UserList users={[{ id: 1, name: 'Тест', role: 'Пример из пропсов' }]} />
      </DemoSection>
      <DemoSection title="UserList без контейнера: пустое состояние">
        <UserList users={[]} />
      </DemoSection>
    </>
  );
};
