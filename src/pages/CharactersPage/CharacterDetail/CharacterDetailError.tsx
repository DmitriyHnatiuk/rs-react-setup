import { isRouteErrorResponse, Link, useLocation, useRouteError } from 'react-router-dom';

import styles from './CharacterDetail.module.css';

export function CharacterDetailError() {
  const error = useRouteError();
  const location = useLocation();

  const message = isRouteErrorResponse(error)
    ? `${error.status}: ${error.statusText || 'Character not found'}`
    : 'Failed to load character';

  return (
    <aside role="alert" className={styles.topRow}>
      <p>{message}</p>
      <Link
        to={`${location.pathname.split('/').slice(0, 2).join('/')}${location.search ? `/${location.search}` : ''}`}
        className={styles.closeBtn}
      >
        &times;
      </Link>
    </aside>
  );
}
