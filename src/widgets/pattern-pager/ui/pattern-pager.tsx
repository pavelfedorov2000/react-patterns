import { Link } from 'react-router';

import { getAdjacentPatterns, getPatternPath } from '@entities/pattern';
import type { TPatternPagerProps } from './pattern-pager.props';

import './pattern-pager.scss';

export const PatternPager = ({ slug }: TPatternPagerProps) => {
  const { prevPattern, nextPattern } = getAdjacentPatterns(slug);

  return (
    <nav className="pattern-pager" aria-label="Соседние паттерны">
      {prevPattern && (
        <Link className="pattern-pager__link" to={getPatternPath(prevPattern.slug)}>
          ← {prevPattern.title}
        </Link>
      )}
      {nextPattern && (
        <Link
          className="pattern-pager__link pattern-pager__link--next"
          to={getPatternPath(nextPattern.slug)}
        >
          {nextPattern.title} →
        </Link>
      )}
    </nav>
  );
};
