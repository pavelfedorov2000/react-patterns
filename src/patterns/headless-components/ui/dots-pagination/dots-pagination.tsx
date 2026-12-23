import { usePagination } from '../../model';
import type { TDotsPaginationProps } from './dots-pagination.props';

import { getClassName } from '@shared/lib';

import './dots-pagination.scss';

export const DotsPagination = ({ pageCount, className, ...props }: TDotsPaginationProps) => {
  const { page: activePage, pages, getPageProps } = usePagination(pageCount);

  return (
    <nav {...props} className={getClassName({ block: 'dots-pagination', className })}>
      {pages.map((page) => (
        <button key={page} type="button" className="dots-pagination__dot" {...getPageProps(page)} />
      ))}
      <span className="dots-pagination__text">
        {activePage} из {pageCount}
      </span>
    </nav>
  );
};
