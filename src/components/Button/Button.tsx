import type { ButtonHTMLAttributes } from 'react';

import styles from './style.module.css';

type VariantType = 'primary' | 'secondary' | 'danger' | 'ghost';

type PropsType = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: VariantType;
};

export function Button({ variant = 'primary', className, ...props }: PropsType) {
  return <button className={`${styles.button} ${styles[variant]} ${className ?? ''}`} {...props} />;
}
