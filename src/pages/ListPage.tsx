import { useState } from 'react';
import { Check, Grip, PawPrint, Plus } from 'lucide-react';
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { rectSortingStrategy, SortableContext, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Hero } from '../components/Hero';
import { Process } from '../components/Process';
import { PetCard } from '../components/PetCard';
import type { Pet } from '../data/pets';

interface Props {
  pets: Pet[];
  onReorder: (source: string, target: string) => void;
  onCreate: () => void;
}

export function ListPage({ pets, onReorder, onCreate }: Props) {
  const [sorting, setSorting] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const petName = (id: string | number) => pets.find(p => p.id === id)?.name ?? 'hồ sơ';
  const sortActive = sorting && pets.length > 1;
  const sortHelp = 'Kéo tay nắm trên ảnh để đổi vị trí. Với bàn phím, dùng Space để chọn, các phím mũi tên để di chuyển, Space để thả hoặc Esc để hủy.';

  return <div className="shell list-page">
    <Hero />
    <section id="ho-so" tabIndex={-1} aria-labelledby="list-title">
      <div className="list-heading"><div>
        <h2 id="list-title">Gặp gỡ các bé</h2><p>{pets.length} hồ sơ thú cưng</p>
      </div>
      {pets.length > 1 && <button className={'btn secondary' + (sortActive ? ' active-sort' : '')}
        aria-pressed={sortActive} onClick={() => setSorting(!sortActive)}>
        {sortActive ? <Check size={17} /> : <Grip size={17} />}{sortActive ? 'Hoàn tất' : 'Sắp xếp'}
      </button>}</div>
      {sortActive && <p className="sort-help">{sortHelp}</p>}
      {pets.length === 0 ? <div className="empty-state"><PawPrint size={32} /><h3>Chưa có hồ sơ thú cưng</h3>
        <p>Tạo hồ sơ đầu tiên để bắt đầu danh sách.</p>
        <button className="btn primary" onClick={onCreate}><Plus size={17} />Thêm hồ sơ</button>
      </div> : <DndContext sensors={sensors} collisionDetection={closestCenter}
        accessibility={{
          screenReaderInstructions: { draggable: sortHelp },
          announcements: {
            onDragStart: ({ active }) => 'Đã nhấc hồ sơ ' + petName(active.id),
            onDragOver: ({ over }) => over ? 'Tại vị trí của ' + petName(over.id) : 'Ngoài danh sách',
            onDragEnd: ({ active, over }) => over ? 'Đã thả ' + petName(active.id) : 'Giữ nguyên vị trí',
            onDragCancel: () => 'Đã hủy di chuyển',
          },
        }}
        onDragEnd={({ active, over }) => {
          if (sortActive && over && active.id !== over.id) onReorder(String(active.id), String(over.id));
        }}>
        <SortableContext items={pets.map(p => p.id)} strategy={rectSortingStrategy}>
          <div className="pet-grid grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4">
            {pets.map((pet, index) => <PetCard key={pet.id} pet={pet} sorting={sortActive} eager={index < 4} />)}
          </div>
        </SortableContext>
      </DndContext>}
    </section>
    <Process />
  </div>;
}
