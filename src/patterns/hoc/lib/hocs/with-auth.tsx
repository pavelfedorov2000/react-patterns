import type { ComponentType } from 'react';

type TWithAuthProps = {
  isAuthorized: boolean;
};

/** Возвращает компонент, который гостям показывает заглушку вместо содержимого */
export const withAuth = <TProps extends object>(WrappedComponent: ComponentType<TProps>) => {
  const WithAuth = ({ isAuthorized, ...props }: TProps & TWithAuthProps) => {
    if (!isAuthorized) {
      return <p>Войдите, чтобы увидеть этот раздел.</p>;
    }

    // После rest TypeScript не может доказать, что это снова TProps
    return <WrappedComponent {...(props as unknown as TProps)} />;
  };

  // Имя для React DevTools: withAuth(OrderHistory)
  WithAuth.displayName = `withAuth(${WrappedComponent.displayName ?? WrappedComponent.name})`;

  return WithAuth;
};
