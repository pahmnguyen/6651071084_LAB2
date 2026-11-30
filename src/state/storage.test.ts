import { expect, it } from 'vitest';
import { loadPets, savePets, storageKey } from './storage';

it('giữ danh sách rỗng sau khi xóa hết hồ sơ rồi tải lại trang', () => {
  localStorage.removeItem(storageKey);
  expect(loadPets().length).toBeGreaterThanOrEqual(20);
  expect(savePets([])).toBe(true);
  expect(loadPets()).toEqual([]);
  localStorage.removeItem(storageKey);
});
