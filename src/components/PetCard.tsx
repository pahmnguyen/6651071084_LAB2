import { GripVertical, MapPin } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Link } from 'react-router-dom';
import { ageLabel, photoUrl, type Pet } from '../data/pets';

export function Status({ value }: { value: Pet['status'] }) {
  const tone = value === 'Đang làm quen' ? 'warm' : value === 'Đã có nhà' ? 'quiet' : '';
  return <span className={'status ' + tone}><span aria-hidden="true" />{value}</span>;
}

export function PetCard({ pet, sorting, eager }: { pet: Pet; sorting: boolean; eager: boolean }) {
  const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } =
    useSortable({ id: pet.id, disabled: !sorting });
  const style = { transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 2 : undefined };
  const content = <>
    <div className="pet-photo">
      <img src={photoUrl(pet.photo)} alt={pet.photoAlt} loading={eager ? 'eager' : 'lazy'} width="275" height="275" />
      <Status value={pet.status} />
    </div>
    <div className="pet-copy">
      <h3>{pet.name}</h3>
      <p className="pet-meta">{pet.species} · {ageLabel(pet.ageMonths)} · {pet.gender}</p>
      <p className="pet-location"><MapPin size={15} aria-hidden="true" />{pet.location}</p>
    </div>
  </>;
  return <article ref={setNodeRef} style={style} className={'pet-card' + (isDragging ? ' dragging' : '')}>
    {sorting ? <div>{content}</div> : <Link className="card-link" to={'/item/' + pet.id}><span className="sr-only">Xem hồ sơ {pet.name}. </span>{content}</Link>}
    {sorting && <button ref={setActivatorNodeRef} {...attributes} {...listeners}
      className="drag-handle" aria-label={'Di chuyển ' + pet.name}><GripVertical size={20} /></button>}
  </article>;
}
