import type { ButtonHTMLAttributes, ReactNode } from 'react';

import styles from './Button.module.css';

type VariantType = 'primary' | 'secondary' | 'danger' | 'ghost' | 'corner';

type PropsType = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: VariantType;
  children?: ReactNode;
};

export function Button({ variant = 'primary', className, children, ...props }: PropsType) {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${className ?? ''}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
