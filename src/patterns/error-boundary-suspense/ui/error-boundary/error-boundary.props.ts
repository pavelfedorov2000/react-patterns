import type { ReactNode } from 'react';

export type TErrorBoundaryProps = {
  children: ReactNode;
  /** Что показать вместо упавшего поддерева */
  renderFallback: (error: Error) => ReactNode;
};

export type TErrorBoundaryState = {
  error: Error | null;
};
