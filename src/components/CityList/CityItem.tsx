import type { ReactNode } from 'react';
import style from './style.module.css';

type PropsType = {
  children?: ReactNode;
};
export function CityItem({ children }: PropsType) {
  return <li className={style.city}>{children}</li>;
}
