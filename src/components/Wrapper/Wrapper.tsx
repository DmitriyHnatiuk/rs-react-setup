import type { ReactNode } from 'react';

import style from './style.module.css';

type WrapperProps = {
  children: ReactNode;
  className?: string;
};

export function Wrapper({ children, className }: WrapperProps) {
  const classes = `${style.wrapper} ${className ?? ''}`;

  return <div className={classes}>{children}</div>;
}
