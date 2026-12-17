import { Check } from 'lucide-react';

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

export default function McpSeoAgentPage() {
  const completed = 1;
  return <>
    <div className="container case-back"><a href="./#projektit">← Takaisin</a></div>
    <section id="mcp-seo-agent" className="section case-section">
      <div className="container case-layout masadesk-case mcp-case">
        <div className="case-intro" style={{ gridColumn: "1 / -1", maxWidth: 760 }}>
          <h1><span className="project-name" data-project="mcp-seo-agent">MCP SEO Agent</span> - AI-powered Search Intelligence &amp; SEO Optimization</h1>
          <p>Tekoälyagentti todellisen hakukonedatan analysointiin ja SEO-kehitysehdotuksiin.</p>
          <h3>Projektin tavoite</h3>
          <p>Tavoitteena on rakentaa tekoälyagentti, joka hyödyntää MCP-protokollaa (Model Context Protocol), hakee oikeaa hakukonedataa Google Search Consolesta, analysoi sitä ja tuottaa perusteltuja SEO-kehitysehdotuksia.</p>
          <p>Pelkkään chatbot-keskusteluun perustuvan SEO-neuvonnan sijaan agentin on tarkoitus hyödyntää todellista liiketoimintadataa omassa analyysissaan.</p>
        </div>
        <section className="case-architecture" aria-labelledby="mcp-capabilities">
          <h3 id="mcp-capabilities">Mitä agentti osaa?</h3>
          <p>Suunnitellut toiminnallisuudet.</p>
          <ul className="mcp-capabilities">{capabilities.map((item, index) => <li key={item}><span aria-hidden="true">{String(index+1).padStart(2,'0')} /</span>{item}</li>)}</ul>
        </section>
        <section className="case-architecture" aria-labelledby="mcp-progress">
          <h3 id="mcp-progress">Projektin eteneminen</h3>
          <div className="mcp-progress-header" style={{ justifyContent: "flex-end" }}><strong>{completed}/{phases.length}</strong></div>
          <progress className="mcp-progress" value={completed} max={phases.length} aria-label="Projektin valmiit vaiheet"/>
          <ol className="mcp-phases">{phases.map(([title,detail],i)=><li className={i===completed?'mcp-phase-current':''} key={title}><span className="mcp-phase-number">{String(i+1).padStart(2,'0')} /</span><div><h4>{title}</h4><p>{detail}</p></div><span className="mcp-phase-status">{i<completed?<Check size={18} strokeWidth={2.8} style={{ color: '#4eb76d', display: 'block' }} role="img" aria-label="Valmis"/>:i===completed?'Käynnissä':'Tulossa'}</span></li>)}</ol>
        </section>
      </div>
    </section>
  </>;
}
