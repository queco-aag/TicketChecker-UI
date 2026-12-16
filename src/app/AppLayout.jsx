import { Outlet } from 'react-router-dom';
import { PublicI18nProvider } from '../shared/i18n/PublicI18n';

const AppLayout = () => {
  return (
    <PublicI18nProvider>
      <div className="app-shell">
        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </PublicI18nProvider>
  );
};

export default AppLayout;
