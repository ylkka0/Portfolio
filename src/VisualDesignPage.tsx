import { ArrowUpRight } from 'lucide-react';

const images = import.meta.glob<string>('../Adobe Illustrator.imgs/*.png', { eager: true, query: '?url', import: 'default' });
const works = [
  [
    "Kurssitehtava 1_Lehtipainatus.png",
    "Lehtipainatus"
  ],
  [
    "Kurssitehtava 2_Digietusivu.png",
    "Digitaalinen etusivu"
  ],
  [
    "Kurssitehtava 2_Mobiiliparaati.png",
    "Mobiiliparaati"
  ],
  [
    "Kurssitehtava 2_Juliste.png",
    "Juliste"
  ],
  [
    "Expressiivinen typografia.png",
    "Expressiivinen typografia"
  ],
  [
    "Info & Lehtimainos.png",
    "Info & lehtimainos"
  ],
  [
    "SOITE_koulutus_Mainos.png",
    "Soite - koulutusmainos"
  ],
  [
    "SOITE_koulutus_Mainos_h.png",
    "Soite - koulutusmainos, toinen versio"
  ],
  [
    "mentorimainos.png",
    "Mentorimainos"
  ],
  [
    "Kansi.png",
    "Kansi"
  ],
  [
    "Kansisuunnittelu_1.png",
    "Kansisuunnittelu 1"
  ],
  [
    "Kansisuunnittelu_2.png",
    "Kansisuunnittelu 2"
  ],
  [
    "huippukansi2.png",
    "Kansisuunnittelu"
  ],
  [
    "Joutsen.png",
    "Joutsen"
  ],
  [
    "Leiska.png",
    "Leiska"
  ]
];

export default function VisualDesignPage() {
  return (
    <>
      <div className="container case-back"><a href="./index.html#projektit">← Takaisin projekteihin</a></div>
      <section id="visual-design" className="section case-section">
        <div className="container case-layout masadesk-case visual-design-case">
          <div className="case-intro">
            <h1><span className="project-name" data-project="illustrator">Visual Design <span className="project-name-amp">&amp;</span> <span className="project-name-ui">UI</span></span></h1>
            <p>Kokoelma vektorigrafiikkaa: käyttöliittymää, typografiaa, kansisuunnittelua, mainoksia ja julisteita.</p>
            <p className="case-technologies">Adobe Illustrator · Visual Design · UI</p>
          </div>
          <div className="design-gallery">
            {works.map(([file,title]) => {
              const image = images['../Adobe Illustrator.imgs/' + file];
              if (!image) return null;
              return <figure key={file}>
                <a className="design-gallery-image" href={image} target="_blank" rel="noopener noreferrer" aria-label={title + ' - avaa kuva täysikokoisena'}>
                  <img src={image} alt={title} loading="lazy" decoding="async" />
                </a>
                <figcaption><a href={image} target="_blank" rel="noopener noreferrer">{title}<ArrowUpRight size={15} aria-hidden="true"/></a></figcaption>
              </figure>;
            })}
          </div>
        </div>
      </section>
    </>
  );
}
