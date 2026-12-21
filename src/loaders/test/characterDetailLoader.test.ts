import type { LoaderFunctionArgs } from 'react-router-dom';

import { fetchCharacter } from '../../api/appApi';

import type { Character } from '../../types/types';
import { characterDetailLoader } from '../characterDetailLoader';

vi.mock('../../api/appApi', () => ({
  fetchCharacter: vi.fn(),
}));

const mockedFetchCharacter = vi.mocked(fetchCharacter);

describe('characterDetailLoader', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches character by route param id and passes AbortSignal', async () => {
    const mockCharacter: Character = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Male',
      origin: { name: 'Earth (C-137)', url: '' },
      location: { name: 'Citadel of Ricks', url: '' },
      image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
      episode: [],
      url: '',
      created: '2017-11-04T18:48:46.250Z',
    };
    mockedFetchCharacter.mockResolvedValueOnce(mockCharacter);

    const request = new Request('http://localhost/characters/1');
    const url = new URL(request.url);

    const args = {
      request,
      url,
      params: { id: '1' },
      pattern: '/characters/:id',
      context: {},
    } as LoaderFunctionArgs;

    const result = await characterDetailLoader(args);

    expect(mockedFetchCharacter).toHaveBeenCalledWith({
      id: '1',
      path: 'character',
      signal: request.signal,
    });
    expect(result).toEqual(mockCharacter);
  });
});
