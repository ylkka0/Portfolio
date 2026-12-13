import ValonsarallaDashboard from './ValonsarallaDashboard';

const metrics = [
  ['453', 'Kilpailijoiden HTML-sivua analysoitu'],
  ['284', 'Kuva-URL-osoitetta analysoitu'],
  ['10/10', 'Sivua läpäisi paikallisen SEO-tarkistuksen'],
  ['8', 'Dokumentoitua AI-hakutestiä'],
  ['37', 'Avainsanaa ja kysymysaihetta'],
  ['3', 'Power BI -raporttisivua'],
];

const framework = [
  { code: 'SEO', title: 'Search Engine Optimization', subtitle: 'Hakukonenäkyvyys', done: 'Kolmen kilpailijan tekninen analyysi, avainsanatutkimus, yksilölliset metatiedot, H1-otsikot, sisäinen linkitys sekä sitemap- ja robots-toteutukset.', next: 'Tuotantosivuston indeksoinnin, hakusijoitusten ja orgaanisen liikenteen seuranta Search Consolessa.' },
  { code: 'AEO', title: 'Answer Engine Optimization', subtitle: 'Vastauksiin optimoitu sisältö', done: 'Avainsanojen ja asiakkaiden kysymysaiheiden kartoitus sekä palvelukohtaisten sisältöjen suunnittelu vastaamaan tiedontarpeisiin.', next: 'Kysymys-vastaussisältöjen täydentäminen ja vastausten löydettävyyden testaaminen julkaisun jälkeen.' },
  { code: 'GEO', title: 'Generative Engine Optimization', subtitle: 'Tekoälyn maininnat ja suositukset', done: 'Kahdeksan AI-hakutestiä ChatGPT Searchissa ja Google AI Modessa. Brändimainintojen, suositusten, lähdeviittausten ja vastausten tarkkuuden dokumentointi.', next: 'Samojen hakutestien toistaminen julkaisun jälkeen sekä näkyvyyden muutosten analysointi.' },
  { code: 'AIO', title: 'AI Optimization', subtitle: 'Tekoälylle ymmärrettävä sisältö', done: 'Selkeä palvelusivurakenne, yhdenmukaiset yritys- ja palvelutiedot sekä jäsennettävä JSON-LD kaikilla kymmenellä HTML-sivulla.', next: 'Yritystietojen oikeellisuuden ja yhdenmukaisuuden varmistaminen sekä AI-vastausten lähteiden seuranta. Rakenteinen data ei takaa AI-näkyvyyttä.' },
  { code: 'SXO', title: 'Search Experience Optimization', subtitle: 'Käyttäjäkokemus ja konversiot', done: 'Palvelukohtaiset sivut, hinnasto ja yhteydenottopolku sekä suostumukseen perustuvan GA4-analytiikan tekninen valmius.', next: 'Kuvien, suorituskyvyn ja yhteydenottolomakkeen lopullinen testaus sekä yhteydenottojen ja konversioiden mittaaminen.' },
];

export default function ValonsarallaPage() {
  return (
    <>
      <div className="container case-back"><a href="./index.html#projektit">← Takaisin projekteihin</a></div>
      <section id="valonsaralla" className="section case-section">
        <div className="container case-layout masadesk-case valonsaralla-case">
          <div className="case-intro">
            <h1><span className="case-title-name valonsaralla-title-name project-name" data-project="valonsaralla">Valonsaralla</span> - <span className="case-title-subtitle valonsaralla-title-subtitle">Modern AI SEO &amp; Intelligence</span></h1>
            <p>Asiakasprojekti, jossa yhdistyvät verkkosivuston kehitys, hakukoneoptimointi, tekoälyhaut ja data-analytiikka.</p>
            <p className="case-technologies">Astro · TypeScript · Python · SEO · GEO · AEO · Power BI · Cloudflare Pages</p>
            <h3>Projektin tavoite</h3>
            <p>Rakensin Huittisissa ja Satakunnassa toimivalle valokuvaajalle verkkosivuston, jonka löydettävyyttä voidaan kehittää perinteisien hakukoneiden lisäksi tekoälypohjaisissa hakupalveluissa.</p>
            <p>Tavoitteena oli tehdä ratkaisuja kilpailija- ja hakudatan perusteella, valmistella tekninen SEO sekä dokumentoida lähtötilanne ennen varsinaista julkaisua.</p>
          </div>
          <div className="case-example">
            <h3>Projekti numeroina</h3>
            <div className="valonsaralla-metrics">
              {metrics.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
            </div>
            <p className="case-caption">Projektin analyysikoosteen ja paikallisten testien tuloksia. Luvut kuvaavat työn laajuutta, eivät liikenteen tai myynnin kasvua.</p>
          </div>
          <div className="case-architecture">
            <h3>Tekninen toteutus</h3>
            <div className="valonsaralla-methods">
              <div><h4>01 / Kilpailija- ja avainsana-analyysi</h4><p>Kilpailijoiden HTML-sivujen ja kuva-URL-osoitteiden analysointi sekä avainsanojen ja kysymysaiheiden kartoitus sivuston sisältörakenteen tueksi.</p><p className="method-tools"><strong>Työkalut:</strong> Screaming Frog, Ahrefs, Semrush, Python, pandas.</p></div>
              <div><h4>02 / Web-kehitys ja tekninen SEO</h4><p>Astro-pohjaisen verkkosivuston kehitys, palvelukohtaiset sivut, yksilölliset metatiedot, Schema.org-rakenteinen data (JSON-LD) sekä robots.txt- ja sitemap.xml-toteutukset. Julkaisutilaan perustuva indeksoinnin ja analytiikan hallinta.</p><p className="method-tools"><strong>Työkalut:</strong> Astro, TypeScript, CSS, Schema.org, GitHub, Cloudflare Pages.</p></div>
              <div><h4>03 / GEO &amp; AEO</h4><p>Tekoälyhakujen lähtötilanteen testaus ja dokumentointi. Brändimainintojen, suositusten, lähdeviittausten ja vastausten paikkansapitävyyden analysointi.</p><p className="method-tools"><strong>Työkalut:</strong> ChatGPT Search, Google AI Mode.</p></div>
              <div><h4>04 / Laadunvarmistus ja analytiikka</h4><p>Tekniset SEO- ja suorituskykytarkistukset, SEO-tarkistusten automatisointi, CSV- ja JSON-tulosten tuottaminen sekä analyysien visualisointi Power BI -raportissa. Suostumukseen perustuvan GA4-seurannan tekninen valmistelu.</p><p className="method-tools"><strong>Työkalut:</strong> Lighthouse, Python, Node.js, Power BI, DAX, GA4.</p></div>
            </div>
          </div>
          <section className="case-architecture modern-seo-framework" aria-labelledby="framework-title">
            <h3 id="framework-title">Modern SEO Framework</h3>
            <p>Valonsarallan toteutus viiden toisiaan tukevan osa-alueen kautta.</p>
            <div className="framework-list">
              {framework.map(area => (
                <article key={area.code} className={'framework-item framework-' + area.code.toLowerCase()}>
                  <div className="framework-header">
                    <strong className="framework-code">{area.code}</strong>
                    <div><h4>{area.title}</h4><p>{area.subtitle}</p></div>
                  </div>
                  <div className="framework-details">
                    <div><h5>Toteutettu</h5><p>{area.done}</p></div>
                    <div><h5>Jatkokehitys</h5><p>{area.next}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <div className="case-architecture">
            <h3>Konkreettinen esimerkki - AI-hakujen lähtötilanne</h3>
            <p>Testasin 11.12.2026 neljä kysymystä kahdella alustalla ennen varsinaista julkaisua. Kuudessa brändittömässä hakutestissä Valonsaralla mainittiin kerran. Kahdessa brändikohtaisessa haussa yritys mainittiin molemmissa, mutta täsmällisiä yrityskohtaisia hintoja ei saatu.</p>
            <div className="valonsaralla-baseline">
              <div><span>Brändittömät haut</span><strong>1 / 6</strong><small>Brändimaininnat</small></div>
              <div><span>Brändikohtaiset haut</span><strong>2 / 2</strong><small>Brändimaininnat</small></div>
            </div>
            <p className="case-caption">Pieni, vaihteleva testiotanta. Ei yleinen näkyvyyspisteytys eikä näyttö optimoinnin vaikutuksesta.</p>
          </div>
          <ValonsarallaDashboard />
          <div className="case-outcome">
            <h3>Lopputulos</h3>
            <p>Verkkosivuston esikatseluversio, tekninen SEO-pohja, dokumentoitu AI-hakujen lähtötilanne ja kolmisivuinen Power BI -raportti.</p>
            <p>Paikallisessa tarkistuksessa 11.12.2026 kaikki kymmenen HTML-sivua sisälsivät otsikon, metakuvauksen ja yhden H1-otsikon. JSON-LD oli jäsennettävissä kaikilla kymmenellä sivulla. Testissä ei löytynyt sen määrittelemiä virheitä.</p>
          </div>
          <div className="case-learning">
            <h3>Mitä opin?</h3>
            <p>Projektissa yhdistin verkkokehityksen, teknisen SEO:n, kilpailijadatan analysoinnin ja AI-hakujen arvioinnin samaan kokonaisuuteen.</p>
            <p>Keskeinen oppi oli erottaa tekninen julkaisukunto, tekoälyhakujen lähtötilanne ja myöhemmin mitattavat liiketoimintatulokset toisistaan.</p>
          </div>
          <p className="case-disclaimer">Projektin rajaus: Julkaisua edeltävä analyysi ja toteutus. Hakusijoitusten, orgaanisen liikenteen tai myynnin kasvua ei ole osoitettu. Paikallinen tarkistus ei ole kattava SEO-, saavutettavuus- tai suorituskykyauditointi.</p>
        </div>
      </section>
    </>
  );
}
