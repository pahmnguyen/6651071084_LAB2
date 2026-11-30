import seed from './data.json';

export const speciesList = ['Chó', 'Mèo'] as const;
export const genders = ['Đực', 'Cái'] as const;
export const statuses = ['Chờ nhận nuôi', 'Đang làm quen', 'Đã có nhà'] as const;

export interface Pet {
  id: string;
  name: string;
  species: (typeof speciesList)[number];
  gender: (typeof genders)[number];
  ageMonths: number;
  location: string;
  status: (typeof statuses)[number];
  photo: string;
  photoAlt: string;
  story: string;
  care: string;
}

export type PetDraft = Omit<Pet, 'id'>;
const images = import.meta.glob<string>('../assets/pets/*.webp', {
  eager: true, import: 'default', query: '?url',
});

export function photoUrl(photo: string): string {
  return images['../assets/pets/' + photo + '.webp'];
}

export function isPet(value: unknown): value is Pet {
  if (typeof value !== 'object' || value === null) return false;
  const p = value as Record<string, unknown>;
  const strings = ['id', 'name', 'location', 'photo', 'photoAlt', 'story', 'care'];
  return strings.every(key => typeof p[key] === 'string' && (p[key] as string).trim() !== '')
    && speciesList.some(s => s === p.species) && genders.some(s => s === p.gender)
    && statuses.some(s => s === p.status) && typeof p.ageMonths === 'number'
    && Number.isInteger(p.ageMonths) && p.ageMonths > 0 && p.ageMonths <= 360
    && Boolean(photoUrl(String(p.photo)));
}

export const initialPets: Pet[] = seed.map(item => {
  if (!isPet(item)) throw new Error('Hồ sơ mẫu không hợp lệ: ' + item.id);
  return item;
});

export function ageLabel(months: number): string {
  if (months < 12) return months + ' tháng';
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return years + ' tuổi' + (rest ? ' ' + rest + ' tháng' : '');
}
