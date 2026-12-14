type ParamsType = {
  endpoint: string;
  signal: AbortSignal;
};
export async function apiClient({ endpoint, signal }: ParamsType) {
  const response = await fetch(endpoint, { signal });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  return response.json();
}
