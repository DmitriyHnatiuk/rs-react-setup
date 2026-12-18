import { Outlet, useLoaderData } from 'react-router-dom';

import { Pagination, SearchBar } from '../../components';

import type { CharactersResponse } from '../../types/types';

export default function CharactersPage() {
  const data = useLoaderData<CharactersResponse>();

  return (
    <div>
      <SearchBar />

      <div>
        <div>
          {data.results.length > 0 ? (
            <ul>
              {data.results.map((character) => (
                <li key={character.id}>{character.name}</li>
              ))}
            </ul>
          ) : (
            <p>No characters found.</p>
          )}
          <Pagination next={data.info.next} prev={data.info.prev} totalPages={data.info.pages} />
        </div>

        <Outlet />
      </div>
    </div>
  );
}
