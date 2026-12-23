import { Component } from 'react';

import type { TErrorBoundaryProps, TErrorBoundaryState } from './error-boundary.props';

/** Ошибки рендера ловит только класс: хука с такой возможностью в React нет */
export class ErrorBoundary extends Component<TErrorBoundaryProps, TErrorBoundaryState> {
  override state: TErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): TErrorBoundaryState {
    return { error };
  }

  override render() {
    const { children, renderFallback } = this.props;
    const { error } = this.state;

    return error ? renderFallback(error) : children;
  }
}
