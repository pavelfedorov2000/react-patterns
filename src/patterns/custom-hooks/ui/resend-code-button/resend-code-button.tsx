import { useCountdown } from '../../model';

import { Button, BUTTON_MODS } from '@shared/ui';

const RESEND_DELAY = 10;

export const ResendCodeButton = () => {
  const { secondsLeft, isRunning, start } = useCountdown(RESEND_DELAY);

  return (
    <Button mods={[BUTTON_MODS.variant.primary]} disabled={isRunning} onClick={start}>
      {isRunning ? `Повторить через ${secondsLeft} с` : 'Отправить код'}
    </Button>
  );
};
