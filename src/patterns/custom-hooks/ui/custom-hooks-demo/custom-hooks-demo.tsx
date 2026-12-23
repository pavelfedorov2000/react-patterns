import { ResendCodeButton } from '../resend-code-button';
import { TeaTimer } from '../tea-timer';

import { DemoSection } from '@shared/ui';

export const CustomHooksDemo = () => (
  <>
    <DemoSection title="Кнопка с задержкой">
      <ResendCodeButton />
    </DemoSection>
    <DemoSection title="Таймер с прогрессом">
      <TeaTimer />
    </DemoSection>
  </>
);
