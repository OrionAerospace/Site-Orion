import { useEffect, useMemo, useState } from 'react';
import { preloadImages } from '../../utils/preloadImages';
import './Trajetoria.css';

import mascote1Img from '../../assets/mascote/mascote1Img.jpg';
import mascote2Img from '../../assets/mascote/mascote2Img.jpg';
import mascote3Img from '../../assets/mascote/mascote3Img.jpg';
import mascote4Img from '../../assets/mascote/mascote4Img.jpg';
import mascote5Img from '../../assets/mascote/mascote5Img.jpg';
import mascote6Img from '../../assets/mascote/mascote6Img.jpg';
import img2020 from '../../assets/fotosTrajetoria/img2020.png';
import img2021 from '../../assets/fotosTrajetoria/img2021.jpg';
import img2022 from '../../assets/fotosTrajetoria/img2022.jpg';
import img2023 from '../../assets/fotosTrajetoria/img2023.jpg';
import img2024 from '../../assets/fotosTrajetoria/img2024.jpg';
import img2025 from '../../assets/fotosTrajetoria/img2025.png';

const trajetoriaData = [
  { year: '2020', badgeLabel: 'Fundação', title: 'Onde tudo começou', desc: 'Fundação da equipe em maio de 2020 e estreia com o 3º lugar na LASC (virtual) em setembro. Em novembro, garantimos o 4º lugar no CubeDesign - CubeSat (virtual).', mascote: mascote1Img, foto: img2020 },
  { year: '2021', badgeLabel: '1ª Cápsula UP!', title: 'Primeiras conquistas', desc: 'Sob liderança de Calandra Tilpe, conquistamos o 1º lugar em DataScience e 3º em CubeSat. Demos um passo histórico ao nos tornarmos um projeto presencial, celebrado com o lançamento da 1ª Cápsula UP!.', mascote: mascote2Img, foto: img2021 },
  { year: '2022', badgeLabel: 'OrionDays', title: 'Crescendo e impactando', desc: 'Sob a capitania de Bruna Nizer, realizamos a 1ª edição do OrionDays, um evento que uniu ciência, tecnologia e comunidade, e se tornou marca registrada da Orion. Conquistamos também o 2º lugar no CubeDesign - CubeSat.', mascote: mascote3Img, foto: img2022 },
  { year: '2023', badgeLabel: 'Odyssey', badgeClass: 'badge-gold', title: 'Um novo patamar', desc: 'Sob a liderança de Arthur Andrioli, a Orion deu um passo fundamental: a abertura do CNPJ, formalizando o projeto. Lançamos nosso primeiro foguete, o Odyssey, e alcançamos o 9º lugar na categoria 3km da LASC.', mascote: mascote4Img, foto: img2023 },
  { year: '2024', badgeLabel: '2ª Cápsula UP', badgeClass: 'badge-gold', title: 'Novas oportunidades', desc: 'Com Mariana Cabrinha e Isabelle Distler na capitania, lançamos a 2ª Cápsula UP, mostrando nossa evolução técnica. Também realizamos mais uma edição inesquecível do OrionDays, consolidando nosso papel na região e reforçando o impacto do projeto.', mascote: mascote5Img, foto: img2024 },
  { year: '2025', badgeLabel: 'Atual', badgeClass: 'badge-accent', title: 'Foguete não tem ré', desc: 'Sob a capitania de Eduardo de Lima e Djeison Oppelt, seguimos com dedicação e esforço para levar a ciência mais perto da comunidade. Alcançamos a marca do 6º lugar na categoria 3km na LASC.', mascote: mascote6Img, foto: img2025 },
];

export default function Trajetoria() {
  const [activeYear, setActiveYear] = useState('2020');
  const activeItem = useMemo(() => trajetoriaData.find((item) => item.year === activeYear) ?? trajetoriaData[0], [activeYear]);

  useEffect(() => {
    void preloadImages([activeItem.mascote, activeItem.foto]);
  }, [activeItem]);

  const prefetchYearImages = (item) => {
    void preloadImages([item.mascote, item.foto]);
  };

  return (
    <section id="trajetoria" className="section conquistas">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Histórico</span>
          <h2 className="section-title">Nossa trajetória</h2>
          <p className="section-desc">Uma linha do tempo de superação, aprendizagem e voos cada vez mais altos.</p>
        </div>

        <div className="trajetoria-tabs" role="tablist" aria-label="Anos da trajetória">
          {trajetoriaData.map((item) => {
            const isActive = activeYear === item.year;
            return <button key={item.year} id={`trajetoria-tab-${item.year}`} className={`trajetoria-tab ${isActive ? 'active' : ''}`} onPointerEnter={() => prefetchYearImages(item)} onFocus={() => prefetchYearImages(item)} onClick={() => { prefetchYearImages(item); setActiveYear(item.year); }} type="button" role="tab" aria-controls="trajetoria-panel" aria-selected={isActive}>{item.year}</button>;
          })}
        </div>

        <div id="trajetoria-panel" className="trajetoria-content" key={activeItem.year} role="tabpanel" aria-labelledby={`trajetoria-tab-${activeItem.year}`} tabIndex={0}>
          <div className="trajetoria-mascote"><img src={activeItem.mascote} alt={`Mascote da Orion em ${activeItem.year}`} loading="eager" decoding="async" fetchPriority="high" /></div>
          <div className="trajetoria-foto"><img src={activeItem.foto} alt={`Equipe da Orion no ano de ${activeItem.year}`} loading="eager" decoding="async" fetchPriority="high" /></div>
          <div className="timeline-card timeline-card-highlight" aria-live="polite">
            <div className="timeline-card-header"><span className={`timeline-badge ${activeItem.badgeClass ?? ''}`}>{activeItem.badgeLabel}</span></div>
            <h3>{activeItem.title}</h3>
            <p>{activeItem.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
