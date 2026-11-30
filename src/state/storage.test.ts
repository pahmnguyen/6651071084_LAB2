// @vitest-environment node
import { afterEach, expect, it, vi } from 'vitest';
import { loadPets, savePets, storageKey } from './storage';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('giữ danh sách rỗng sau khi xóa hết hồ sơ rồi tải lại trang', () => {
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem(key: string) {
      return data.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      data.set(key, value);
    },
  } satisfies Pick<Storage, 'getItem' | 'setItem'>);

  expect(loadPets().length).toBeGreaterThanOrEqual(20);
  expect(savePets([])).toBe(true);
  expect(data.get(storageKey)).toBe('[]');
  expect(loadPets()).toEqual([]);
});
