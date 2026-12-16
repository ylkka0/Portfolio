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

const tools = ['get_search_performance()', 'get_keyword_data()', 'get_page_performance()', 'compare_periods()'];

export default function McpSeoAgentPage() {
  const completed = 0;
  return <>
    <div className="container case-back"><a href="./#projektit">← Takaisin</a></div>
    <section id="mcp-seo-agent" className="section case-section">
      <div className="container case-layout masadesk-case mcp-case">
        <div className="case-intro">
          <h1><span className="project-name" data-project="mcp-seo-agent">MCP SEO Agent</span> - AI-powered Search Intelligence &amp; SEO Optimization</h1>
          <p>Tekoälyagentti todellisen hakukonedatan analysointiin ja SEO-kehitysehdotuksiin.</p>
          <h3>Projektin tavoite</h3>
          <p>Tavoitteena on rakentaa tekoälyagentti, joka hyödyntää MCP-protokollaa (Model Context Protocol), hakee oikeaa hakukonedataa Google Search Consolesta, analysoi sitä ja tuottaa perusteltuja SEO-kehitysehdotuksia.</p>
          <p>Pelkkään chatbot-keskusteluun perustuvan SEO-neuvonnan sijaan agentin on tarkoitus hyödyntää todellista liiketoimintadataa omassa analyysissaan.</p>
        </div>
        <div className="case-example mcp-demo">
          <div className="case-panel">
            <div className="case-panel-head"><span>MCP SEO AGENT</span><span>DEMOKONSEPTI</span></div>
            <div className="case-panel-body">
              <span className="terminal-label">ANALYYSIPYYNTÖ</span>
              <p className="mcp-demo-question">Mitä verkkosivuston hakukonenäkyvyydessä kannattaisi kehittää seuraavaksi?</p>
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
        <section className="case-architecture" aria-labelledby="mcp-progress">
          <h3 id="mcp-progress">Projektin eteneminen</h3>
          <div className="mcp-progress-header"><span>Projektin edistyminen</span><strong>{completed}/{phases.length}</strong></div>
          <progress className="mcp-progress" value={completed} max={phases.length} aria-label="Projektin valmiit vaiheet"/>
          <ol className="mcp-phases">{phases.map(([title,detail],i)=><li className={i===completed?'mcp-phase-current':''} key={title}><span className="mcp-phase-number">{String(i+1).padStart(2,'0')} /</span><div><h4>{title}</h4><p>{detail}</p></div><span className="mcp-phase-status">{i<completed?'Valmis':i===completed?'Käynnissä':'Tulossa'}</span></li>)}</ol>
        </section>
      </div>
    </section>
  </>;
}
