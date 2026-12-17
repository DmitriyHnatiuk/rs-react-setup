import type { ReactNode } from 'react';

import styles from './PageCard.module.css';

type CardVariant = 'default' | 'error';

type PropsType = {
  children: ReactNode;
  variant?: CardVariant;
  className?: string;
};

export function PageCard({ children, variant = 'default', className }: PropsType) {
  return (
    <div className={`${styles.card} ${styles[variant]} ${className ?? ''}`.trim()}>{children}</div>
  );
}

export default PageCard;
