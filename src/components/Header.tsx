import { PawPrint, Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function Brand() {
  return <Link to="/" className="brand" aria-label="Nhà có bạn, trang chủ">
    <span className="brand-mark"><PawPrint size={23} strokeWidth={2.4} aria-hidden="true" /></span>
    <span>Nhà có bạn<span className="brand-dot">.</span></span>
  </Link>;
}

export function Header({ onCreate }: { onCreate: () => void }) {
  const { hash } = useLocation();
  return <header className="site-header">
    <div className="shell header-inner">
      <Brand />
      <nav className="main-nav" aria-label="Điều hướng chính">
        <Link className={hash === '#quy-trinh' ? '' : 'current'} to="/">Nhận nuôi</Link>
        <Link className={hash === '#quy-trinh' ? 'current' : ''} to="/#quy-trinh">Quy trình</Link>
      </nav>
      <button className="btn primary header-add" onClick={onCreate}><Plus size={18} />Thêm hồ sơ</button>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="footer"><div className="shell footer-inner">
    <Brand /><p>Đồ án nhận nuôi thú cưng · Dữ liệu minh họa</p>
    <a href="https://pets.vn/nhan-nuoi-thu-cung" rel="noreferrer" target="_blank">Tham khảo Pets.vn</a>
  </div></footer>;
}
