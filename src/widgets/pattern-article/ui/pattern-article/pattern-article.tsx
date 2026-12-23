import type { Components } from 'react-markdown';

import { getPatternReadme } from '../../lib';
import { ArticleLink } from '../article-link';
import type { TPatternArticleProps } from './pattern-article.props';

import { Markdown } from '@shared/ui';

/** Заголовок h1 уже есть на странице, поэтому из README он не выводится */
const ARTICLE_COMPONENTS: Components = { a: ArticleLink, h1: () => null };

export const PatternArticle = ({ slug }: TPatternArticleProps) => (
  <Markdown components={ARTICLE_COMPONENTS}>{getPatternReadme(slug)}</Markdown>
);
