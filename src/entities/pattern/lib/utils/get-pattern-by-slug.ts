import { PATTERNS } from '../../model';

export const getPatternBySlug = (slug?: string) =>
  PATTERNS.find((pattern) => pattern.slug === slug);
