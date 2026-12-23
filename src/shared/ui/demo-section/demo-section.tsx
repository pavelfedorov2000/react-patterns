import type { TDemoSectionProps } from './demo-section.props';

import { getClassName } from '@shared/lib';

import './demo-section.scss';

/** Подписанный блок внутри живого примера */
export const DemoSection = ({ title, className, children, ...props }: TDemoSectionProps) => (
  <section {...props} className={getClassName({ block: 'demo-section', className })}>
    <h3 className="demo-section__title">{title}</h3>
    {children}
  </section>
);
