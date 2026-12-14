import { renderHook } from '@testing-library/react';
import { useLocalStorage } from '../useLocalStorage';

describe('useLocalStorage', () => {
  const storage = new Map<string, string>();

  beforeEach(() => {
    storage.clear();
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation((k) => storage.get(k) ?? null);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation((k, v) => {
      storage.set(k, v);
    });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation((k) => {
      storage.delete(k);
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('reads missing, valid JSON, and corrupted JSON values', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { result } = renderHook(() => useLocalStorage('test-key'));

    expect(result.current.readValue([])).toEqual([]);

    storage.set('test-key', JSON.stringify(['Palermo']));
    expect(result.current.readValue([])).toEqual(['Palermo']);

    storage.set('test-key', '{broken-json');
    expect(result.current.readValue([])).toEqual([]);
    expect(warnSpy).toHaveBeenCalled();
  });

  it('writes values and removes key on null or empty array', () => {
    const { result } = renderHook(() => useLocalStorage('test-key'));

    result.current.writeValue(['Palermo']);
    expect(storage.get('test-key')).toBe('["Palermo"]');

    result.current.writeValue([]);
    expect(storage.has('test-key')).toBe(false);

    result.current.writeValue(['Rome']);
    result.current.writeValue(null);
    expect(storage.has('test-key')).toBe(false);
  });
});
