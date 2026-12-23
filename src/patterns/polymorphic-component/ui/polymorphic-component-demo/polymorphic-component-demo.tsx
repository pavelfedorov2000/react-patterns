import { Link } from 'react-router';

import { Text } from '../text';
import { TEXT_MODS } from '../text';

import { ROUTES } from '@shared/routes';

export const PolymorphicComponentDemo = () => (
  <>
    <Text>Абзац: без as получается тег p</Text>
    <Text as="h3" mods={[TEXT_MODS.size.large]}>
      Заголовок: as=&quot;h3&quot;
    </Text>
    <Text as="a" href="https://react.dev" mods={[TEXT_MODS.color.accent]}>
      Внешняя ссылка: as=&quot;a&quot; и href
    </Text>
    <Text as={Link} to={ROUTES.home} mods={[TEXT_MODS.color.accent]}>
      Ссылка роутера: as={'{Link}'} и to
    </Text>
  </>
);
