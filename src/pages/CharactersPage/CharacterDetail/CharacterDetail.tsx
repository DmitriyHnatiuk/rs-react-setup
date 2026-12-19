import { Link, useLoaderData, useLocation } from 'react-router-dom';

import styles from './CharacterDetail.module.css';

function CreateInfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.infoRow}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
    </div>
  );
}

export default function CharacterDetail() {
  const data = useLoaderData();
  const location = useLocation();

  return (
    <article className={styles.details}>
      <div className={styles.header}>
        <div className={styles.media}>
          <img className={styles.image} src={data.image} alt={data.name} />
        </div>

        <div className={styles.titleBlock}>
          <div className={styles.topRow}>
            <h2 className={styles.name}>{data.name}</h2>

            <Link
              to={`${location.pathname.split('/').slice(0, 2).join('/')}${location.search ? `/${location.search}` : ''}`}
              className={styles.closeBtn}
            >
              &times;
            </Link>
          </div>

          <div className={styles.meta}>
            <span className={styles.status}>{data.status}</span>
            <span className={styles.species}>{data.species}</span>
          </div>
        </div>
      </div>

      <dl className={styles.infoList}>
        <CreateInfoRow label="Gender" value={data.gender} />
        {data.type && <CreateInfoRow label="Type" value={data.type} />}
        <CreateInfoRow label="Origin" value={data.origin.name} />
        <CreateInfoRow label="Last location" value={data.location.name} />
        <CreateInfoRow label="Episodes" value={data.episode.length} />
      </dl>
    </article>
  );
}
