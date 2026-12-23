import { Navigate, useParams } from 'react-router';

import { PatternArticle } from '@widgets/pattern-article';
import { PatternExample } from '@widgets/pattern-example';
import { PatternPager } from '@widgets/pattern-pager';
import { getPatternBySlug } from '@entities/pattern';

import { ROUTES } from '@shared/routes';

import './pattern-page.scss';

export const PatternPage = () => {
  const pattern = getPatternBySlug(useParams().slug);

  if (!pattern) {
    return <Navigate to={ROUTES.notFound} replace />;
  }

  const { slug, title, description } = pattern;

  return (
    <div className="pattern-page">
      <title>{`${title} — React Patterns`}</title>
      <h1 className="pattern-page__title">{title}</h1>
      <p className="pattern-page__description">{description}</p>
      {/* key сбрасывает состояние примера при переходе к другому паттерну */}
      <PatternExample key={slug} slug={slug} />
      <PatternArticle slug={slug} />
      <PatternPager slug={slug} />
    </div>
  );
};
