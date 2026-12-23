import { useControllableState } from '../../model';
import type { TRatingProps } from './rating.props';

import { getClassName } from '@shared/lib';

import './rating.scss';

const STARS = [1, 2, 3, 4, 5];

export const Rating = ({
  legend,
  name,
  value,
  defaultValue = 0,
  onValueChange,
  className,
  ...props
}: TRatingProps) => {
  const [rating, setRating] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });

  return (
    <fieldset {...props} className={getClassName({ block: 'rating', className })}>
      <legend>{legend}</legend>
      {STARS.map((star) => (
        <label key={star} className="rating__star">
          <input
            className="rating__input"
            type="radio"
            name={name}
            value={star}
            aria-label={`Оценка ${star}`}
            checked={star === rating}
            onChange={() => setRating(star)}
          />
          <span aria-hidden>{star <= rating ? '★' : '☆'}</span>
        </label>
      ))}
    </fieldset>
  );
};
