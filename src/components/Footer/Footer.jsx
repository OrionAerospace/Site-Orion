import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import OrionLogo from '../../assets/logo.png';
import './Footer.css';

const socials = [
  { icon: FaInstagram, platform: 'Instagram', href: 'https://www.instagram.com/orion.aerospace/', handle: '@orion.aerospace' },
  { icon: FaLinkedin, platform: 'LinkedIn', href: 'https://www.linkedin.com/company/orion-aerospace-design/', handle: 'Orion Aerospace Design' },
  { icon: FaGithub, platform: 'GitHub', href: 'https://github.com/OrionAerospace', handle: 'OrionAerospace' },
  { icon: FaEnvelope, platform: 'E-mail', href: 'mailto:contato@orionaerospace.org', handle: 'contato@orionaerospace.org' },
];

export default function Footer() {
  return (
    <footer className="orion-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="brand-header">
              <img src={OrionLogo} alt="Orion Aerospace Design" className="brand-logo" loading="lazy" decoding="async" />
              <div><h3 className="brand-name">Orion Aerospace Design</h3><p className="brand-institution">UTFPR — Ponta Grossa</p></div>
            </div>
            <p className="brand-desc">Transformando conhecimento em tecnologia aeroespacial através da pesquisa, inovação e projetos desenvolvidos por estudantes da UTFPR-PG.</p>
            <address className="brand-address">
              Av. Monteiro Lobato, s/n - Km 04 - Jardim Carvalho<br />
              Ponta Grossa - PR, 84017-220<br />
              CNPJ: 51.410.356/0001-34
            </address>
          </div>

          <div className="footer-divider-v" aria-hidden="true" />

          <div className="footer-contact-col">
            <p className="contact-label">Redes &amp; contato</p>
            <div className="social-grid">
              {socials.map(({ icon: Icon, platform, href, handle }) => (
                <a key={platform} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className="social-row">
                  <span className="social-icon-wrap"><Icon aria-hidden="true" /></span>
                  <span className="social-info"><span className="social-platform">{platform}</span><span className="social-handle">{handle}</span></span>
                  <span className="social-arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <nav className="footer-nav" aria-label="Navegação do rodapé">
            <a href="#hero">Home</a><span className="nav-dot" aria-hidden="true" /><a href="#sobre">Sobre</a><span className="nav-dot" aria-hidden="true" /><a href="#areas">Áreas</a><span className="nav-dot" aria-hidden="true" /><a href="#trajetoria">Trajetória</a><span className="nav-dot" aria-hidden="true" /><a href="#processo">Processo seletivo</a>
          </nav>
          <p className="footer-copy">© {new Date().getFullYear()} Orion Aerospace Design · Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  );
}
