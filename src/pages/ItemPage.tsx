import { Link, useLoaderData, useSearchParams } from 'react-router';
import { itemLoader } from '../loaders/item-loader';
import './ItemPage.css';

export function ItemPage() {
  const data = useLoaderData<typeof itemLoader>();
  const [searchParams] = useSearchParams();
  const closeUrl = `/catalog?${searchParams.toString()}`;

  return (
    <div className="character-details">
      <header className="character-details__header">
        <h2 className="character-details__title">Character Details</h2>
        <Link
          to={closeUrl}
          className="character-details__close"
          aria-label="Close character details"
        >
          ×
        </Link>
      </header>
      <img className="character-details__image" src={data.image} alt={data.name} />
      <h3 className="character-details__name">{data.name}</h3>
      <p className="character-details__status">
        <span className={`character-card__dot character-card__dot--${data.status.toLowerCase()}`} />
        {data.status}
      </p>
      <dl className="character-details__info">
        <div className="character-details__row">
          <dt>Species</dt>
          <dd>{data.species}</dd>
        </div>
        <div className="character-details__row">
          <dt>Gender</dt>
          <dd>{data.gender}</dd>
        </div>
        <div className="character-details__row">
          <dt>Origin</dt>
          <dd>{data.origin.name}</dd>
        </div>
        <div className="character-details__row">
          <dt>Location</dt>
          <dd>{data.location.name}</dd>
        </div>
      </dl>
    </div>
  );
}
