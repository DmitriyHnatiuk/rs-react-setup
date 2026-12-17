import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

export default function ErrorPage() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status}: ${error.statusText || error.data}`
    : error instanceof Error
      ? error?.message
      : null;

  return (
    <section>
      <h2>Error: {message ?? 'Unknown error'}</h2>
    </section>
  );
}
