import { Link } from 'react-router';

import { getIsPatternSlug, getPatternPath } from '@entities/pattern';
import type { TArticleLinkProps } from './article-link.props';

import { REG_EXP_PATTERNS } from '@shared/config';

/** Ссылка на README соседнего паттерна на сайте ведёт на его страницу */
export const ArticleLink = ({ href = '', children }: TArticleLinkProps) => {
  const slug = href.match(REG_EXP_PATTERNS.patternReadmeLink)?.[1];

  if (getIsPatternSlug(slug)) {
    return <Link to={getPatternPath(slug)}>{children}</Link>;
  }

  return <a href={href}>{children}</a>;
};
