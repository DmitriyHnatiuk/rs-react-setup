import type { LoaderFunctionArgs } from 'react-router-dom';
import { fetchCharacters } from '../api/appApi';
import type { CharactersResponse } from '../types/types';

export async function charactersLoader({
  request,
  url,
}: LoaderFunctionArgs): Promise<CharactersResponse> {
  const { searchParams } = url;

  const rawPage = Number(searchParams.get('page') ?? '1');

  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const search = (searchParams.get('name') ?? searchParams.get('search') ?? '').trim();

  return await fetchCharacters({ path: 'character', page, search, signal: request.signal });
}
