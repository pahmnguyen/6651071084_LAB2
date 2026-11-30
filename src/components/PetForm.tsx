import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { genders, initialPets, photoUrl, speciesList, statuses, type Pet, type PetDraft } from '../data/pets';

interface Props { existing?: Pet; onSave: (draft: PetDraft) => void; onClose: () => void }

export function PetForm({ existing, onSave, onClose }: Props) {
  const [species, setSpecies] = useState<Pet['species']>(existing?.species ?? 'Chó');
  const [photo, setPhoto] = useState(existing?.photo ?? initialPets[0].photo);
  const portraits = initialPets.filter(p => p.species === species);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[type=text], textarea')) {
      if (!field.value.trim()) {
        field.setCustomValidity('Vui lòng nhập nội dung cho mục này.');
        field.reportValidity();
        return;
      }
    }
    const values = new FormData(form);
    const read = (key: string) => String(values.get(key) ?? '').trim();
    const selected = portraits.find(p => p.photo === photo) ?? portraits[0];
    onSave({
      name: read('name'), species, gender: genders.find(v => v === read('gender')) ?? genders[0],
      ageMonths: Number(read('age')), location: read('location'),
      status: statuses.find(v => v === read('status')) ?? statuses[0],
      story: read('story'), care: read('care'), photo: selected.photo, photoAlt: selected.photoAlt,
    });
  }

  return <form className="pet-form" onSubmit={submit} onInput={event => {
    const element = event.target;
    if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) element.setCustomValidity('');
  }}>
    <div className="form-grid">
      <label>Tên của bé<input name="name" type="text" maxLength={45} required defaultValue={existing?.name} placeholder="Ví dụ: Bắp" /></label>
      <label>Địa điểm<input name="location" type="text" maxLength={80} required defaultValue={existing?.location} placeholder="Quận, tỉnh hoặc thành phố" /></label>
      <label>Loài<select value={species} onChange={e => {
        const next = speciesList.find(s => s === e.target.value) ?? 'Chó';
        setSpecies(next);
        setPhoto(initialPets.find(p => p.species === next)!.photo);
      }}>{speciesList.map(s => <option key={s}>{s}</option>)}</select></label>
      <label>Giới tính<select name="gender" defaultValue={existing?.gender}>{genders.map(g => <option key={g}>{g}</option>)}</select></label>
      <label>Tuổi (tháng)<input name="age" type="number" min="1" max="360" step="1" required defaultValue={existing?.ageMonths} /></label>
      <label>Trạng thái<select name="status" defaultValue={existing?.status}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
    </div>
    <fieldset className="photo-choices"><legend>Ảnh đại diện</legend>
      <div>{portraits.map(p => <label key={p.photo} className={photo === p.photo ? 'selected' : ''}>
        <input className="sr-only" type="radio" name="portrait" checked={photo === p.photo}
          value={p.photo} onChange={() => setPhoto(p.photo)} aria-label={p.photoAlt} />
        <img src={photoUrl(p.photo)} width="56" height="56" alt={p.photoAlt} />
        {photo === p.photo && <span aria-hidden="true"><Check size={12} /></span>}
      </label>)}</div>
    </fieldset>
    <label>Câu chuyện của bé<textarea name="story" rows={3} maxLength={1200} required defaultValue={existing?.story} /></label>
    <label>Lưu ý khi chăm sóc<textarea name="care" rows={2} maxLength={800} required defaultValue={existing?.care} /></label>
    <div className="form-actions"><button type="button" className="btn secondary" onClick={onClose}>Hủy</button>
      <button type="submit" className="btn primary">{existing ? 'Lưu thay đổi' : 'Tạo hồ sơ'}</button>
    </div>
  </form>;
}
