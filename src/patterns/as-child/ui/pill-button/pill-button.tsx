import { Slot } from '../slot';
import type { TPillButtonProps } from './pill-button.props';

import { getClassName } from '@shared/lib';

import './pill-button.scss';

export const PillButton = ({ asChild = false, className, ...props }: TPillButtonProps) => {
  const pillClassName = getClassName({ block: 'pill-button', className });

  if (asChild) {
    return <Slot {...props} className={pillClassName} />;
  }

  return <button type="button" {...props} className={pillClassName} />;
};
