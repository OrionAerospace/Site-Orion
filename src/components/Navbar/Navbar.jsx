import { useEffect, useState } from 'react';
import './Navbar.css';
import logoOrion from '../../assets/logo.png';

const LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#areas', label: 'Áreas' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#processo', label: 'Processo Seletivo' },
];

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  useEffect(() => {
    document.body.style.overflow = menuAberto ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuAberto]);

  useEffect(() => {
    if (!menuAberto) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') fecharMenu();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuAberto]);

  return (
    <nav id="navbar">
      <button
        className={`hamburger-btn ${menuAberto ? 'active' : ''}`}
        onClick={() => setMenuAberto((previous) => !previous)}
        aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuAberto}
        aria-controls="primary-navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className="navbar-logo">
        <img src={logoOrion} alt="Logo Orion Aerospace Design" className="logo-img" />
        <span>ORION</span>
      </div>

      <div
        className={`navbar-overlay ${menuAberto ? 'active' : ''}`}
        onClick={fecharMenu}
        aria-hidden="true"
      ></div>

      <ul id="primary-navigation" className={`navbar-links ${menuAberto ? 'active' : ''}`}>
        {LINKS.map((link, index) => (
          <li
            key={link.href}
            style={{ transitionDelay: menuAberto ? `${index * 0.06 + 0.1}s` : '0s' }}
          >
            <a href={link.href} onClick={fecharMenu}>{link.label}</a>
          </li>
        ))}
      </ul>

    </nav>
  )
}
