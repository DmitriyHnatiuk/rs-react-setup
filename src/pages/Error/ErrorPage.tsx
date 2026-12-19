import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router-dom';

import { Badge, Button, PageCard } from '../../components';

import styles from './ErrorPage.module.css';

export default function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();

  const message = isRouteErrorResponse(error)
    ? `${error.status}: ${error.statusText || String(error.data ?? '')}`
    : error instanceof Error
      ? error.message
      : null;

  return (
    <section className={styles.page} aria-live="assertive">
      <PageCard variant="error" className={styles.card}>
        <Badge variant="error">Error</Badge>
        <h2 className={styles.title}>{message ?? 'Unknown error'}</h2>
        <div className={styles.actions}>
          <Button className={styles.primaryLink} onClick={() => navigate(-1)}>
            Back
          </Button>
        </div>
      </PageCard>
    </section>
  );
}
