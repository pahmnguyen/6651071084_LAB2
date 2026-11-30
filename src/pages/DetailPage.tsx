import { Bone, ChevronLeft, Heart, MapPin, PawPrint, Pencil, Trash2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ageLabel, photoUrl, type Pet } from '../data/pets';
import { Status } from '../components/PetCard';

interface Props { pets: Pet[]; onEdit: (p: Pet) => void; onDelete: (p: Pet) => void }

export function MissingPet() {
  return <section className="shell empty-state missing"><PawPrint size={36} />
    <h1>Không tìm thấy hồ sơ</h1><p>Hồ sơ có thể đã được xóa hoặc đường dẫn chưa đúng.</p>
    <Link className="btn primary" to="/">Về danh sách</Link>
  </section>;
}

export function DetailPage({ pets, onEdit, onDelete }: Props) {
  const { id } = useParams();
  const pet = pets.find(p => p.id === id);
  if (!pet) return <MissingPet />;
  const facts = [['Loài', pet.species], ['Giới tính', pet.gender], ['Tuổi', ageLabel(pet.ageMonths)]];
  return <div className="shell detail-page">
    <Link className="back-link" to="/#ho-so"><ChevronLeft size={17} />Danh sách thú cưng</Link>
    <article className="detail-card">
      <div className="detail-photo"><img src={photoUrl(pet.photo)} width="275" height="275" alt={pet.photoAlt} /></div>
      <div className="detail-intro">
        <Status value={pet.status} /><h1>{pet.name}</h1>
        <p className="detail-location"><MapPin size={18} />{pet.location}</p>
        <dl className="facts">{facts.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        <div className="detail-actions">
          <button className="btn primary" onClick={() => onEdit(pet)}><Pencil size={16} />Sửa hồ sơ</button>
          <button className="btn secondary danger-text" onClick={() => onDelete(pet)}><Trash2 size={16} />Xóa hồ sơ</button>
        </div>
      </div>
    </article>
    <div className="story-grid">
      <section><Heart size={23} /><h2>Câu chuyện của {pet.name}</h2><p>{pet.story}</p></section>
      <section><Bone size={23} /><h2>Lưu ý khi chăm sóc</h2><p>{pet.care}</p></section>
    </div>
  </div>;
}
