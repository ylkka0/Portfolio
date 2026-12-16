import { ArrowDown, ArrowUpRight } from 'lucide-react';

const phases = [
  ['Projektin määrittely', 'Tavoitteet, rajaus ja arkkitehtuuri'],
  ['Google Search Console API', 'Autentikointi ja ensimmäinen datahaku'],
  ['MCP Server', 'Agentin työkalujen rakentaminen'],
  ['MCP Client & AI Agent', 'Agentin yhdistäminen työkaluihin'],
  ['SEO Intelligence', 'Analyysilogiikka, priorisointi ja suositukset'],
  ['Testaus ja validointi', 'Datan oikeellisuus ja tekoälyn luotettavuus'],
  ['Automatisoitu SEO-raportointi', 'Toistettava analyysiprosessi'],
  ['Portfolio & dokumentaatio', 'Arkkitehtuuri, demo ja taidonnäyte'],
] as const;

const capabilities = [
  'Google Search Consolen todellisen hakunäkyvyysdatan hakeminen.',
  'Klikkausten, näyttökertojen, CTR:n ja keskimääräisten hakusijoitusten analysointi.',
  'Avainsanojen ja sisältösivujen kehitysmahdollisuuksien tunnistaminen.',
  'Eri ajanjaksojen suorituskyvyn vertailu.',
  'Priorisoitujen ja mitattuun dataan perustuvien SEO-suositusten tuottaminen.',
  'Riittämättömän datan ja analyysin epävarmuuden tunnistaminen.',
];

const technologies = [
  ['MCP', 'Agentin standardisoitu työkalurajapinta'],
  ['n8n', 'Agentti ja automaatio'],
  ['LLM', 'Tekoälypohjainen analyysi'],
  ['Google Search Console API', 'Hakukonedata'],
  ['OAuth 2.0', 'Rajatut lukuoikeudet'],
  ['Python', 'Mahdollinen datankäsittely ja MCP-palvelin'],
  ['JSON', 'Rakenteinen tiedonsiirto'],
  ['GitHub', 'Versionhallinta ja dokumentaatio'],
];

const tools = ['get_search_performance()', 'get_keyword_data()', 'get_page_performance()', 'compare_periods()'];
const stages = [
  ['Käyttäjä', 'SEO-kysymys tai analyysipyyntö'],
  ['AI SEO Agent', 'n8n + kielimalli'],
  ['MCP Client ↔ MCP Server', 'Standardisoitu työkalurajapinta'],
  ['Google Search Console API', 'OAuth 2.0 · Read-only'],
  ['Valonsaralla', 'Todellinen asiakas ja hakudata'],
];

export default function McpSeoAgentPage() {
  const completed = 0;
  return <>
    <div className="container case-back"><a href="./#projektit">← Takaisin</a></div>
    <section id="mcp-seo-agent" className="section case-section">
      <div className="container case-layout masadesk-case mcp-case">
        <div className="case-intro">
          <p className="mcp-status"><span aria-hidden="true"/> Työn alla · Kotilabra 2.1</p>
          <h1><span className="project-name" data-project="mcp-seo-agent">MCP SEO Agent</span> - AI-powered Search Intelligence &amp; SEO Optimization</h1>
          <p>Tekoälyagentti todellisen hakukonedatan analysointiin ja SEO-kehitysehdotuksiin.</p>
          <p className="case-technologies">MCP · n8n · LLM · Google Search Console API · OAuth 2.0 · JSON</p>
          <a className="project-link mcp-related" href="./valonsaralla.html">Valonsarallan jatkoprojekti <ArrowUpRight size={17} aria-hidden="true"/></a>
          <h3>Projektin tavoite</h3>
          <p>Tavoitteena on rakentaa tekoälyagentti, joka hyödyntää MCP-protokollaa (Model Context Protocol), hakee oikeaa hakukonedataa Valonsarallan verkkosivustosta, analysoi sitä ja tuottaa perusteltuja SEO-kehitysehdotuksia.</p>
          <p>Pelkkään chatbot-keskusteluun perustuvan SEO-neuvonnan sijaan agentin on tarkoitus hyödyntää todellista liiketoimintadataa omassa analyysissaan.</p>
        </div>
        <div className="case-example mcp-demo">
          <div className="case-panel">
            <div className="case-panel-head"><span>MCP SEO AGENT</span><span>DEMOKONSEPTI</span></div>
            <div className="case-panel-body">
              <span className="terminal-label">ANALYYSIPYYNTÖ</span>
              <p className="mcp-demo-question">Mitä Valonsaralla-sivuston hakukonenäkyvyydessä kannattaisi kehittää seuraavaksi?</p>
              <span className="terminal-label">SUUNNITELLUT TYÖKALUKUTSUT</span>
              <div className="mcp-tool-list">{tools.map(tool => <code key={tool}>{tool}</code>)}</div>
              <span className="terminal-label">AGENTIN ANALYYSIRAPORTTI</span>
              <div className="mcp-demo-results">
                <div><h4>Avainsanamahdollisuudet</h4><p>Hakusanat, joilla on näyttökertoja mutta vähän klikkauksia.</p></div>
                <div><h4>Sisällön optimointi</h4><p>Dataan perustuvat ehdotukset palvelusivujen kehittämiseen.</p></div>
                <div><h4>Priorisoitu toimintasuunnitelma</h4><p>Toimenpiteet, perustelut, arvioitu vaikutus ja analyysin epävarmuus.</p></div>
              </div>
            </div>
          </div>
          <p className="case-caption">Havainnollistava käyttöliittymä – ei vielä toteutettu agentti eikä mitattuja tuloksia.</p>
        </div>
        <section className="case-architecture" aria-labelledby="mcp-capabilities">
          <h3 id="mcp-capabilities">Mitä agentti osaa?</h3>
          <p>Suunnitellut toiminnallisuudet.</p>
          <ul className="mcp-capabilities">{capabilities.map((item, index) => <li key={item}><span aria-hidden="true">{String(index+1).padStart(2,'0')} /</span>{item}</li>)}</ul>
        </section>
        <section className="case-architecture" aria-labelledby="mcp-architecture">
          <h3 id="mcp-architecture">Alustava arkkitehtuuri</h3>
          <div className="mcp-architecture">
            {stages.map(([title, detail], i) => <div className="mcp-arch-step" key={title}>
              <div className={'mcp-arch-node'+(i===2?' mcp-arch-core':'')}><strong>{title}</strong><span>{detail}</span>{i===2&&<div className="mcp-arch-tools">{['Search Performance','Keyword Analysis','Page Performance','Period Comparison'].map(tool=><span key={tool}>{tool}</span>)}</div>}</div>
              {i<stages.length-1&&<ArrowDown className="mcp-arch-arrow" size={18} aria-hidden="true"/>}
            </div>)}
          </div>
          <p className="case-caption">MCP tarjoaa agentille standardisoidun työkalurajapinnan. Google Search Console API tarjoaa varsinaisen hakudatan. Suunnitelma: vain lukuoikeudet, ei automaattisia muutoksia asiakkaan verkkosivustoon.</p>
        </section>
        <section className="case-architecture" aria-labelledby="mcp-tech">
          <h3 id="mcp-tech">Teknologiat</h3>
          <div className="mcp-tech-grid">{technologies.map(([name,detail])=><div key={name}><h4>{name}</h4><p>{detail}</p></div>)}</div>
          <p className="case-caption">Alustavat teknologiavalinnat. Toteutustapa tarkentuu projektin edetessä.</p>
        </section>
        <section className="case-architecture" aria-labelledby="mcp-progress">
          <h3 id="mcp-progress">Projektin eteneminen</h3>
          <div className="mcp-progress-header"><span>Projektin edistyminen</span><strong>{completed}/{phases.length}</strong></div>
          <progress className="mcp-progress" value={completed} max={phases.length} aria-label="Projektin valmiit vaiheet"/>
          <ol className="mcp-phases">{phases.map(([title,detail],i)=><li className={i===completed?'mcp-phase-current':''} key={title}><span className="mcp-phase-number">{String(i+1).padStart(2,'0')} /</span><div><h4>{title}</h4><p>{detail}</p></div><span className="mcp-phase-status">{i<completed?'Valmis':i===completed?'Työn alla':'Tulossa'}</span></li>)}</ol>
        </section>
        <section className="case-architecture" aria-labelledby="mcp-next">
          <h3 id="mcp-next">Seuraava vaihe</h3>
          <p>Google Search Console API:n käyttöoikeudet ja ensimmäinen onnistunut hakudatan haku. Agentin analyysi tarkentuu, kun Valonsarallan hakudataa kertyy.</p>
        </section>
        <p className="case-disclaimer">Projekti on kehitysvaiheessa. Toimivaa MCP-agenttia, automatisoitua raportointia tai SEO-vaikuttavuutta ei ole vielä osoitettu.</p>
      </div>
    </section>
  </>;
}
