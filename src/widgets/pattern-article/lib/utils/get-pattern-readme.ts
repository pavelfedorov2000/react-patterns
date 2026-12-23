import type { TPatternSlug } from '@entities/pattern';
import { PATTERN_READMES } from '../../model';

export const getPatternReadme = (slug: TPatternSlug) =>
  PATTERN_READMES[`/src/patterns/${slug}/README.md`] ?? '';
