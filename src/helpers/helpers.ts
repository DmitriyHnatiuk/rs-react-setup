import { CODE_LABELS } from './variables';

export function getWeatherInfo(code: number) {
  return CODE_LABELS[code] ?? { label: `Code ${code}`, icon: '🌡️' };
}

export function formatDateTime(isoString: string) {
  const date = new Date(isoString);

  return date.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
