import type { ReactNode } from 'react';

import styles from './Badge.module.css';

type BadgeVariant = 'accent' | 'error' | 'neutral';

type PropsType = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

export function Badge({ children, variant = 'accent', className }: PropsType) {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${className ?? ''}`.trim()}>
      {children}
    </span>
  );
}

export default Badge;
