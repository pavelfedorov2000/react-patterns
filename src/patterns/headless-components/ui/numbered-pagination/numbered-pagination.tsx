import { usePagination } from '../../model';
import type { TNumberedPaginationProps } from './numbered-pagination.props';

import { Button, BUTTON_MODS } from '@shared/ui';
import { getClassName } from '@shared/lib';

import './numbered-pagination.scss';

const PAGE_BUTTON_MODS = [BUTTON_MODS.variant.outline, BUTTON_MODS.size.small];

export const NumberedPagination = ({
  pageCount,
  className,
  ...props
}: TNumberedPaginationProps) => {
  const { pages, getPrevProps, getNextProps, getPageProps } = usePagination(pageCount);

  return (
    <nav {...props} className={getClassName({ block: 'numbered-pagination', className })}>
      <Button {...getPrevProps()} mods={PAGE_BUTTON_MODS}>
        ←
      </Button>
      {pages.map((page) => (
        <Button key={page} {...getPageProps(page)} mods={PAGE_BUTTON_MODS}>
          {page}
        </Button>
      ))}
      <Button {...getNextProps()} mods={PAGE_BUTTON_MODS}>
        →
      </Button>
    </nav>
  );
};
