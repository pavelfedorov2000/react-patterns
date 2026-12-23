import { ControlledRating } from '../controlled-rating';
import { UncontrolledRating } from '../uncontrolled-rating';

import { DemoSection } from '@shared/ui';

export const ControlledUncontrolledDemo = () => (
  <>
    <DemoSection title="Controlled: значение хранит родитель">
      <ControlledRating />
    </DemoSection>
    <DemoSection title="Uncontrolled: значение хранит сам Rating">
      <UncontrolledRating />
    </DemoSection>
  </>
);
