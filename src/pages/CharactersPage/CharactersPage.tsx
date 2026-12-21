import { Outlet, useLoaderData, useParams } from 'react-router-dom';

import { CharacterCard, Pagination, SearchBar } from '../../components';

import type { CharactersResponse } from '../../types/types';

import styles from './CharactersPage.module.css';

export default function CharactersPage() {
  const data = useLoaderData<CharactersResponse>();
  const { id } = useParams<Record<'id', string>>();

  return (
    <>
      <SearchBar />

      <div className={styles.panels}>
        <div className={styles.panel}>
          {data.results.length > 0 ? (
            <ul className={styles.list}>
              {data.results.map((character) => (
                <li key={character.id}>
                  <CharacterCard
                    id={character.id}
                    image={character.image}
                    name={character.name}
                    species={character.species}
                    status={character.status}
                    isSelected={character.id === Number(id)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p>No characters found.</p>
          )}
        </div>
        {id ? (
          <div className={`${styles.panel} ${styles.detailsPanel}`}>
            <Outlet />
          </div>
        ) : (
          ''
        )}
      </div>
      <Pagination next={data.info.next} prev={data.info.prev} totalPages={data.info.pages} />
    </>
  );
}
