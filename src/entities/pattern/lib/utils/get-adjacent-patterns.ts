import type { TPatternSlug } from '../../model';
import { PATTERNS } from '../../model';

export const getAdjacentPatterns = (slug: TPatternSlug) => {
  const index = PATTERNS.findIndex((pattern) => pattern.slug === slug);

  return { prevPattern: PATTERNS[index - 1], nextPattern: PATTERNS[index + 1] };
};
