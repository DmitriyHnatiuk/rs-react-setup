import { URL } from '../helpers/variables';
import type { Character, CharactersResponse } from '../types/types';

type FetchCharactersParams = {
  path?: string;
  page?: number;
  search?: string;
  signal?: AbortSignal;
};

export async function fetchCharacters({
  path = '',
  page = 1,
  search = '',
  signal,
}: FetchCharactersParams = {}): Promise<CharactersResponse> {
  const params = new URLSearchParams();
  params.set('page', String(page));

  const trimmedSearch = search.trim();
  if (trimmedSearch) {
    params.set('name', trimmedSearch);
  }

  const response = await fetch(`${URL}${path}/?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Response(response.statusText || 'Failed to fetch characters', {
      status: response.status,
      statusText: response.statusText,
    });
  }

  return (await response.json()) as CharactersResponse;
}

type fetchCharacterTypes = {
  id: string;
  path: string;
  signal?: AbortSignal;
};

export async function fetchCharacter({
  id,
  path,
  signal,
}: fetchCharacterTypes): Promise<Character> {
  const response = await fetch(`${URL}${path}/${id}`, { signal });

  if (!response.ok) {
    throw new Response(response.statusText || 'Character not found', {
      status: response.status,
      statusText: response.statusText,
    });
  }

  return (await response.json()) as Character;
}
