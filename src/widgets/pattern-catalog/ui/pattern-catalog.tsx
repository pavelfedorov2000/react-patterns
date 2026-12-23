import { getPatternsByGroup, PATTERN_GROUPS, PatternCard } from '@entities/pattern';

import './pattern-catalog.scss';

export const PatternCatalog = () => (
  <div className="pattern-catalog">
    {PATTERN_GROUPS.map(({ id, title }) => (
      <section key={id} className="pattern-catalog__group">
        <h2 className="pattern-catalog__title">{title}</h2>
        <ul className="pattern-catalog__list">
          {getPatternsByGroup(id).map((pattern) => (
            <li key={pattern.slug} className="pattern-catalog__item">
              <PatternCard pattern={pattern} className="pattern-catalog__card" />
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);
