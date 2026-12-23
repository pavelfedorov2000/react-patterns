import type { PATTERN_GROUPS, PATTERNS } from '../constants';

export type TPatternGroupId = (typeof PATTERN_GROUPS)[number]['id'];

export type TPattern = (typeof PATTERNS)[number];

export type TPatternSlug = TPattern['slug'];
