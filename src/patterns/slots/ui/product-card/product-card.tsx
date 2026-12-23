import type { TProductCardProps } from './product-card.props';

import { getClassName } from '@shared/lib';

import './product-card.scss';

export const ProductCard = ({
  title,
  price,
  action,
  badge,
  className,
  ...props
}: TProductCardProps) => (
  <article {...props} className={getClassName({ block: 'product-card', className })}>
    <div className="product-card__header">
      <h4>{title}</h4>
      {badge}
    </div>
    {/* Цена есть всегда, поэтому это обычный проп, а не слот */}
    <p>{price} BYN</p>
    {action}
  </article>
);
