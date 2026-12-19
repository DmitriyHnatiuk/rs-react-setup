import type { LoaderFunctionArgs, ShouldRevalidateFunctionArgs } from 'react-router-dom';
import { fetchCharacter } from '../api/appApi';

export async function characterDetailLoader({ request, params }: LoaderFunctionArgs) {
  return await fetchCharacter({ id: params.id ?? '', path: 'character', signal: request.signal });
}

export function shouldRevalidateCharacterDetail({
  currentParams,
  nextParams,
  currentUrl,
  nextUrl,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  const isSameId = currentParams.id === nextParams.id;
  const isSamePathname = currentUrl.pathname === nextUrl.pathname;

  if (isSameId && isSamePathname) {
    return false;
  }

  return defaultShouldRevalidate;
}
