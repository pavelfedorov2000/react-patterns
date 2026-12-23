import { Suspense, useState } from 'react';

import { fetchQuote } from '../../api';
import { ErrorBoundary } from '../error-boundary';
import { Quote } from '../quote';

import { Button, BUTTON_MODS } from '@shared/ui';

import './error-boundary-suspense-demo.scss';

type TRequest = {
  id: number;
  promise: Promise<string>;
};

export const ErrorBoundarySuspenseDemo = () => {
  const [request, setRequest] = useState<TRequest>();

  // Промис создаётся в обработчике: созданный при рендере был бы новым каждый раз
  const load = (isFailing: boolean) =>
    setRequest((prev) => ({ id: (prev?.id ?? 0) + 1, promise: fetchQuote({ isFailing }) }));

  return (
    <>
      <div className="error-boundary-suspense-demo__actions">
        <Button mods={[BUTTON_MODS.variant.primary]} onClick={() => load(false)}>
          Загрузить
        </Button>
        <Button mods={[BUTTON_MODS.variant.outline]} onClick={() => load(true)}>
          Загрузить с ошибкой
        </Button>
      </div>
      {request && (
        // Новый key сбрасывает пойманную ошибку
        <ErrorBoundary
          key={request.id}
          renderFallback={({ message }) => (
            <p className="error-boundary-suspense-demo__error" role="alert">
              Ошибка: {message}
            </p>
          )}
        >
          <Suspense fallback={<p>Загрузка…</p>}>
            <Quote quotePromise={request.promise} />
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  );
};
