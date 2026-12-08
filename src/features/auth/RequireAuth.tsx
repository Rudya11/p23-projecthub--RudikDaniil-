import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useSession } from './SessionProvider';

export function RequireAuth() {
  const { status } = useSession();
  const location = useLocation();

  if (status === 'checking') {
    return (
      <div className="status-banner" role="status">
        Checking session…
      </div>
    );
  }

  if (status === 'anonymous') {
    const returnTo = `${location.pathname}${location.search}${location.hash}`;
    const search = new URLSearchParams({ returnTo }).toString();
    return <Navigate to={`/login?${search}`} replace />;
  }

  return <Outlet />;
}
