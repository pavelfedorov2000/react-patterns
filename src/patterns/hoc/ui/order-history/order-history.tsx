import { withAuth } from '../../lib';
import type { TOrderHistoryProps } from './order-history.props';

const OrderHistory = ({ orderCount }: TOrderHistoryProps) => <p>Заказов: {orderCount}</p>;

/** HOC вызывается один раз на уровне модуля, а не внутри компонента */
export const ProtectedOrderHistory = withAuth(OrderHistory);
