import type { ComponentType } from 'react';

import { AsChildDemo } from '@patterns/as-child';
import { CompoundComponentsDemo } from '@patterns/compound-components';
import { ContainerPresentationalDemo } from '@patterns/container-presentational';
import { ControlledUncontrolledDemo } from '@patterns/controlled-uncontrolled';
import { CustomHooksDemo } from '@patterns/custom-hooks';
import { ErrorBoundarySuspenseDemo } from '@patterns/error-boundary-suspense';
import { HeadlessComponentsDemo } from '@patterns/headless-components';
import { HocDemo } from '@patterns/hoc';
import { LiftingStateUpDemo } from '@patterns/lifting-state-up';
import { PolymorphicComponentDemo } from '@patterns/polymorphic-component';
import { ProviderDemo } from '@patterns/provider';
import { RenderPropsDemo } from '@patterns/render-props';
import { SlotsDemo } from '@patterns/slots';
import { StateReducerDemo } from '@patterns/state-reducer';
import type { TPatternSlug } from '@entities/pattern';

/** Record по всем slug: если у паттерна нет примера, TypeScript покажет ошибку */
export const PATTERN_DEMOS: Record<TPatternSlug, ComponentType> = {
  'custom-hooks': CustomHooksDemo,
  'render-props': RenderPropsDemo,
  hoc: HocDemo,
  'compound-components': CompoundComponentsDemo,
  slots: SlotsDemo,
  'polymorphic-component': PolymorphicComponentDemo,
  'as-child': AsChildDemo,
  'controlled-uncontrolled': ControlledUncontrolledDemo,
  'state-reducer': StateReducerDemo,
  provider: ProviderDemo,
  'lifting-state-up': LiftingStateUpDemo,
  'headless-components': HeadlessComponentsDemo,
  'container-presentational': ContainerPresentationalDemo,
  'error-boundary-suspense': ErrorBoundarySuspenseDemo,
};
