import { PATTERN_DEMOS } from '../../model';
import { PatternSource } from '../pattern-source';
import type { TPatternExampleProps } from './pattern-example.props';

import './pattern-example.scss';

export const PatternExample = ({ slug }: TPatternExampleProps) => {
  const Demo = PATTERN_DEMOS[slug];

  return (
    <div className="pattern-example">
      <section className="pattern-example__section">
        <h2 className="pattern-example__title">Живой пример</h2>
        <div className="pattern-example__demo">
          <Demo />
        </div>
      </section>
      <section className="pattern-example__section">
        <h2 className="pattern-example__title">Код примера</h2>
        <PatternSource slug={slug} />
      </section>
    </div>
  );
};
