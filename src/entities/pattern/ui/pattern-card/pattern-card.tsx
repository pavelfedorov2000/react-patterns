import { Link } from 'react-router';

import { getPatternPath } from '../../lib';
import type { TPatternCardProps } from './pattern-card.props';

import { getClassName } from '@shared/lib';

import './pattern-card.scss';

export const PatternCard = ({ pattern, className, ...props }: TPatternCardProps) => (
  <Link
    {...props}
    to={getPatternPath(pattern.slug)}
    className={getClassName({ block: 'pattern-card', className })}
  >
    <h3 className="pattern-card__title">{pattern.title}</h3>
    <p className="pattern-card__description">{pattern.description}</p>
  </Link>
);
