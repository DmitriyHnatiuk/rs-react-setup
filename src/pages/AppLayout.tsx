import { Link, Outlet } from 'react-router-dom';

export default function AppLayout() {
  return (
    <>
      <header>
        <nav>
          <Link to="/">
            <h1> Rick & Morty</h1>
          </Link>
          <ul>
            <li>
              <Link to="/characters">Characters</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Outlet />
    </>
  );
}
