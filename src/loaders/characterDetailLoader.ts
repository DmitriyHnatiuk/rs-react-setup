import type { LoaderFunctionArgs } from 'react-router-dom';
import { fetchCharacter } from '../api/appApi';

export async function characterDetailLoader({ request, params }: LoaderFunctionArgs) {
  return await fetchCharacter({ id: params.id ?? '', path: 'character', signal: request.signal });
}
