import { useState } from 'react';

import { Rating } from '../rating';

import { Button, BUTTON_MODS } from '@shared/ui';

/** Значение живёт здесь, поэтому его можно показать и сбросить снаружи */
export const ControlledRating = () => {
  const [rating, setRating] = useState(3);

  return (
    <>
      <Rating
        legend={`Оценка фильма: ${rating}`}
        name="film"
        value={rating}
        onValueChange={setRating}
      />
      <Button
        mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}
        onClick={() => setRating(0)}
      >
        Сбросить
      </Button>
    </>
  );
};
