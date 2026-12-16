import { ArrowUpRight } from 'lucide-react';
import ValonsarallaDashboard from './ValonsarallaDashboard';

const metrics = [
  ['453', 'Kilpailijoiden HTML-sivua analysoitu'],
  ['284', 'Kuva-URL-osoitetta analysoitu'],
  ['10/10', 'Sivua läpäisi paikallisen SEO-tarkistuksen'],
  ['8', 'Dokumentoitua AI-hakutestiä'],
  ['37', 'Avainsanaa ja kysymysaihetta'],
  ['4', 'Power BI -raporttisivua'],
];

const framework = [
  { code: 'SEO', title: 'Search Engine Optimization', subtitle: 'Orgaaninen hakukonenäkyvyys ja tekninen löydettävyys.', next: 'Indeksoinnin, hakusijoitusten ja orgaanisen hakuliikenteen seuranta Google Search Consolessa.' },
  { code: 'AEO', title: 'Answer Engine Optimization', subtitle: 'Sisällön optimointi vastaamaan asiakkaiden kysymyksiin.', next: 'Kysymys-vastaussisältöjen täydentäminen ja vastausten löydettävyyden testaaminen.' },
  { code: 'GEO', title: 'Generative Engine Optimization', subtitle: 'Näkyvyys, lähdeviittaukset ja suositukset generatiivisissa tekoälyhauissa.', next: 'AI-hakutestien toistaminen julkaisun jälkeen ja näkyvyyden muutosten analysointi.' },
  { code: 'AIO', title: 'AI Optimization', subtitle: 'Sisällön ja yritystietojen ymmärrettävyys tekoälyjärjestelmille.', next: 'Yritystietojen yhdenmukaisuuden varmistaminen ja tekoälyvastausten oikeellisuuden sekä lähteiden seuranta.' },
  { code: 'SXO', title: 'Search Experience Optimization', subtitle: 'Käyttäjäkokemus, asiakkaan palvelupolku ja konversiot.', next: 'Suorituskyvyn ja käyttäjäkokemuksen optimointi sekä yhteydenottojen ja konversioiden mittaaminen.' },
];

const lighthouseImage = import.meta.glob<string>('./images/valonsaralla-lighthouse.webp', { eager: true, query: '?url', import: 'default' })['./images/valonsaralla-lighthouse.webp'];

export default function ValonsarallaPage() {
  return (
    <>
      <div className="container case-back"><a href="./#projektit">← Takaisin</a></div>
      <section id="valonsaralla" className="section case-section">
        <div className="container case-layout masadesk-case valonsaralla-case">
          <div className="case-intro">
            <h1><span className="case-title-name valonsaralla-title-name project-name" data-project="valonsaralla">Valonsaralla</span> - <span className="case-title-subtitle valonsaralla-title-subtitle">Modern AI SEO &amp; Intelligence</span></h1>
            <p>Asiakasprojekti, jossa yhdistyvät verkkosivuston kehitys, hakukoneoptimointi, tekoälyhaut ja data-analytiikka.</p>
            <p className="case-technologies">Astro · TypeScript · Python · SEO · GEO · AEO · Power BI · Cloudflare Pages</p>
            <a className="project-link valonsaralla-website-link" href="https://valonsaralla.pages.dev/" target="_blank" rel="noopener noreferrer">Linkki verkkosivuille <ArrowUpRight size={17} aria-hidden="true"/></a>
            <h3>Projektin tavoite</h3>
            <p>Rakensin Huittisissa ja Satakunnassa toimivalle valokuvaajalle verkkosivuston, jonka löydettävyyttä voidaan kehittää perinteisien hakukoneiden lisäksi tekoälypohjaisissa hakupalveluissa.</p>
            <p>Tavoitteena oli kehittää asiakkaan digitaalista löydettävyyttä kilpailija- ja hakudatan perusteella, toteuttaa teknisesti optimoitu verkkosivusto sekä rakentaa analytiikkaratkaisut hakunäkyvyyden ja asiakashankinnan seurantaan.</p>
          </div>
          <div className="case-example">
            <h3>Projekti numeroina</h3>
            <div className="valonsaralla-metrics">
              {metrics.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
            </div>
            <p className="case-caption">Projektin analyysikoosteen ja paikallisten testien tuloksia. Luvut kuvaavat työn laajuutta, eivät liikenteen tai myynnin kasvua.</p>
          </div>
          <section className="case-architecture modern-seo-framework" aria-labelledby="framework-title">
            <h3 id="framework-title">SEO Framework</h3>
            <p>Viisi toisiaan tukevaa modernin hakunäkyvyyden osa-aluetta.</p>
            <div className="framework-list">
              {framework.map(area => (
                <article key={area.code} className={'framework-item framework-' + area.code.toLowerCase()}>
                  <strong className="framework-code">{area.code}</strong>
                  <div className="framework-content">
                    <h4>{area.title}</h4>
                    <p>{area.subtitle}</p>
                    <h5>Jatkokehitys</h5>
                    <p>{area.next}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <div className="case-architecture">
            <h3>Tekninen toteutus</h3>
            <div className="valonsaralla-methods">
              <div><h4>01 / Kilpailija- ja avainsana-analyysi</h4><p>Kilpailijoiden HTML-sivujen ja kuva-URL-osoitteiden analysointi sekä avainsanojen ja kysymysaiheiden kartoitus sivuston sisältörakenteen tueksi.</p><p className="method-tools"><strong>Työkalut:</strong> Screaming Frog, Ahrefs, Semrush, Python, pandas.</p></div>
              <div><h4>02 / Web-kehitys ja tekninen SEO</h4><p>Astro-pohjaisen verkkosivuston kehitys, palvelukohtaiset sivut, yksilölliset metatiedot, Schema.org-rakenteinen data (JSON-LD) sekä robots.txt- ja sitemap.xml-toteutukset. Julkaisutilaan perustuva indeksoinnin ja analytiikan hallinta.</p><p className="method-tools"><strong>Työkalut:</strong> Astro, TypeScript, CSS, Schema.org, GitHub, Cloudflare Pages.</p></div>
              <div><h4>03 / GEO &amp; AEO</h4><p>Tekoälyhakujen lähtötilanteen testaus ja dokumentointi. Brändimainintojen, suositusten, lähdeviittausten ja vastausten paikkansapitävyyden analysointi.</p><p className="method-tools"><strong>Työkalut:</strong> ChatGPT Search, Google AI Mode.</p></div>
              <div><h4>04 / Laadunvarmistus ja analytiikka</h4><p>Tekniset SEO- ja suorituskykytarkistukset, SEO-tarkistusten automatisointi, CSV- ja JSON-tulosten tuottaminen sekä analyysien visualisointi Power BI -raportissa. Suostumukseen perustuvan Google Analytics 4 -seurannan integrointi, räätälöity WhatsApp- ja Instagram-klikkausseuranta sekä tapahtumien tekninen validointi Chrome DevToolsilla ja GA4:n reaaliaikaisella raportoinnilla.</p><p className="method-tools"><strong>Työkalut:</strong> Lighthouse, Python, Node.js, Power BI, DAX, GA4.</p></div>
            </div>
          </div>
          <ValonsarallaDashboard />
          <div className="case-architecture">
            <h3>Tulokset &amp; vaikuttavuus</h3>
            <div className="valonsaralla-results">
              <div>
                <p>Kärkitavaraa siis.</p>
                <p>Kaikki 11 sisältösivua läpäisivät automatisoidun teknisen SEO-auditoinnin.</p>
                <p>Google Analytics 4 ja Google Business Profile otettiin käyttöön osana asiakkaan digitaalisen näkyvyyden kehittämistä.</p>
                <p>Orgaanisen hakunäkyvyyden, tekoälyhakujen ja asiakashankinnan vaikuttavuuden mittaaminen jatkuu datan kertyessä.</p>
              </div>
              {lighthouseImage && <figure className="valonsaralla-lighthouse">
                <a className="design-gallery-image" href={lighthouseImage} target="_blank" rel="noopener noreferrer"><img src={lighthouseImage} alt="PageSpeed Insights - mobiilitesti 15.12.2026: Performance, Accessibility, Best Practices ja SEO 100/100, Agent Readiness 3/3" loading="lazy" decoding="async"/></a>
                <figcaption><a href={lighthouseImage} target="_blank" rel="noopener noreferrer">Lighthouse - mobiilitesti 15.12.2026 <ArrowUpRight size={17} aria-hidden="true"/></a></figcaption>
              </figure>}
            </div>
          </div>
          <section className="case-architecture" aria-labelledby="google-ai-update">
            <h3 id="google-ai-update"><span style={{color:'#4285F4'}}>G</span><span style={{color:'#EA4335'}}>o</span><span style={{color:'#FBBC05'}}>o</span><span style={{color:'#4285F4'}}>g</span><span style={{color:'#34A853'}}>l</span><span style={{color:'#EA4335'}}>e</span> AI Search - päivitys 12/2026</h3>
            <p>Google laajensi joulukuussa 2026 AI Overviews- ja AI Mode -raportointia sekä täydensi tekoälyhakujen optimointiohjeistusta.</p>
            <div className="valonsaralla-methods">
              <div><h4>Sisältö &amp; löydettävyys</h4><p>Omaperäinen, hyödyllinen sisältö, asiantuntijuus, tekninen SEO ja laadukas kuva- ja videosisältö tukevat löydettävyyttä myös tekoälyhauissa.</p><p style={{marginTop:12}}><em><span aria-hidden="true">→</span>{' '}Kun asiakas kysyy Googlen tekoälyltä, missä Huittisissa voi käydä perhekuvauksessa, valokuvaajan omat työnäytteet, ajantasainen hinnasto ja kuvauspalvelujen selkeät kuvaukset tarjoavat hyödyllistä lähdeaineistoa.</em></p></div>
              <div><h4>AI Search Analytics</h4><p>AI-hakujen näyttökerrat, klikkaukset ja CTR. Aihekohtaisten hakuryhmien ja näyttöosuuksien raportointi otetaan käyttöön asteittain.</p><p style={{marginTop:12}}><em><span aria-hidden="true">→</span>{' '}Jos perhekuvaussivu saa AI-hauissa 100 näyttökertaa ja 5 klikkausta, CTR on 5 %. Aiheryhmistä voidaan seurata esimerkiksi perhekuvaukseen liittyvää näkyvyyttä, jos raportti ja riittävä aineisto ovat saatavilla.</em></p></div>
              <div><h4>Cross-platform visibility</h4><p>Verkkosivuston ja vahvistettujen sosiaalisen median tilien, kuten Instagramin, hakunäkyvyyden seuranta. Yhdistetyt raportit laajenevat asteittain.</p><p style={{marginTop:12}}><em><span aria-hidden="true">→</span>{' '}Valonsarallan verkkosivuston ja Instagramin kautta Google-hausta saadut klikkaukset voidaan nähdä samassa raportissa, kun molemmat kohteet on vahvistettu ja ryhmäraportointi on käytössä. Kyse ei ole Instagramin sisäisestä analytiikasta.</em></p></div>
              <div><h4>API &amp; Automation</h4><p>9.12.2026 julkaistu Search Console API -uudistus mahdollistaa AI-hakudatan ohjelmallisen keräämisen parametrilla <code>scope: generativeAi</code>. Yksittäisiä hakukysymyksiä tai keskimääräistä hakusijoitusta ei palauteta.</p><p style={{marginTop:12}}><em><span aria-hidden="true">→</span>{' '}Python-skripti voisi hakea viikoittain perhe- ja lapsikuvaussivujen AI-hakujen näyttökerrat ja klikkaukset suoraan rajapinnasta Power BI -raportointiin ilman manuaalista CSV-vientiä.</em></p></div>
            </div>
            <div style={{marginTop:28,paddingTop:20,borderTop:'1px solid #ffffff19'}}>
              <h4 style={{fontWeight:500,margin:'0 0 10px'}}>Valonsaralla - jatkokehitys</h4>
              <p>Suunnitelmana on yhdistää Search Console API analytiikkaratkaisuun ja kehittää MCP-pohjainen SEO-agentti AI-hakunäkyvyyden seurantaan, data-analyysiin ja SEO-kehitysehdotusten tuottamiseen julkaisun jälkeen.</p><p><em><span aria-hidden="true">→</span>{' '}Jos AI-hakujen näyttökerrat kasvavat mutta klikkauksia tulee vähän, agentti voisi nostaa kyseisen palvelusivun tarkasteltavaksi ja ehdottaa sisällön tai otsikoinnin kehittämistä.</em></p>
              <p className="case-caption">Lähteet: Google Search Central, joulukuu 2026.<br/>
                <a style={{textDecoration:'underline'}} href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">AI-hakuoptimoinnin ohjeistus</a> ·{' '}
                <a style={{textDecoration:'underline'}} href="https://developers.google.com/search/blog/2026/12/search-generative-ai-insights" target="_blank" rel="noopener noreferrer">Search Consolen AI-raportit (1.12.)</a> ·{' '}
                <a style={{textDecoration:'underline'}} href="https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms" target="_blank" rel="noopener noreferrer">API-uudistus (9.12.)</a>
              </p>
            </div>
          </section>
          <p className="case-disclaimer">Julkaisua edeltävä analyysi ja toteutus. Hakusijoitusten, orgaanisen liikenteen tai myynnin kasvua ei ole osoitettu.</p>
        </div>
      </section>
    </>
  );
}
