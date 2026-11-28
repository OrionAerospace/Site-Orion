import { useEffect, useState } from 'react';
import { FaCode, FaUserGear } from 'react-icons/fa6';
import { CiSearch } from 'react-icons/ci';
import { IoIosPeople, IoIosRocket } from 'react-icons/io';
import { preloadImages } from '../../utils/preloadImages';
import './Areas.css';

import aero1 from '../../assets/fotosAerodinamica/aero1.jpg';
import aero2 from '../../assets/fotosAerodinamica/aero2.jpg';
import aero3 from '../../assets/fotosAerodinamica/aero3.jpg';
import aero4 from '../../assets/fotosAerodinamica/aero4.jpg';
import aero5 from '../../assets/fotosAerodinamica/aero5.jpg';
import ext1 from '../../assets/fotosExtensao/ext1.jpg';
import ext2 from '../../assets/fotosExtensao/ext2.jpg';
import ext3 from '../../assets/fotosExtensao/ext3.jpg';
import ext4 from '../../assets/fotosExtensao/ext4.JPG';
import pesq1 from '../../assets/fotosPesquisa/pesq1.jpg';
import pesq2 from '../../assets/fotosPesquisa/pesq2.jpg';
import pesq3 from '../../assets/fotosPesquisa/pesq3.jpg';
import pesq4 from '../../assets/fotosPesquisa/pesq4.jpg';
import adm1 from '../../assets/fotosAdm/adm1.jpg';
import adm2 from '../../assets/fotosAdm/adm2.JPG';
import adm3 from '../../assets/fotosAdm/adm3.jpg';
import adm4 from '../../assets/fotosAdm/adm4.jpg';
import comp1 from '../../assets/fotosComputacao/comp1.jpg';
import comp2 from '../../assets/fotosComputacao/comp2.jpg';
import comp3 from '../../assets/fotosComputacao/comp3.jpg';

const areas = [
  { id: 'administrativo', title: 'Administrativo', subtitle: 'Comunicação, Financeiro, Eventos, Gente & Gestão e Relações Empresariais', description: 'Garante o funcionamento completo da Orion, administrando desde os recursos e a gestão de pessoas até as questões burocráticas da equipe.', activities: ['Gestão financeira e patrocínios', 'Planejamento administrativo', 'Articulação com instituições e mídia'], images: [adm2, adm3, adm4, adm1], tabIcon: FaUserGear },
  { id: 'aerodinamica', title: 'Aerodinâmica', subtitle: 'Performance e estabilidade em voo', description: 'Esta área é responsável pelo desenvolvimento do nosso minifoguete, sendo dividida em quatro gerências.', activities: ['Estrutura, que projeta o corpo do foguete para assegurar resistência e aerodinâmica', 'Propulsão, encarregada do motor e do desempenho no lançamento', 'Aviônica, que desenvolve a eletrônica e os sistemas de controle de voo', 'Recuperação, que cria e testa os mecanismos para o retorno seguro do foguete'], images: [aero1, aero2, aero3, aero4, aero5], tabIcon: IoIosRocket },
  { id: 'computacao', title: 'Computação', subtitle: 'Software, I.A. e automação', description: 'A Computação atua no desenvolvimento de softwares, simulações e ferramentas digitais da equipe.', activities: ['Soluções com inteligência artificial', 'Divisão em Front-end e Back-end', 'Ferramentas de modelagem e visualização'], images: [comp1, comp2, comp3], tabIcon: FaCode },
  { id: 'extensao', title: 'Extensão', subtitle: 'Engajamento e divulgação comunitária', description: 'Temos como missão compartilhar o saber científico produzido internamente e despertar em crianças e adolescentes a curiosidade pela graduação e pela ciência.', activities: ['Aprendizado inspirador e ao alcance de todos', 'Oficinas hands-on e minicursos', 'Conexão entre pesquisa e público'], images: [ext1, ext2, ext3, ext4], tabIcon: IoIosPeople },
  { id: 'pesquisa', title: 'Pesquisa', subtitle: 'Inovação e conhecimento científico', description: 'Conduzimos pesquisas, análises e experimentos dedicados ao avanço de técnicas e à criação de novos conhecimentos.', activities: ['Astrobiologia', 'Coleta e análise de dados experimentais', 'Energia sustentável'], images: [pesq1, pesq2, pesq3, pesq4], tabIcon: CiSearch },
];

export default function Areas() {
  const [activeAreaId, setActiveAreaId] = useState(areas[0].id);
  const [carousel, setCarousel] = useState({ areaId: areas[0].id, index: 0 });
  const activeArea = areas.find((area) => area.id === activeAreaId) ?? areas[0];
  const currentImageIndex = carousel.areaId === activeAreaId ? carousel.index : 0;

  useEffect(() => {
    const imageCount = activeArea.images.length;
    const nextImageIndex = imageCount > 1 ? (currentImageIndex + 1) % imageCount : currentImageIndex;
    void preloadImages([activeArea.images[currentImageIndex], activeArea.images[nextImageIndex]]);
  }, [activeArea, currentImageIndex]);

  useEffect(() => {
    if (
      activeArea.images.length < 2
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return undefined;

    const interval = window.setInterval(() => {
      setCarousel((previous) => ({
        areaId: activeAreaId,
        index: previous.areaId === activeAreaId ? (previous.index + 1) % activeArea.images.length : 1 % activeArea.images.length,
      }));
    }, 2800);

    return () => window.clearInterval(interval);
  }, [activeArea, activeAreaId]);

  const prefetchAreaImages = (area) => {
    void preloadImages(area.images.slice(0, 2));
  };

  const selectImage = (index) => {
    void preloadImages([activeArea.images[index]]);
    setCarousel({ areaId: activeAreaId, index });
  };

  return (
    <section className="areas section" id="areas">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Áreas técnicas</span>
          <h2 className="section-title">Nossas áreas</h2>
          <p className="section-desc">Cada área é um pilar fundamental para o sucesso de nossas missões. Conheça onde a inovação acontece.</p>
        </div>

        <div className="areas-tabs" role="tablist" aria-label="Áreas técnicas">
          {areas.map((area) => {
            const Icon = area.tabIcon;
            const isActive = activeArea.id === area.id;
            return <button key={area.id} id={`area-tab-${area.id}`} type="button" role="tab" aria-controls="areas-panel" aria-selected={isActive} className={`area-tab ${isActive ? 'active' : ''}`} onPointerEnter={() => prefetchAreaImages(area)} onFocus={() => prefetchAreaImages(area)} onClick={() => { prefetchAreaImages(area); setActiveAreaId(area.id); }}><Icon size={24} aria-hidden="true" /><span className="tab-label">{area.title}</span></button>;
          })}
        </div>

        <div id="areas-panel" className="area-content" role="tabpanel" aria-labelledby={`area-tab-${activeArea.id}`}>
          <div className="area-info">
            <h3 className="upper">{activeArea.title}</h3>
            <p>{activeArea.description}</p>
            <h4>{activeArea.subtitle}</h4>
            <ul className="area-list">{activeArea.activities.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>

          <div className="area-card">
            {activeArea.images.map((image, index) => {
              const isActiveImage = index === currentImageIndex;
              return <img key={image} src={image} alt={`${activeArea.title} ${index + 1}`} loading={isActiveImage ? 'eager' : 'lazy'} decoding="async" fetchPriority={isActiveImage ? 'high' : 'low'} aria-hidden={!isActiveImage} className={`area-image ${isActiveImage ? 'active' : ''}`} />;
            })}
            <div className="area-image-dots" role="group" aria-label="Selecionar imagem">
              {activeArea.images.map((image, index) => <button key={image} type="button" aria-label={`Mostrar imagem ${index + 1}`} aria-pressed={index === currentImageIndex} className={`area-image-dot ${index === currentImageIndex ? 'active' : ''}`} onPointerEnter={() => void preloadImages([image])} onFocus={() => void preloadImages([image])} onClick={() => selectImage(index)} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
