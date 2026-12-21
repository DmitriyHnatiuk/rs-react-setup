import { Link, useLocation } from 'react-router-dom';

import Badge from '../Badge/Badge';

import styles from './CharacterCard.module.css';

type CharacterCardProps = {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
  isSelected?: boolean;
};

export function CharacterCard({
  id,
  name,
  image,
  status,
  species,
  isSelected = false,
}: CharacterCardProps) {
  const location = useLocation();

  return (
    <article className={`${styles.card} ${isSelected ? styles.selected : ''}`}>
      <div className={styles.media}>
        <img className={styles.image} src={image} alt={name} loading="lazy" />
      </div>

      <div className={styles.body}>
        <h2 className={styles.name}>{name}</h2>

        <div className={styles.meta}>
          <Badge className={styles.status}>{status}</Badge>
          <span className={styles.species}>{species}</span>
        </div>

        <Link
          className={`${styles.more} ${isSelected ? styles.active : ''}`}
          to={`${id}/${location.search}`}
          aria-current={isSelected ? 'page' : undefined}
        >
          More
        </Link>
      </div>
    </article>
  );
}

export default CharacterCard;
