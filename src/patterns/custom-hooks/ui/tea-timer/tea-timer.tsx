import { useCountdown } from '../../model';

import { Button, BUTTON_MODS } from '@shared/ui';

import './tea-timer.scss';

const BREW_TIME = 5;

export const TeaTimer = () => {
  const { secondsLeft, isRunning, start } = useCountdown(BREW_TIME);

  return (
    <div className="tea-timer">
      <progress
        className="tea-timer__progress"
        aria-label="Осталось заваривать"
        max={BREW_TIME}
        value={secondsLeft}
      />
      <Button mods={[BUTTON_MODS.variant.outline]} disabled={isRunning} onClick={start}>
        Заварить чай
      </Button>
    </div>
  );
};
