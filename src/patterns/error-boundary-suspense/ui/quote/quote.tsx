import { use } from 'react';

import type { TQuoteProps } from './quote.props';

/** Описывает только успешный случай: загрузку и ошибку обработают обёртки */
export const Quote = ({ quotePromise }: TQuoteProps) => <p>✅ {use(quotePromise)}</p>;
