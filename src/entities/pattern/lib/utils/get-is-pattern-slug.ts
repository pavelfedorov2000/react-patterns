import type { TPatternSlug } from '../../model';
import { getPatternBySlug } from './get-pattern-by-slug';

export const getIsPatternSlug = (slug?: string): slug is TPatternSlug =>
  getPatternBySlug(slug) !== undefined;
