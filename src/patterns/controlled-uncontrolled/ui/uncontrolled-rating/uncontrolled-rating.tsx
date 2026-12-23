import { useState } from 'react';
import type { SubmitEvent } from 'react';

import { Rating } from '../rating';

import { Button, BUTTON_MODS } from '@shared/ui';

import './uncontrolled-rating.scss';

/** Родитель не следит за оценкой, а читает её из формы при отправке */
export const UncontrolledRating = () => {
  const [sentRating, setSentRating] = useState<string>();

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSentRating(String(new FormData(event.currentTarget).get('book')));
  };

  return (
    <form className="uncontrolled-rating" onSubmit={handleSubmit}>
      <Rating legend="Оценка книги" name="book" defaultValue={4} />
      <Button type="submit" mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}>
        Отправить
      </Button>
      {sentRating && <p>Отправлено: {sentRating}</p>}
    </form>
  );
};
