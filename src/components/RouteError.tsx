import { useRouteError, isRouteErrorResponse, Link, useSearchParams } from 'react-router';

export function RouteError() {
  const [searchParams] = useSearchParams();
  const closeUrl = `/catalog?${searchParams.toString()}`;
  let message = 'Something went wrong';
  const error = useRouteError();
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      message = 'Resource not found';
    }
    if (error.status === 400) {
      message = 'Invalid character ID';
    }
    if (error.status === 429) {
      message = 'Too many requests. Please try again later';
    }
  }
  return (
    <>
      <p>{message}</p>,<Link to={closeUrl}>Back to catalog</Link>
    </>
  );
}
