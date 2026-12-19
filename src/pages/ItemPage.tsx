import { Link, useLoaderData, useSearchParams } from 'react-router';
import { itemLoader } from '../loaders/item-loader';

export function ItemPage() {
  const data = useLoaderData<typeof itemLoader>();
  const [searchParams] = useSearchParams();
  const closeUrl = `/catalog/?${searchParams.toString()}`;
  return (
    <>
      <h2>Character Details</h2>
      <Link to={closeUrl}>Close</Link>
      <h3>{data.name}</h3>
      <img src={data.image} alt={data.name} />
      <p>{data.status}</p>
      <p>{data.species}</p>
      <p>{data.gender}</p>
      <p>{data.origin.name}</p>
      <p>{data.location.name}</p>
    </>
  );
}
