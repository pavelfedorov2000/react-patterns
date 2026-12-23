import type { TPatternSlug } from '@entities/pattern';
import type { TPatternFile } from '../../model';
import { PATTERN_SOURCES } from '../../model';

import { REG_EXP_PATTERNS } from '@shared/config';

const getIsDemoFile = ({ path }: TPatternFile) => path.endsWith('-demo.tsx');

/** Файлы паттерна: первым идёт пример, за ним остальные по алфавиту */
export const getPatternFiles = (slug: TPatternSlug): TPatternFile[] =>
  Object.entries(PATTERN_SOURCES)
    .flatMap(([fullPath, code]) => {
      const [, fileSlug, path] = fullPath.match(REG_EXP_PATTERNS.patternFilePath) ?? [];

      return fileSlug === slug && path ? [{ path, code }] : [];
    })
    .sort(
      (a, b) => Number(getIsDemoFile(b)) - Number(getIsDemoFile(a)) || a.path.localeCompare(b.path),
    );
