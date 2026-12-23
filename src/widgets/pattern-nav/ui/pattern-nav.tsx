import { NavLink } from 'react-router';

import { getPatternPath, getPatternsByGroup, PATTERN_GROUPS } from '@entities/pattern';
import type { TPatternNavProps } from './pattern-nav.props';

import { getClassName } from '@shared/lib';

import './pattern-nav.scss';

export const PatternNav = ({ className, ...props }: TPatternNavProps) => (
  <nav
    aria-label="Паттерны"
    {...props}
    className={getClassName({ block: 'pattern-nav', className })}
  >
    {PATTERN_GROUPS.map(({ id, title }) => (
      <div key={id} className="pattern-nav__group">
        <p className="pattern-nav__title">{title}</p>
        <ul className="pattern-nav__list">
          {getPatternsByGroup(id).map((pattern) => (
            <li key={pattern.slug}>
              <NavLink className="pattern-nav__link" to={getPatternPath(pattern.slug)}>
                {pattern.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
);
