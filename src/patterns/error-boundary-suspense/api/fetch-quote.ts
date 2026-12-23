const RESPONSE_DELAY_MS = 1000;

type TFetchQuoteParams = {
  isFailing: boolean;
};

/** Имитация запроса, который можно заставить упасть */
export const fetchQuote = ({ isFailing }: TFetchQuoteParams) =>
  new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (isFailing) {
        reject(new Error('Сервер не ответил'));
      } else {
        resolve('Данные загружены');
      }
    }, RESPONSE_DELAY_MS);
  });
