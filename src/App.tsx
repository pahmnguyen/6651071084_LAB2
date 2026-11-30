import { useCallback, useEffect, useRef, useState } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Header, Footer } from './components/Header';
import { Modal } from './components/Modal';
import { PetForm } from './components/PetForm';
import { Toast, type Notice } from './components/Toast';
import { DetailPage, MissingPet } from './pages/DetailPage';
import { ListPage } from './pages/ListPage';
import type { Pet, PetDraft } from './data/pets';
import { loadPets, savePets, storageKey } from './state/storage';

type DialogState = { kind: 'create' } | { kind: 'edit' | 'delete'; pet: Pet } | null;

export default function App() {
  const [pets, setPets] = useState(loadPets);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const noticeId = useRef(0);
  const sessionOnly = useRef(false);
  const main = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const closeToast = useCallback(() => setNotice(null), []);
  const openCreate = () => setDialog({ kind: 'create' });

  useEffect(() => {
    const refresh = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        sessionOnly.current = false;
        setPets(loadPets());
      }
    };
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  useEffect(() => {
    const section = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (section) {
      section.scrollIntoView();
      section.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
  }, [location]);

  useEffect(() => {
    const pet = pets.find(p => location.pathname === '/item/' + p.id);
    document.title = (pet?.name ?? 'Nhận nuôi thú cưng') + ' · Nhà có bạn';
  }, [pets, location.pathname]);

  function notify(text: string, warning = false) {
    setNotice({ id: ++noticeId.current, text, warning });
  }
  function currentPets() {
    return sessionOnly.current ? pets : loadPets();
  }
  function commit(next: Pet[], message: string) {
    const saved = savePets(next);
    sessionOnly.current = !saved;
    setPets(next);
    notify(saved ? message : message + ' Trình duyệt chỉ giữ thay đổi trong phiên này.', !saved);
  }
  function saveDraft(draft: PetDraft) {
    const current = currentPets();
    if (dialog?.kind === 'edit') {
      const id = dialog.pet.id;
      if (current.some(p => p.id === id)) {
        commit(current.map(p => p.id === id ? { ...draft, id } : p), 'Đã lưu thay đổi của ' + draft.name + '.');
      } else {
        setPets(current);
        notify('Hồ sơ này đã được xóa ở thẻ khác.', true);
      }
    } else {
      const id = 'be-' + crypto.randomUUID();
      commit([{ ...draft, id }, ...current], 'Đã thêm hồ sơ ' + draft.name + '.');
      navigate('/item/' + id);
    }
    setDialog(null);
  }
  function deleteProfile() {
    if (dialog?.kind !== 'delete') return;
    commit(currentPets().filter(p => p.id !== dialog.pet.id), 'Đã xóa hồ sơ ' + dialog.pet.name + '.');
    setDialog(null);
    navigate('/#ho-so');
  }
  function reorder(source: string, target: string) {
    const current = currentPets();
    const from = current.findIndex(p => p.id === source);
    const to = current.findIndex(p => p.id === target);
    if (from < 0 || to < 0 || from === to) return;
    commit(arrayMove(current, from, to), 'Đã lưu thứ tự hồ sơ.');
  }

  return <>
    <button className="skip" onClick={() => main.current?.focus()}>Đến nội dung chính</button>
    <Header onCreate={openCreate} />
    <main ref={main} id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<ListPage pets={pets} onReorder={reorder} onCreate={openCreate} />} />
        <Route path="/item/:id" element={<DetailPage pets={pets} onEdit={pet => setDialog({ kind: 'edit', pet })}
          onDelete={pet => setDialog({ kind: 'delete', pet })} />} />
        <Route path="*" element={<MissingPet />} />
      </Routes>
    </main>
    <Footer />
    {dialog?.kind === 'delete' && <Modal title={'Xóa hồ sơ ' + dialog.pet.name + '?'} compact onClose={() => setDialog(null)}>
      <p className="confirm-copy">Hồ sơ sẽ được xóa khỏi danh sách trên trình duyệt này.</p>
      <div className="form-actions"><button className="btn secondary" onClick={() => setDialog(null)}>Giữ hồ sơ</button>
        <button className="btn danger" onClick={deleteProfile}>Xóa hồ sơ</button></div>
    </Modal>}
    {(dialog?.kind === 'create' || dialog?.kind === 'edit') &&
      <Modal title={dialog.kind === 'edit' ? 'Sửa hồ sơ thú cưng' : 'Thêm hồ sơ thú cưng'} onClose={() => setDialog(null)}>
        <PetForm existing={dialog.kind === 'edit' ? dialog.pet : undefined} onSave={saveDraft} onClose={() => setDialog(null)} />
      </Modal>}
    <Toast notice={notice} close={closeToast} />
  </>;
}
