import { Outlet } from 'react-router-dom';

export default function CharactersPage() {
  return (
    <div>
      <p>Characters Page</p>
      <Outlet />
    </div>
  );
}
