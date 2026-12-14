import ErrorTrigger from '../ErrorBoundary/ErrorTrigger/ErrorTrigger';

import style from './style.module.css';

export default function Header() {
  return (
    <header className={style.header}>
      <h1>Weather Dashboard.</h1>
      <ErrorTrigger />
    </header>
  );
}
