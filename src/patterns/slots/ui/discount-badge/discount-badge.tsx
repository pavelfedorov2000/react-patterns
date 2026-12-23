import type { TDiscountBadgeProps } from './discount-badge.props';

import { getClassName } from '@shared/lib';

import './discount-badge.scss';

export const DiscountBadge = ({ percent, className, ...props }: TDiscountBadgeProps) => (
  <span {...props} className={getClassName({ block: 'discount-badge', className })}>
    −{percent}%
  </span>
);
