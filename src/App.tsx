import { useEffect, useState } from 'react';
import ValonsarallaPage from './ValonsarallaPage';
import McpSeoAgentPage from './McpSeoAgentPage';
import VisualDesignPage from './VisualDesignPage';
import ProjectCasePage from './ProjectCasePage';
import { ArrowDown, ArrowUpRight, Braces, Check, ChevronDown, Code2, Github, Layers3, Mail, Workflow } from 'lucide-react';

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  link: string;
  action: string;
  illustration: string;
  featured?: boolean;
  preview?: string;
  short?: string;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'Masadesk',
    category: 'AI / AUTOMAATIO / API',
    description: 'AI-avusteinen IT-tukipyyntöjen luokitteludemo. Freshdesk, n8n ja paikallinen Ollama-malli tuottavat luokitteluehdotuksen tukihenkilölle.',
    technologies: ['n8n', 'Ollama', 'Qwen', 'Freshdesk API', 'Docker', 'JavaScript'],
    link: './masadesk.html',
    action: 'Tutustu toteutukseen',
    illustration: 'masadesk',
    preview: new URL('./images/masadesk-workflow.png', import.meta.url).href,
    featured: true,
  },
  {
    number: '10',
    title: 'Valonsaralla',
    category: 'WEB / SEO / GEO / AEO / DATA',
    description: 'Valokuvaajan verkkosivusto ja dataohjattu SEO-, GEO- ja AEO-projekti. Kilpailija-analyysi, AI-hakutestit ja Power BI.',
    technologies: ['Astro', 'TypeScript', 'Python', 'SEO', 'GEO', 'AEO', 'Power BI', 'Cloudflare Pages'],
    link: './valonsaralla.html',
    action: 'Tutustu toteutukseen',
    illustration: 'valonsaralla',
    preview: new URL('./images/valonsaralla-preview.webp', import.meta.url).href,
    short: 'Modern AI SEO & Intelligence',
  },
  {
    number: '11',
    title: 'MCP SEO Agent',
    category: 'AI / MCP / SEO / DATA',
    description: 'Kehitteillä oleva tekoälyagentti, joka hyödyntää Google Search Consolen hakudataa SEO-analyysissä ja priorisoitujen kehitysehdotusten tuottamisessa. Valonsarallan jatkoprojekti.',
    technologies: ['MCP', 'n8n', 'LLM', 'Google Search Console API', 'OAuth 2.0', 'JSON'],
    link: './mcp-seo-agent.html',
    action: 'Tutustu projektiin',
    illustration: 'mcp-seo-agent',
    short: 'AI-agentti & hakudata · Työn alla',
  },
  {
    number: '03',
    title: 'Soite - Tukea digiasiointiin',
    category: 'UX / DIGITAALISET PALVELUT',
    description: 'Ikääntyneiden digiasioinnin tukipalvelun prototyyppi ja verkkosivusto. Saavutettavuus ja asiakaslähtöinen suunnittelu.',
    technologies: ['Figma', 'WordPress', 'UX', 'Saavutettavuus'],
    link: './soite.html',
    action: 'Projektin tiedot',
    illustration: 'soite',
    preview: 'https://github.com/user-attachments/assets/a9aced46-303d-44be-9c2f-c180c58654f0',
  },
  {
    number: '02',
    title: 'Taidekupla',
    category: 'WEB / PALVELUMUOTOILU',
    description: 'Kolmen hengen tiimissä kehitetty WordPress-taideyhteisö. Käyttäjäymmärrys, SEO, analytiikka ja palvelun iterointi.',
    technologies: ['WordPress', 'SEO', 'Analytiikka', 'Palvelumuotoilu'],
    link: './taidekupla.html',
    action: 'Projektin tiedot',
    illustration: 'taide',
    preview: 'https://github.com/user-attachments/assets/322ee75e-afb3-4a62-ab62-b17da68679b7',
  },
  {
    number: '04',
    title: 'PILKKI 1999',
    category: 'PELIKEHITYS / UNITY',
    description: 'Itsenäisesti Unitylla toteutettu fysiikkapainotteinen 2D-kalastuspeli moninpelituella.',
    technologies: ['Unity', 'C#', 'Game Design'],
    link: './pilkki-1999.html',
    action: 'Tutustu peliin',
    illustration: 'pilkki',
    preview: 'https://github.com/user-attachments/assets/36b39f76-40e7-40ba-ba81-e6d428ddcc07',
  },
  {"number":"05","title":"Visual Design & UI","category":"GRAAFINEN SUUNNITTELU","description":"Kokoelma vektorigrafiikkaa: käyttöliittymää, typografiaa, kansisuunnittelua, mainoksia ja julisteita.","technologies":["Adobe Illustrator"],"link":"./visual-design.html","action":"Katso kaikki työt","illustration":"illustrator","preview":new URL("../Adobe Illustrator.imgs/Kurssitehtava 1_Lehtipainatus.png", import.meta.url).href,"short":"Graafinen suunnittelu"},
  {"number":"06","title":"Mpappa UI","category":"UI / PROTOTYYPPI","description":"Kuvitteellisen pelin käyttöliittymägrafiikkaa ja interaktiivinen Figma-prototyyppi.","technologies":["Figma","UI Design"],"link":"./mpappa.html","action":"Tutustu toteutukseen","illustration":"mpappa","preview":new URL("./images/mpappa.webp", import.meta.url).href,"short":"Pelin käyttöliittymäprototyyppi"},
  {"number":"07","title":"WoW Forever - Fishing Bot","category":"PYTHON / AUTOMAATIO","description":"Python-työpöytäsovellus, jossa yhdistyvät äänipohjainen tapahtumantunnistus ja automaatio. Tämähän on siis Blizzardin tukema luomus.","technologies":["Python","GUI","Tapahtumapohjainen ohjelmointi"],"link":"./fishing-bot.html","action":"Projektin tiedot","illustration":"fishing","preview":"https://github.com/user-attachments/assets/fa995d8b-78b1-4c7a-bb48-ed17cbe74607","short":"Python ja työpöytäautomaatio"},
  {"number":"08","title":"Djatlov.exe","category":"PELIKEHITYS / UNITY","description":"Kahdeksan viikon yksilöprojektina Unitylla toteutettu 3D-kauhudemo.","technologies":["Unity"],"link":"./djatlov.html","action":"Tutustu demoon","illustration":"djatlov","preview":new URL("./images/djatlov-rajattu.png", import.meta.url).href,"short":"Unity-kauhudemo"},
  {"number":"09","title":"kasinonaata.com","category":"WEB-KEHITYS / KESKENERÄINEN","description":"Keskeneräinen verkkosivuston kehitysprojekti.","technologies":["Web-kehitys"],"link":"https://www.kasinonaata.com/","action":"Avaa sivusto","illustration":"kasinonaata","preview":new URL("./images/kasinonaata.webp", import.meta.url).href,"short":"Keskeneräinen verkkosivusto"},
];

const stack = [
  { title: 'Kehitys', items: 'TypeScript · JavaScript · HTML · CSS · Python · C# · React · Git · GitHub · REST API · Cloudflare' },
  { title: 'Automaatio & AI', items: 'n8n · Power Automate · RPA · LLM · Ollama · Docker · Freshdesk · API-integraatiot · Prompt Engineering · AI-agentit' },
  { title: 'Data & Business Intelligence', items: 'Power BI · Excel · SQL · Pandas · Power Query · ETL · Datamallinnus · Datan visualisointi' },
  { title: 'Digitaalinen liiketoiminta & Design', items: 'WordPress · Shopify · Figma · Adobe Creative Cloud · UI/UX · Palvelumuotoilu · Saavutettavuus · CRM' },
  { title: 'Digitaalinen markkinointi', items: 'SEO · GEO · AEO · Technical SEO · Google Analytics 4 · Google Search Console · Avainsanatutkimus · Kilpailija-analyysi · Sisältöstrategia · CRO' },
];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ProjectName({ project }: { project: Project }) {
  return <span className="project-name" data-project={project.illustration}>{project.illustration === 'illustrator' ? <>Visual Design <span className="project-name-amp">&amp;</span> <span className="project-name-ui">UI</span></> : project.title}</span>;
}

function ProjectVisual({ kind }: { kind: string }) {
  const project = projects.find(p => p.illustration === kind);
  if (kind === 'mcp-seo-agent') return <div className="project-visual visual-mcp-agent" aria-label="MCP SEO Agentin suunniteltu arkkitehtuuri"><div className="mcp-mini-flow"><span>AI AGENT</span><span className="mcp-mini-arrow" aria-hidden="true">↕</span><strong>MCP</strong><span className="mcp-mini-arrow" aria-hidden="true">↕</span><span>SEARCH CONSOLE</span><small>KONSEPTI</small></div></div>;
  if (project?.preview) return <div className="project-visual visual-image"><img src={project.preview} alt={project.title + ' - projektikuva'}/></div>;
  if (project && !['masadesk','taide','soite','pilkki'].includes(kind)) return <div className="project-visual visual-simple"><span>{project.title}</span></div>;
  if (kind === 'masadesk') return (
    <div className="project-visual visual-masadesk" aria-label="Masadesk-automaation havainnekuva">
      <div className="visual-grid" />
      <div className="mini-badge">WORKFLOW / ACTIVE CONCEPT</div>
      <div className="workflow-illustration">
        <span className="workflow-node"><Layers3 size={22} /><small>FRESHDESK</small></span>
        <span className="workflow-connector" />
        <span className="workflow-node node-accent"><Workflow size={22} /><small>N8N</small></span>
        <span className="workflow-connector" />
        <span className="workflow-node"><Braces size={22} /><small>OLLAMA</small></span>
      </div>
      <div className="visual-caption"><span className="status-dot" /> AI-AVUSTEINEN TUKIPYYNTÖPROSESSI</div>
    </div>
  );
  return (
    <div className={`project-visual visual-${kind}`} aria-hidden="true">
      <div className="visual-grid" />
      <span className="visual-initials">{kind === 'taide' ? 'TK.' : kind === 'soite' ? 'UX.' : 'P99.'}</span>
      <div className="visual-orb orb-one" /><div className="visual-orb orb-two" />
      <span className="visual-bottom-label">{kind === 'taide' ? 'DIGITAL EXPERIENCE' : kind === 'soite' ? 'ACCESSIBLE DESIGN' : 'INTERACTIVE PROJECT'}</span>
    </div>
  );
}

function MasadeskPage() {
  return (
    <>
      <div className="container case-back"><a href="./#projektit">← Takaisin</a></div>
        <section id="masadesk" className="section case-section">
          <div className="container case-layout masadesk-case">
            <div className="case-intro">
              <h1><span className="case-title-name masadesk-title-name project-name" data-project="masadesk">Masadesk</span> - <span className="case-title-subtitle masadesk-title-subtitle">AI-avusteinen IT-tukipalvelu</span></h1>
              <p>Paikalliseen tekoälyyn perustuva tukipyyntöjen luokitteludemo.</p>
              <p className="case-technologies">n8n · Ollama · Qwen · Freshdesk API · Docker · JavaScript</p>
              <h3>Projektin tavoite</h3>
              <p>Voisiko paikallisesti toimiva tekoäly helpottaa IT-tukipyyntöjen käsittelyä?</p>
              <p>Rakensin tätä varten Masadesk-demon, jossa n8n yhdistää Freshdesk-tukipalvelujärjestelmän paikallisesti ajettavaan Qwen-kielimalliin Ollaman kautta.</p>
              <p>Tavoitteena oli automatisoida tukipyyntöjen alustava luokittelu säilyttäen lopullinen päätöksenteko ihmisellä.</p>
            </div>
            <div className="case-example">
              <div className="case-panel">
                <div className="case-panel-head"><span><span className="status-dot"/> AI CLASSIFICATION SUGGESTION</span><span>DEMO</span></div>
                <div className="case-panel-body">
                  <span className="terminal-label">TESTITILANNE</span>
                  <p className="panel-subtitle">VPN-yhteyden toimintahäiriö</p>
                  <div className="case-row"><span>Tyyppi</span><strong>Incident</strong></div>
                  <div className="case-row"><span>Prioriteetti</span><strong>Undetermined</strong></div>
                  <div className="case-reason"><span>PERUSTELU</span><p>Tukipyynnön tiedoista ei voida riittävän varmasti päätellä häiriön liiketoimintavaikutuksia tai kiireellisyyttä.</p></div>
                  <div className="case-footer"><Check size={15}/> PENDING HUMAN REVIEW</div>
                </div>
              </div>
              <p className="case-caption">AI ei siis antanut perusteettoman korkeaa prioriteettia, vaan tunnisti tietojen riittämättömyyden. Esimerkin ongelmakuvaus on tiivistetty.</p>
            </div>
            <div className="case-demo">
              <h3>Demovideo</h3>
              <video className="case-video" controls playsInline preload="metadata" aria-label="Masadeskin toiminnallinen demovideo" width={1600} height={694}>
                <source src={new URL('./images/masadesk-demo.mp4', import.meta.url).href} type="video/mp4"/>
                Selaimesi ei tue videon toistoa.
              </video>
            </div>
            <div className="case-architecture">
              <h3>Miten ratkaisu toimii?</h3>
              <div className="case-flow" aria-label="Freshdesk, n8n, Ollama ja Qwen, n8n, Freshdesk">
                {['Freshdesk', 'n8n', 'Ollama / Qwen', 'n8n', 'Freshdesk'].map((name,i)=><div className="case-flow-stage" key={i}><span>{name}</span>{i<4&&<span className="case-flow-arrow" aria-hidden="true">→</span>}</div>)}
              </div>
              <figure className="case-workflow">
                <a href={new URL('./images/masadesk-workflow.png', import.meta.url).href} target="_blank" rel="noopener noreferrer" aria-label="Avaa n8n-työnkulun kuva täysikokoisena">
                  <img src={new URL('./images/masadesk-workflow.png', import.meta.url).href} width={1647} height={359} loading="lazy" alt="Masadeskin todellinen n8n-työnkulku: tukipyyntöjen haku, AI-luokittelu, validointi, aiempien muistiinpanojen tarkistus ja yksityisen AI-muistiinpanon tallennus"/>
                </a>
                <figcaption className="case-caption">n8n-työnkulku. Avaa kuva täysikokoisena painamalla sitä.</figcaption>
              </figure>
              <ol className="case-process">
                <li>n8n hakee tukipyynnön Freshdeskin REST API:sta.</li>
                <li>Tukipyynnön otsikko ja kuvaus välitetään Ollamassa toimivalle kielimallille.</li>
                <li>Tekoäly ehdottaa tukipyynnön tyyppiä ja prioriteettia sekä perustelee valintansa.</li>
                <li>n8n validoi vastauksen ja tarkistaa aiemmat AI-muistiinpanot.</li>
                <li>Luokitteluehdotus voidaan tallentaa Freshdeskiin yksityisenä muistiinpanona tukihenkilön tarkistettavaksi.</li>
              </ol>
            </div>
            <div className="case-outcome">
              <h3>Lopputulos</h3>
              <p>Paikallinen kielimalli analysoi Freshdesk-tukipyynnön ja luokitteluehdotus tallennettiin onnistuneesti yksityiseksi muistiinpanoksi.</p>
              <p>Lisäksi testasin ajastettua tikettihakua, vastausten validointia ja duplikaattimuistiinpanojen tunnistusta.</p>
              <p>Projekti siis osoittaa, miten olemassa olevia järjestelmiä voidaan yhdistää paikalliseen tekoälyyn kevyellä automaatioratkaisulla.</p>
            </div>
            <div className="case-learning">
              <h3>No opittiinko tästä jotain?</h3>
              <p>REST API -integraatioista, n8n-työnkuluista, Docker-ympäristöstä ja paikallisten kielimallien hyödyntämisestä tuli kehitystä.</p>
              <p>Huomasin kuitenkin, että toimiva AI-integraatio vaatii kielimallin lisäksi paljon huolellista tiedonkäsittelyä ja virhetilanteiden huomioimista.</p>
            </div>
            <p className="case-disclaimer">Projektin rajaus: Tekninen proof of concept. Tuotantokäyttöä tai mitattuja ajansäästöjä ei ole osoitettu.</p>
          </div>
        </section>
    </>
  );
}

function App() {
  const page = document.getElementById('root')?.dataset.page;
  // React renders the anchor targets after the initial document navigation.
  // Restore the requested section once the initial layout is mounted.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    let id: string;
    try { id = decodeURIComponent(hash); } catch { return; }
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const isProjectPage = page === 'masadesk' || page === 'mcp-seo-agent' || page === 'valonsaralla' || page === 'visual-design' || page === 'soite' || page === 'taidekupla' || page === 'fishing-bot' || page === 'pilkki-1999' || page === 'djatlov' || page === 'mpappa';
  const homeAnchor = (id: string) => (isProjectPage ? './index.html' : '') + '#' + id;
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const closeMenu = () => setProjectsOpen(false);
  return (
    <div className={isProjectPage ? "site project-page" : "site"}>
      <header className="site-header">
        <a href={homeAnchor("alku")} className="brand" onClick={closeMenu} aria-label="Takaisin alkuun">
          <span className="brand-symbol">M.</span>
        </a>
        <nav className="nav" aria-label="Päänavigaatio">
          <div className="project-nav" onMouseEnter={() => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setProjectsOpen(true); }} onMouseLeave={() => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setProjectsOpen(false); }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setProjectsOpen(false); }} onKeyDown={e => { if (e.key === 'Escape') { setProjectsOpen(false); e.currentTarget.querySelector('button')?.focus(); } }}>
            <button className="project-trigger" aria-expanded={projectsOpen} aria-controls="project-dropdown" onClick={() => setProjectsOpen(!projectsOpen)}>Projektit <ChevronDown size={13}/></button>
            {projectsOpen && <div className="dropdown-wrap" id="project-dropdown"><div className="project-dropdown"><div className="dropdown-list">{projects.map((project,i) => <a key={project.number} className={activeProject===i?'selected':''} href={project.link.startsWith('./') ? project.link : homeAnchor('project-'+project.number)} onMouseEnter={() => setActiveProject(i)} onFocus={() => setActiveProject(i)} onClick={closeMenu}><strong><ProjectName project={project}/></strong><small>{project.short ?? ['AI ja Service Desk automaatio','Web ja palvelumuotoilu','UX ja digitaaliset palvelut','Pelikehitys'][Number(project.number)-1]}</small></a>)}</div><div className="dropdown-preview" key={activeProject}><ProjectVisual kind={projects[activeProject].illustration}/><p>{projects[activeProject].description}</p></div></div></div>}
          </div>
          <a className="info-nav-link" href={homeAnchor("osaaminen")} onClick={closeMenu}>Skills</a>
          <a className="info-nav-link" href={homeAnchor("minusta")} onClick={closeMenu}>Info</a>
        </nav>
        <div className="header-contact">
          <a className="nav-contact" href="https://www.linkedin.com/in/matti-yli-hukka/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span className="linkedin-label">LinkedIn</span><svg className="linkedin-mobile-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.6c0-1.1-.02-2.5-1.53-2.5-1.53 0-1.77 1.2-1.77 2.42V19h-3V9.5h2.88v1.3h.04a3.15 3.15 0 0 1 2.83-1.55C18.48 9.25 19 11.24 19 13.83V19Z"/></svg></a>
          <a className="mail-link" href="mailto:yli.hukka@gmail.com" aria-label="Lähetä sähköpostia" title="yli.hukka@gmail.com"><Mail size={19} strokeWidth={1.6}/></a>
        </div>
      </header>

      <main>
        {page === "masadesk" ? <MasadeskPage /> : page === "valonsaralla" ? <ValonsarallaPage /> : page === "mcp-seo-agent" ? <McpSeoAgentPage /> : page === "visual-design" ? <VisualDesignPage /> : page === "soite" || page === "taidekupla" || page === "fishing-bot" || page === "pilkki-1999" || page === "djatlov" || page === "mpappa" ? <ProjectCasePage page={page} /> : <>
        <section id="alku" className="hero container">
          <div className="hero-copy"><p style={{ fontSize: 13, color: "#FFFFFF", letterSpacing: "0.16em", marginBottom: 20 }}>AI FIRST</p><h1>Web Development.<br/>Digital Design.<br/>Modern SEO &amp; Marketing.</h1></div><a className="hero-scroll" href="#minusta">( &nbsp; scrollaa alas &nbsp; ) <ArrowDown size={12}/></a>
        </section>

        <section id="projektit" className="section projects-section">
          <div className="container">
            <SectionHeading eyebrow="01 / PROJEKTIT" title="Valikoituja töitä." text="Käytännön toteutuksia verkkopalveluista tekoälyautomaatioon." />
            <div className="projects-grid">
              {projects.map((project) => (
                <article id={'project-'+project.number} className={project.featured ? 'project-card project-featured' : 'project-card'} key={project.number}>
                  <ProjectVisual kind={project.illustration} />
                  <div className="project-info">
                    <div className="project-meta"><span>{project.number} / {project.category}</span>{project.featured && <span className="featured-label">FEATURED</span>}</div>
                    <h3>{project.link.startsWith('./') ? <a href={project.link}><ProjectName project={project}/></a> : <ProjectName project={project}/>}</h3>
                    <p>{project.description}</p>
                    <div className="tech-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
                    <a className="project-link" href={project.link} {...(project.link.startsWith('http') ? {target:'_blank', rel:'noopener noreferrer'} : {})}>{project.action} <ArrowUpRight size={17}/></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="osaaminen" className="section skills-section">
          <div className="container">
            <SectionHeading eyebrow="02 / TYÖKALUPAKKI" title="Osaaminen & teknologiat." />
            <div className="skills-grid">{stack.map((group,i) => <div className="skill-card" key={group.title}><div className="skill-top"><span>0{i+1}</span>{i===0?<Code2 size={23}/>:i===1?<Workflow size={23}/>:<Layers3 size={23}/>}</div><h3>{group.title}</h3><p>{group.items}</p></div>)}</div>
          </div>
        </section>

        <section id="minusta" className="section about-section">
          <div className="container about-grid">
            <div className="about-profile">
              <img className="about-portrait" src={new URL("./images/masa.png", import.meta.url).href} alt="Musta­valkoinen muotokuva" loading="lazy" width={1122} height={1402}/>
              <div className="about-manifesto">
                <h3>Älä palkkaa tätä tyyppiä. Eihän se edes näe?</h3>
                <p><em>&nbsp;&nbsp;Ensinnäkään, hän ei suostu tekemään sulle ilmaista nettisivua. Ja vielä väittää, ettei hienosta sivustosta ole hyötyä, jos kukaan ei sinne löydä.</em></p>
                <p><em>&nbsp;&nbsp;Toiseksi hän ei edes suostu keksimään asiakasmääriä saadakseen sut yhteistyöhön. Mielummin lupaa vähemmän ja toimittaa enemmän.</em></p>
                <p><em>&nbsp;&nbsp;No kolmanneksi hän painaa täysiä hakukoneoptimoinnin eteen, jotta asiakkaat löytäisivät yrityksesi Googlesta ja AI-koneista ilman, että sun rahaa palaa mainontaan.</em></p>
                <p><em>&nbsp;&nbsp;Ja kaiken huipuksi hän takaa vain aikansa, työpanoksensa ja sen, että sokkona ei huitaista. Miten kehtaa?</em></p>
                <p><strong>Älä siis ota yhteyttä. Ellet sitten halua oikeaa tekemistä tyhjän myyntipuheen sijaan.</strong></p>
              </div>
            </div>
            <div className="about-text"><p><strong>Masa = Tietojenkäsittelyn ja liiketoiminnan IT-tradenomi</strong> (2026).</p><p>Näissä käsissä yhdistyy digitaalisten palveluiden suunnittelu, web-kehitys, SEO-ympäristö ja tekoälyä hyödyntävät tekniset integraatiot. Oikeastaan, aina kun joku uusi kiehtoo mutta en osaa sitä, niin opettelen.</p><p>Uskon ratkaisuihin, joissa hyvä käyttökokemus, toimiva teknologia ja löydettävyys tukevat toisiaan. Täytyy muistaa, että AI ei kuitenkaan ole mikään nojakeppi.</p><p>Oli kyse digitaalisesta toimenpiteestä, luistimen terottamisesta tai kehitysideasta, teen taidonnäytteet asiakkaalle, en itselleni.</p><a href="https://github.com/ylkka0" target="_blank" rel="noopener noreferrer" className="inline-link"><Github size={17}/> GitHub-profiili <ArrowUpRight size={16}/></a></div></div>
        </section>

        </>}
      </main>
      <footer className="site-footer container"><span>© {new Date().getFullYear()} · PORTFOLIO</span><a href={isProjectPage ? "#" + page : "#alku"}>TAKAISIN ALKUUN ↑</a></footer>
    </div>
  );
}
export default App;
