import { withAuth } from '../../lib';
import type { TBonusBalanceProps } from './bonus-balance.props';

const BonusBalance = ({ points }: TBonusBalanceProps) => <p>Бонусов на счёте: {points}</p>;

export const ProtectedBonusBalance = withAuth(BonusBalance);
