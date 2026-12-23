import { Outlet, ScrollRestoration } from 'react-router';

import { useMediaQuery } from '@pavelfedorov/react-shared/hooks';

import { Header } from '@widgets/header';
import { PatternNav } from '@widgets/pattern-nav';

import { MEDIA_QUERIES } from '@shared/config';

import './main-layout.scss';

export const MainLayout = () => {
  const isDesktop = useMediaQuery(MEDIA_QUERIES.desktop);

  return (
    <>
      <Header />
      <div className="main-layout">
        {isDesktop && <PatternNav className="main-layout__nav" />}
        <main className="main-layout__content">
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </>
  );
};
