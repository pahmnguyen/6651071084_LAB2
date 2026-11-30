import { BookOpen, Home, MessagesSquare } from 'lucide-react';

const steps = [
  { Icon: BookOpen, name: 'Đọc hồ sơ', text: 'Tìm hiểu tuổi, tính cách và nếp sinh hoạt của bé để xem có phù hợp với gia đình bạn.' },
  { Icon: MessagesSquare, name: 'Gặp mặt làm quen', text: 'Khi nhận nuôi thực tế, hãy hẹn người chăm sóc để gặp bé và trao đổi về thói quen hằng ngày.' },
  { Icon: Home, name: 'Chuẩn bị đón về', text: 'Sắp xếp một góc nghỉ, chuẩn bị đồ dùng và dành thời gian để bé làm quen với nhà mới.' },
];

export function Process() {
  return <section className="process" id="quy-trinh" aria-labelledby="process-title" tabIndex={-1}>
    <h2 id="process-title">Quy trình nhận nuôi</h2>
    <div className="process-grid">{steps.map(({ Icon, name, text }) =>
      <article key={name}><Icon size={23} aria-hidden="true" /><div><h3>{name}</h3><p>{text}</p></div></article>
    )}</div>
  </section>;
}
