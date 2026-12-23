import { DiscountBadge } from '../discount-badge';
import { ProductCard } from '../product-card';

import { Button, BUTTON_MODS, DemoSection } from '@shared/ui';

export const SlotsDemo = () => (
  <>
    <DemoSection title="Каталог: кнопка покупки и скидка">
      <ProductCard
        title="Рюкзак"
        price={120}
        badge={<DiscountBadge percent={20} />}
        action={<Button mods={[BUTTON_MODS.variant.primary]}>В корзину</Button>}
      />
    </DemoSection>
    <DemoSection title="Избранное: та же карточка, другое действие">
      <ProductCard
        title="Рюкзак"
        price={120}
        action={<Button mods={[BUTTON_MODS.variant.outline]}>Убрать из избранного</Button>}
      />
    </DemoSection>
  </>
);
