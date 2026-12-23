import { generatePath } from 'react-router';

import type { TPatternSlug } from '../../model';

import { ROUTES } from '@shared/routes';

export const getPatternPath = (slug: TPatternSlug) => generatePath(ROUTES.pattern, { slug });
