import { useState } from 'react';

import { PillButton } from '../pill-button';

import { DemoSection } from '@shared/ui';

export const AsChildDemo = () => {
  const [clickCount, setClickCount] = useState(0);
  const handleClick = () => setClickCount((prev) => prev + 1);

  return (
    <>
      <DemoSection title="Обычная кнопка: в DOM тег button">
        <PillButton onClick={handleClick}>Кнопка</PillButton>
      </DemoSection>
      <DemoSection title="С asChild: в DOM тег a, вид и обработчик те же">
        <PillButton asChild onClick={handleClick}>
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            Документация React
          </a>
        </PillButton>
      </DemoSection>
      <p>Нажатий: {clickCount}</p>
    </>
  );
};
