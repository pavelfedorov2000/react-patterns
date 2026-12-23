import { useState } from 'react';

/**
 * Headless-пагинация: состояние, ограничения и aria-атрибуты без разметки.
 * Функции get…Props возвращают готовые пропсы, их раскладывают на свои кнопки.
 */
export const usePagination = (pageCount: number) => {
  const [page, setPage] = useState(1);

  return {
    page,
    pages: Array.from({ length: pageCount }, (_, index) => index + 1),
    getPrevProps: () => ({
      'aria-label': 'Предыдущая страница',
      disabled: page === 1,
      onClick: () => setPage(page - 1),
    }),
    getNextProps: () => ({
      'aria-label': 'Следующая страница',
      disabled: page === pageCount,
      onClick: () => setPage(page + 1),
    }),
    getPageProps: (targetPage: number) => ({
      'aria-label': `Страница ${targetPage}`,
      'aria-current': targetPage === page ? ('page' as const) : undefined,
      onClick: () => setPage(targetPage),
    }),
  };
};
