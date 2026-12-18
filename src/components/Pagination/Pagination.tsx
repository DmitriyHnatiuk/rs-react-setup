import { Link, useSearchParams } from 'react-router-dom';
import { buildLink } from '../../helpers/helpers';
import { NEXT_BTN, PREV_BTN } from '../../helpers/variables';
import Badge from '../Badge/Badge';
import styles from './Pagination.module.css';

type PaginationProps = {
  prev?: string | null;
  next?: string | null;
  totalPages: number;
};

type PaginationLinkProps = {
  isEnabled: boolean;
  link: string;
  label: string;
};

function PaginationLink({ isEnabled, link, label }: PaginationLinkProps) {
  return isEnabled ? (
    <Link className={styles.link} to={link}>
      {label}
    </Link>
  ) : (
    <span className={`${styles.link} ${styles.disabled}`}>{label}</span>
  );
}

export function Pagination({ prev, next, totalPages }: PaginationProps) {
  const [searchParams] = useSearchParams();

  if (!totalPages) {
    return null;
  }

  const currentPage = Number(searchParams.get('page') ?? 1);
  const search = searchParams.get('name') ?? '';

  return (
    <nav className={styles.container} aria-label="Pagination">
      <PaginationLink
        label={PREV_BTN}
        isEnabled={Boolean(prev)}
        link={buildLink({ search, page: currentPage - 1 })}
      />
      <Badge className={styles.status}>
        Page {currentPage} of {totalPages}
      </Badge>
      <PaginationLink
        label={NEXT_BTN}
        isEnabled={Boolean(next)}
        link={buildLink({ search, page: currentPage + 1 })}
      />
    </nav>
  );
}

export default Pagination;
