import { PRODUCTS, TAGS } from '../../model';
import { List } from '../list';

import { DemoSection } from '@shared/ui';

export const RenderPropsDemo = () => (
  <>
    <DemoSection title="Товары: номер, название и цена">
      <List
        items={PRODUCTS}
        getKey={({ id }) => id}
        renderItem={({ title, price }, index) => (
          <>
            {index + 1}. {title} — <strong>{price} BYN</strong>
          </>
        )}
      />
    </DemoSection>
    <DemoSection title="Теги: тот же List, другая разметка">
      <List items={TAGS} getKey={(tag) => tag} renderItem={(tag) => <code>#{tag}</code>} />
    </DemoSection>
    <DemoSection title="Пустой список: это состояние List берёт на себя">
      <List items={[]} getKey={(item) => item} renderItem={(item) => item} />
    </DemoSection>
  </>
);
