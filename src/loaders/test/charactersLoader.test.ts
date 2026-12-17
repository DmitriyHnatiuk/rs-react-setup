import type { LoaderFunctionArgs } from 'react-router-dom';
import { fetchCharacters } from '../../api/appApi';
import type { CharactersResponse } from '../../types/types';
import { charactersLoader } from '../charactersLoader';

vi.mock('../../api/appApi', () => ({
  fetchCharacters: vi.fn(),
}));

const mockedFetchCharacters = vi.mocked(fetchCharacters);

describe('charactersLoader', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('parses page and search query params and passes AbortSignal to fetchCharacters', async () => {
    const mockResponse: CharactersResponse = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [],
    };
    mockedFetchCharacters.mockResolvedValueOnce(mockResponse);

    const request = new Request('http://localhost/characters?page=2&name=rick');
    const url = new URL(request.url);

    const args = {
      request,
      url,
      params: {},
      pattern: 'character',
      context: {},
    } as LoaderFunctionArgs;

    const result = await charactersLoader(args);

    expect(mockedFetchCharacters).toHaveBeenCalledWith({
      page: 2,
      path: 'character',
      search: 'rick',
      signal: request.signal,
    });
    expect(result).toEqual(mockResponse);
  });
});
