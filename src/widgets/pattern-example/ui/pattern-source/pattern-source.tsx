import { useState } from 'react';

import { getPatternFiles } from '../../lib';
import type { TPatternSourceProps } from './pattern-source.props';

import { Button, BUTTON_MODS, CodeBlock } from '@shared/ui';

import './pattern-source.scss';

export const PatternSource = ({ slug }: TPatternSourceProps) => {
  const files = getPatternFiles(slug);
  const [activePath, setActivePath] = useState(files[0]?.path);
  const activeFile = files.find(({ path }) => path === activePath);

  return (
    <div className="pattern-source">
      <ul className="pattern-source__files" aria-label="Файлы примера">
        {files.map(({ path }) => (
          <li key={path}>
            <Button
              className="pattern-source__file"
              mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}
              aria-pressed={path === activePath}
              title={path}
              onClick={() => setActivePath(path)}
            >
              {path.split('/').at(-1)}
            </Button>
          </li>
        ))}
      </ul>
      {activeFile && <CodeBlock code={activeFile.code} language="tsx" />}
    </div>
  );
};
