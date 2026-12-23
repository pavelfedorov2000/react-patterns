import { PatternCatalog } from '@widgets/pattern-catalog';

import './home-page.scss';

export const HomePage = () => (
  <div className="home-page">
    <title>React Patterns</title>
    <h1 className="home-page__title">Паттерны React</h1>
    <p className="home-page__text">
      У каждого паттерна есть живой пример, его код и описание: какую задачу он решает, когда
      подходит и когда нет.
    </p>
    <PatternCatalog />
  </div>
);
