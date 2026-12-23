import { useBooleanState } from '@pavelfedorov/react-shared/hooks';

import { ProtectedBonusBalance } from '../bonus-balance';
import { ProtectedOrderHistory } from '../order-history';

import { Button, BUTTON_MODS, DemoSection } from '@shared/ui';

export const HocDemo = () => {
  const [isAuthorized, { toggleState: toggleAuth }] = useBooleanState();

  return (
    <>
      <Button mods={[BUTTON_MODS.variant.primary]} onClick={toggleAuth}>
        {isAuthorized ? 'Выйти' : 'Войти'}
      </Button>
      <DemoSection title="withAuth(OrderHistory)">
        <ProtectedOrderHistory isAuthorized={isAuthorized} orderCount={3} />
      </DemoSection>
      <DemoSection title="withAuth(BonusBalance)">
        <ProtectedBonusBalance isAuthorized={isAuthorized} points={150} />
      </DemoSection>
    </>
  );
};
