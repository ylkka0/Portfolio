import { ArrowUpRight, FileText } from 'lucide-react';

const soiteImages = import.meta.glob<string>('./images/soite-*.webp', { eager: true, query: '?url', import: 'default' });
const soiteLinkImages: Record<string, string> = {
  'Tukea digiasiointiin - Figma-prototyyppi': './images/soite-digiasiointi.webp',
  'Integrointi - Figma-prototyyppi': './images/soite-integrointi.webp',
  'Verkkosivutoteutus': './images/soite-verkkosivu.webp',
  'Kyselytutkimus': './images/soite-kysely.webp',
};

const cases = {
  "soite": {
    "title": "Soite - Tukea digiasiointiin",
    "color": "soite",
    "intro": "Keski-Pohjanmaan hyvinvointialueen ikääntyneille suunnatun digiasioinnin tukipalvelun prototyyppi ja verkkosivusto.",
    "tech": "WordPress · Figma · UI/UX · Palvelumuotoilu · Saavutettavuus · Käyttäjätestaus",
    "sections": [
      [
        "Projektin tavoite",
        "Asiakaslähtöinen ja saavutettava tietopaketti digitaaliseen asiointiin ja palveluiden käyttöön. Tavoitteena oli edistää digipalveluiden käyttöä ikääntyneiden keskuudessa."
      ],
      [
        "01 / Digiasioinnin tuki",
        "Tukea digiasiointiin -sivuston suunnittelu ja prototypointi. Figma-prototyyppi on optimoitu tablet-näkymään."
      ],
      [
        "02 / Palveluiden integrointi",
        "Ulkoistettujen palveluiden integroinnin suunnittelu white label -ratkaisuna. Erillinen Figma-prototyyppi havainnollistaa integraatiota."
      ]
    ],
    "links": [
      [
        "Tukea digiasiointiin - Figma-prototyyppi",
        "https://www.figma.com/proto/ouxr4ZJgPXTLJzoYnh4da6/Digituki?node-id=4-5&t=CSm8PA1ICojNyj8w-1&scaling=contain&content-scaling=fixed&page-id=0%3A1"
      ],
      [
        "Integrointi - Figma-prototyyppi",
        "https://www.figma.com/proto/hIA708s4iNAphiygftYidF/Integrointi?node-id=1-7&p=f&t=erJaLX7pGuWDPhZI-1&scaling=contain&content-scaling=fixed&page-id=1%3A4"
      ],
      [
        "Verkkosivutoteutus",
        "http://www.haagahelia.www66.zoner-asiakas.fi/matti.yli-hukka/"
      ],
      [
        "Kyselytutkimus",
        "https://forms.gle/w7zsg5mbGomfjQz9A"
      ]
    ],
    "images": [
      [
        "Digisoite",
        "https://github.com/user-attachments/assets/a9aced46-303d-44be-9c2f-c180c58654f0"
      ]
    ],
    "note": "Figma-prototyyppiä kannattaa tarkastella Fill Screen -asetuksella."
  },
  "taidekupla": {
    "title": "Taidekupla",
    "color": "taide",
    "intro": "Kolmen hengen tiimissä kehitetty algoritmeihin nojautuva WordPress-pohjainen taideyhteisö.",
    "tech": "WordPress · SEO · Analytiikka · WPForms · Palvelumuotoilu",
    "sections": [
      [
        "Projektin tavoite",
        "Taideyhteisön kehittäminen käyttäjäymmärryksen ja palvelumuotoilun pohjalta."
      ],
      [
        "01 / Palvelumuotoilu",
        "Asiakasymmärrys, pivotointi, markkinointi, testaus ja palvelun iteratiivinen kehittäminen."
      ],
      [
        "02 / Tekninen toteutus",
        "WordPress-verkkosivusto, hakukoneoptimointi, analytiikka, WPForms-lomakkeet ja dynaaminen kartta."
      ]
    ],
    "links": [
      [
        "Avaa Taidekupla.fi",
        "https://www.taidekupla.fi/"
      ]
    ],
    "images": [
      [
        "Näkymä 1",
        "https://github.com/user-attachments/assets/322ee75e-afb3-4a62-ab62-b17da68679b7"
      ],
      [
        "Näkymä 2",
        "https://github.com/user-attachments/assets/3eaac8b4-979e-4160-b229-4ac4b8439e6a"
      ],
      [
        "Näkymä 3",
        "https://github.com/user-attachments/assets/80ad526a-2148-45c1-9698-a5e9c63261b9"
      ],
      [
        "Profiilinäkymä",
        "https://github.com/user-attachments/assets/cf2fc2a8-a875-4eed-a81d-bd5f14c08d5b"
      ]
    ],
    "note": ""
  },
  "fishing-bot": {
    "title": "WoW Forever - Fishing Bot",
    "color": "fishing",
    "intro": "Pythonilla toteutettu henkilökohtainen työpöytäsovellus kalastuksen automatisointiin.",
    "tech": "Python · GUI · Tapahtumapohjainen ohjelmointi · Automaatio",
    "sections": [
      [
        "Projektin tavoite",
        "Työpöytäautomaation, tapahtumapohjaisen ohjelmoinnin ja käyttäjän säädettävissä olevan Python-sovelluksen kehittäminen."
      ],
      [
        "01 / Tapahtumantunnistus",
        "Äänipohjainen tapahtumantunnistus ja automaatiologiikka osana reaaliaikaista työnkulkua."
      ],
      [
        "02 / Käyttöliittymä ja asetukset",
        "Suomenkielinen graafinen käyttöliittymä, säädettävät reagointiviiveet, ajoituslogiikka ja automaatioasetukset."
      ]
    ],
    "links": [
      [
        "Projektin dokumentaatio",
        "https://github.com/ylkka0/Portfolio/blob/main/WoW-Forever-Fishing-Bot.md"
      ],
      [
        "GitHub-julkaisu",
        "https://github.com/ylkka0/Portfolio/releases/latest"
      ]
    ],
    "images": [
      [
        "Fishing Bot - käyttöliittymä",
        "https://github.com/user-attachments/assets/fa995d8b-78b1-4c7a-bb48-ed17cbe74607"
      ]
    ],
    "note": ""
  },
  "pilkki-1999": {
    "title": "PILKKI 1999",
    "color": "pilkki",
    "intro": "Itsenäisesti Unitylla toteutettu fysiikkapainotteinen 2D-kalastuspeli moninpelituella.",
    "tech": "Unity · C# · Game Design",
    "sections": [
      [
        "Projektin tavoite",
        "Suomalaisia kalastuspeliperinteitä kunnioittava 2D-peli, jossa fysiikka on keskeinen osa pelattavuutta."
      ],
      [
        "01 / Pelimekaniikka",
        "Fysiikkapainotteinen kalastus ja 2D-pelimaailma Unity-pelimoottorilla."
      ],
      [
        "02 / Moninpeli ja julkaisu",
        "Yksilöprojektina toteutettuun peliin sisältyy moninpelituki. Pelin itch.io-sivulla on ladattava demo."
      ]
    ],
    "links": [
      [
        "Pelaa tai lataa peli itch.io:ssa",
        "https://ylkka0.itch.io/pilkki-1999"
      ]
    ],
    "images": [
      [
        "PILKKI 1999 - näkymä 1",
        "https://github.com/user-attachments/assets/36b39f76-40e7-40ba-ba81-e6d428ddcc07"
      ],
      [
        "Näkymä 2",
        "https://github.com/user-attachments/assets/09765270-9b30-4947-9089-1f77d0e103c1"
      ],
      [
        "Näkymä 3",
        "https://github.com/user-attachments/assets/a4d23ae9-5319-4ec1-808f-a577e493733e"
      ],
      [
        "Ahven",
        "https://github.com/user-attachments/assets/1c6f9d1f-c0bc-4e58-a9b9-70979a10c640"
      ]
    ],
    "note": ""
  },
  "djatlov": {
    "title": "Djatlov.exe",
    "color": "djatlov",
    "intro": "Kahdeksan viikon yksilöprojektina Unitylla toteutettu 3D-kauhudemo.",
    "tech": "Unity · 3D · Game Design",
    "sections": [
      [
        "Projektin tavoite",
        "Vuoden 1959 Djatlovin solan mysteeristä inspiraationsa saanut fiktiivinen kauhupeli."
      ],
      [
        "01 / Pelikehitys",
        "3D-kauhudemon toteutus Unity-pelimoottorilla kahdeksan viikon yksilöprojektina."
      ],
      [
        "02 / Pelattava demo",
        "Peliprojektin versio 0.9 on ladattavissa itch.io-sivulta."
      ]
    ],
    "links": [
      [
        "Lataa Djatlov.exe itch.io:ssa",
        "https://ylkka0.itch.io/djatlovgame"
      ]
    ],
    "images": [
      [
        "Djatlov.exe - kansikuva",
        new URL("./images/djatlov-rajattu.png", import.meta.url).href
      ]
    ],
    "note": ""
  },
  "mpappa": {
    "title": "Mpappa UI",
    "color": "mpappa",
    "intro": "Kuvitteellisen pelin käyttöliittymägrafiikkaa ja interaktiivinen Figma-prototyyppi.",
    "tech": "Figma · UI Design",
    "sections": [
      ["Projektin tavoite", "Pelin käyttöliittymän visuaalinen suunnittelu ja interaktiivinen prototypointi Figmassa."]
    ],
    "links": [
      ["Avaa Figma-prototyyppi", "https://www.figma.com/proto/QtoQ1V1p8LAbF7n4c1X9dA/Mpappa?page-id=&node-id=4-6&starting-point-node-id=4%3A6&t=mQ1rwDTWHPIBbQIf-1"]
    ],
    "images": [
      ["Asetusvalikko", new URL("./images/mpappa.webp", import.meta.url).href]
    ],
    "note": ""
  }
} as const;

export default function ProjectCasePage({page}: {page: keyof typeof cases}) {
  const project = cases[page];
  const developmentImage = import.meta.glob<string>('./images/juuh.png', { eager: true, query: '?url', import: 'default' })['./images/juuh.png'];
  const djatlovImages = import.meta.glob<string>('./images/dja[2345].webp', { eager: true, query: '?url', import: 'default' });
  const djatlovGallery: ReadonlyArray<readonly [string, string]> = [3, 2, 4, 5].flatMap((number, index) => {
    const url = djatlovImages['./images/dja' + number + '.webp'];
    return url ? [['Näkymä ' + (index + 1), url] as const] : [];
  });
  const mpappaImages = import.meta.glob<string>('./images/mpappa[1234].webp', { eager: true, query: '?url', import: 'default' });
  const mpappaWorks = [
    ['Päävalikko', './images/mpappa3.webp'],
    ['Saavutusvalikko', './images/mpappa1.webp'],
    ['Kauppa', './images/mpappa4.webp'],
    ['Karttavalikko', './images/mpappa2.webp']
  ] as const;
  const mpappaGallery: ReadonlyArray<readonly [string, string]> = mpappaWorks.flatMap(([title, file]) => {
    const url = mpappaImages[file];
    return url ? [[title, url] as const] : [];
  });
  const galleryImages: ReadonlyArray<readonly [string, string]> = page === 'mpappa' ? mpappaGallery
    : page === 'djatlov' ? djatlovGallery
    : page === 'pilkki-1999' && developmentImage
      ? [['Kehitystä', developmentImage], ...project.images.slice(1)]
      : project.images;
  return <>
    <div className="container case-back"><a href="./#projektit">← Takaisin</a></div>
    <section id={page} className="section case-section">
      <div className="container case-layout masadesk-case simple-project-case">
        <div className="case-intro">
          <h1><span className="project-name" data-project={project.color}>{project.title}</span></h1>
          <p>{project.intro}</p>
          <p className="case-technologies">{project.tech}</p>
          <h3>{project.sections[0][0]}</h3>
          <p>{project.sections[0][1]}</p>
        </div>
        <div className="case-example simple-case-preview">
          <a href={project.images[0][1]} target="_blank" rel="noopener noreferrer" aria-label="Avaa projektikuva täysikokoisena"><img src={project.images[0][1]} alt={project.images[0][0]} decoding="async" /></a>
        </div>
        {page !== 'pilkki-1999' && page !== 'djatlov' && page !== 'mpappa' && <div className="case-architecture">
          <h3>Toteutus</h3>
          <div className="valonsaralla-methods">
            {project.sections.slice(1).map(([title,description])=><div key={title}><h4>{title}</h4><p>{description}</p></div>)}
          </div>
        </div>}
        {galleryImages.length>1&&<div className="case-architecture">
          <h3>Kuvagalleria</h3>
          <div className="design-gallery simple-case-gallery">
            {galleryImages.map(([title,url])=><figure key={url}>
              <a className="design-gallery-image" href={url} target="_blank" rel="noopener noreferrer" aria-label={title+' - avaa täysikokoisena'}><img src={url} alt={title} loading="lazy" decoding="async"/></a>
              <figcaption><a href={url} target="_blank" rel="noopener noreferrer" style={{marginTop:0,gap:8}}>{title}<ArrowUpRight size={17} aria-hidden="true"/></a></figcaption>
            </figure>)}
          </div>
        </div>}
        <div className="case-architecture">
          <h3>Tutustu toteutukseen</h3>
          {page === 'soite' ? <div className="design-gallery soite-link-gallery">
            {project.links.map(([title,url])=>{
              const image = soiteImages[soiteLinkImages[title]];
              return <a className="soite-link-card" key={url} href={url} target="_blank" rel="noopener noreferrer">
                <div className="design-gallery-image">
                  {image ? <img src={image} alt="" loading="lazy" decoding="async"/> : <FileText size={42} aria-hidden="true"/>}
                </div>
                <span className="soite-link-title">{title}<ArrowUpRight size={17} aria-hidden="true"/></span>
              </a>;
            })}
          </div> : <div className="simple-case-links">{project.links.map(([title,url])=><a className="project-link" key={url} href={url} target="_blank" rel="noopener noreferrer">{title} <ArrowUpRight size={17} aria-hidden="true"/></a>)}</div>}
          {project.note&&<p className="case-caption">{project.note}</p>}
        </div>
      </div>
    </section>
  </>;
}
