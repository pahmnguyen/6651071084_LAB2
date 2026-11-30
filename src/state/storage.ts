import { initialPets, isPet, type Pet } from '../data/pets';

export const storageKey = 'nha-co-ban:6651071084:pets:v1';

export function loadPets(): Pet[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw === null) return initialPets;
    const items: unknown = JSON.parse(raw);
    if (Array.isArray(items) && items.every(isPet) && new Set(items.map(p => p.id)).size === items.length) {
      return items;
    }
  } catch {
    // Dữ liệu hỏng hoặc chế độ duyệt web chặn đọc bộ nhớ.
  }
  return initialPets;
}

export function savePets(pets: Pet[]): boolean {
  try {
    localStorage.setItem(storageKey, JSON.stringify(pets));
    return true;
  } catch {
    return false;
  }
}
