import { Link, NavLink } from 'react-router-dom';

import { ROUTERS } from '../../routes/routes';
import styles from './Header.module.css';

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  `${styles.link}${isActive ? ` ${styles.active}` : ''}`;

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <h1>
            Rick <span className={styles.logoAccent}>&amp;</span> Morty
          </h1>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink to={ROUTERS.CHARACTERS} end className={getLinkClass}>
            Characters
          </NavLink>
          <NavLink to={ROUTERS.ABOUT} className={getLinkClass}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
