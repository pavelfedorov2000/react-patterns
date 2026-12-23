import type { TPatternGroupId } from '../../model';
import { PATTERNS } from '../../model';

export const getPatternsByGroup = (groupId: TPatternGroupId) =>
  PATTERNS.filter(({ group }) => group === groupId);
