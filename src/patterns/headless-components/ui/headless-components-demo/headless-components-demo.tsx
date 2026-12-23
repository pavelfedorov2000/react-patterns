import { DotsPagination } from '../dots-pagination';
import { NumberedPagination } from '../numbered-pagination';

import { DemoSection } from '@shared/ui';

const PAGE_COUNT = 5;

export const HeadlessComponentsDemo = () => (
  <>
    <DemoSection title="Каталог: номера и стрелки">
      <NumberedPagination aria-label="Страницы каталога" pageCount={PAGE_COUNT} />
    </DemoSection>
    <DemoSection title="Галерея: точки, логика та же">
      <DotsPagination aria-label="Слайды галереи" pageCount={PAGE_COUNT} />
    </DemoSection>
  </>
);
