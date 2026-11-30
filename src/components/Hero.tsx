import { PawPrint } from 'lucide-react';
import { Link } from 'react-router-dom';
import hero from '../assets/hero.webp';

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="hero-kicker"><span aria-hidden="true" />NHẬN NUÔI THÚ CƯNG</p>
      <h1 id="hero-title">Một mái nhà,<br /><em>một người bạn.</em></h1>
      <p className="hero-summary">Gặp gỡ những chú chó, mèo đang chờ một mái ấm. Biết đâu người bạn nhỏ của bạn đang ở đây.</p>
      <Link to="/#ho-so" className="btn primary"><PawPrint size={18} />Gặp gỡ các bé</Link>
    </div>
    <div className="hero-visual">
      <img src={hero} alt="Chó lông vàng ngồi sát bên một chú mèo đen trắng trong vườn" width="1100" height="733" fetchPriority="high" />
    </div>
  </section>;
}
