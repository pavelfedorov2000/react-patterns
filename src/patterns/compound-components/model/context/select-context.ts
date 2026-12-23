import { createContext } from 'react';

import type { TSelectContext } from '../types';

export const SelectContext = createContext<TSelectContext | null>(null);
