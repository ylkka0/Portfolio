import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { geo, prompts, keywords, seo, performanceBenchmark } from './valonsarallaData';

type Bar = { label: string; value: number; display?: string };
const number = (n: number) => n.toLocaleString('fi-FI', {maximumFractionDigits: 2});
const percent = (n: number, d: number) => d ? number(n / d * 100) + ' %' : '–';
const countBy = (values: string[]) => Object.entries(values.reduce<Record<string, number>>((acc, value) => {acc[value] = (acc[value] || 0) + 1; return acc;}, {})).map(([label,value]) => ({label,value})).sort((a,b) => b.value-a.value || a.label.localeCompare(b.label,'fi'));
const platforms = [...new Set(geo.map(row=>row.platform))];
const clusters = [...new Set(keywords.map(row=>row.cluster))];
const evidence = [...new Set(keywords.map(row=>row.evidence))];
const reportTitles = ['AI SEO Intelligence','Technical SEO Intelligence','Keyword Intelligence','Performance & Agent Intelligence'];
const screenshots = import.meta.glob<string>('./images/valonsaralla-*.webp', { eager: true, query: '?url', import: 'default' });
const photos = [
  {title:reportTitles[0],file:'./images/valonsaralla-geo.webp'},
  {title:reportTitles[1],file:'./images/valonsaralla-technical.webp'},
  {title:reportTitles[2],file:'./images/valonsaralla-keywords.webp'},
  {title:reportTitles[3],file:'./images/valonsaralla-performance.webp'},
];

function Stat({label,value}: {label:string;value:string|number}) {
  return <div className="bi-stat"><span>{label}</span><strong>{value}</strong></div>;
}
function Bars({title, rows, max, onSelect, selected}: {title:string;rows:Bar[];max?:number;onSelect?:(label:string)=>void;selected?:string}) {
  const scale = max ?? Math.max(1,...rows.map(row=>row.value));
  return <div className="bi-panel"><h4>{title}</h4>
    <div className="bi-bars">{rows.length ? rows.map(row => {
      const content = <><span className="bi-bar-label">{row.label}</span><span className="bi-track"><span style={{width:Math.max(0,Math.min(100,row.value/scale*100))+'%'}}/></span><span className="bi-bar-value">{row.display ?? number(row.value)}</span></>;
      return onSelect ? <button type="button" className="bi-bar" key={row.label} aria-pressed={selected===row.label} onClick={()=>onSelect(row.label)}>{content}</button> : <div className="bi-bar" key={row.label}>{content}</div>;
    }) : <p>Ei havaintoja tällä rajauksella.</p>}</div>
  </div>;
}
function GeoReport() {
  const [platform,setPlatform]=useState('');
  const [prompt,setPrompt]=useState('');
  const filtered=geo.filter(row=>(!platform||row.platform===platform)&&(!prompt||row.prompt===prompt));
  const nonbranded=filtered.filter(row=>!row.branded);
  const bars=platforms.map(label=>{const rows=nonbranded.filter(row=>row.platform===label);const mentions=rows.reduce((n,row)=>n+row.mentioned,0);return {label,value:rows.length?mentions/rows.length*100:0,display:percent(mentions,rows.length)};});
  const candidates=countBy(filtered.flatMap(row=>row.candidates));
  return <>
    <p className="bi-geo-intro">Testasin neljä kysymystä kahdella alustalla ennen varsinaista julkaisua. Kuudessa brändittömässä hakutestissä Valonsaralla mainittiin kerran. Kahdessa brändikohtaisessa haussa yritys mainittiin molemmissa, mutta esim. täsmällisiä yrityskohtaisia hintoja ei saatu.</p>
    <div className="bi-filters">
      <label>AI-alusta<select value={platform} onChange={e=>setPlatform(e.target.value)}><option value="">Kaikki alustat</option>{platforms.map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Hakukysymys<select value={prompt} onChange={e=>setPrompt(e.target.value)}><option value="">Kaikki kysymykset</option>{prompts.map(([id,text])=><option key={id} value={id}>{text}</option>)}</select></label>
      <button type="button" onClick={()=>{setPlatform('');setPrompt('')}}>Tyhjennä</button>
    </div>
    <div className="bi-stats"><Stat label="AI-hakutestit" value={filtered.length}/><Stat label="Bränditön näkyvyys" value={percent(nonbranded.reduce((n,row)=>n+row.mentioned,0),nonbranded.length)}/><Stat label="Brändimaininnat" value={percent(filtered.reduce((n,row)=>n+row.mentioned,0),filtered.length)}/><Stat label="Oman sivuston viittaukset" value={filtered.reduce((n,row)=>n+row.websiteCited,0)}/></div>
    <div className="bi-chart-grid"><Bars title="Bränditön näkyvyys alustoittain" rows={bars} max={100} onSelect={label=>setPlatform(platform===label?'':label)} selected={platform}/><Bars title="Ehdokasmaininnat AI-vastauksissa" rows={candidates}/></div>
    <p className="case-caption">Lähtötilanne 11.12.2026. Maininnat kuvaavat tämän testikierroksen vastauksia, eivät yleistä näkyvyyttä.</p>
  </>;
}
function TechnicalReport() {
  const [business,setBusiness]=useState('');
  const rows=seo.filter(row=>!business||row.business===business);
  const bars=(field:'h1'|'description')=>rows.map(row=>({label:row.business,value:row[field]/row.eligible*100,display:percent(row[field],row.eligible)})).sort((a,b)=>b.value-a.value);
  return <>
    <div className="bi-filters"><label>Yritys<select value={business} onChange={e=>setBusiness(e.target.value)}><option value="">Kaikki yritykset</option>{seo.map(row=><option key={row.business}>{row.business}</option>)}</select></label><button type="button" onClick={()=>setBusiness('')}>Tyhjennä</button></div>
    <div className="bi-stats"><Stat label="HTML-sivut" value={rows.reduce((n,row)=>n+row.pages,0)}/><Stat label="Puuttuvat H1-otsikot" value={rows.reduce((n,row)=>n+row.h1,0)}/><Stat label="Toistuvat metakuvaukset" value={rows.reduce((n,row)=>n+row.description,0)}/></div>
    <div className="bi-chart-grid"><Bars title="Puuttuvat H1-otsikot" rows={bars('h1')} max={100} onSelect={label=>setBusiness(business===label?'':label)} selected={business}/><Bars title="Toistuvat metakuvaukset" rows={bars('description')} max={100} onSelect={label=>setBusiness(business===label?'':label)} selected={business}/></div>
    <div className="bi-table-wrap"><table className="bi-table"><caption>Tekninen SEO-vertailu</caption><thead><tr>{['Yritys','HTML-sivut','Puuttuva H1','Toistuva title','Toistuva metakuvaus','Mittaus'].map(label=><th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.business}><th scope="row">{row.business}</th><td>{row.pages}</td><td>{row.h1}</td><td>{row.title}</td><td>{row.description}</td><td>{row.mode==='Local preview'?'Paikallinen preview':'Julkinen crawl'}</td></tr>)}</tbody></table></div>
    <p className="case-caption">Kilpailijat: 8.12.2026, Screaming Frog / Python. Valonsaralla: 11.12.2026, paikallinen HTML-tarkistus. Eri mittausmenetelmät; tulokset eivät osoita hakusijoitusten paranemista.</p>
  </>;
}
function KeywordReport() {
  const [cluster,setCluster]=useState('');
  const [intent,setIntent]=useState('');
  const [status,setStatus]=useState('');
  const [search,setSearch]=useState('');
  const rows=keywords.filter(row=>(!cluster||row.cluster===cluster)&&(!intent||row.intent===intent)&&(!status||row.evidence===status)&&row.keyword.toLocaleLowerCase('fi').includes(search.toLocaleLowerCase('fi')));
  return <>
    <div className="bi-filters">
      <label>Avainsanaryhmä<select value={cluster} onChange={e=>setCluster(e.target.value)}><option value="">Kaikki ryhmät</option>{clusters.map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Hakuintentio<select value={intent} onChange={e=>setIntent(e.target.value)}><option value="">Kaikki intentiot</option><option>Commercial</option><option>Informational</option></select></label>
      <label>Havainnon tyyppi<select value={status} onChange={e=>setStatus(e.target.value)}><option value="">Kaikki tyypit</option>{evidence.map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Avainsanahaku<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Hae avainsanaa"/></label>
      <button type="button" onClick={()=>{setCluster('');setIntent('');setStatus('');setSearch('')}}>Tyhjennä</button>
    </div>
    <div className="bi-stats"><Stat label="Avainsanat ja kysymysaiheet" value={rows.length}/><Stat label="Havaitut avainsanat" value={rows.filter(row=>row.evidence==='Havaittu').length}/></div>
    <div className="bi-chart-grid"><Bars title="Avainsanaryhmät" rows={countBy(rows.map(row=>row.cluster))} onSelect={label=>setCluster(cluster===label?'':label)} selected={cluster}/><Bars title="Hakuintentiot" rows={countBy(rows.map(row=>row.intent)).map(row=>({...row,display:row.value+' ('+percent(row.value,rows.length)+')'}))} onSelect={label=>setIntent(intent===label?'':label)} selected={intent}/></div>
    <div className="bi-table-wrap"><table className="bi-table"><caption>Avainsanakartoitus ({rows.length})</caption><thead><tr>{['Avainsana','Ryhmä','Intentio','Kuukausivolyymi','Havaintotyyppi','Ehdotettu kohdesivu'].map(label=><th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.keyword}><th scope="row">{row.keyword}</th><td>{row.cluster}</td><td>{row.intent}</td><td>{row.volume||'–'}</td><td>{row.evidence}</td><td>{row.target}</td></tr>)}</tbody></table>{!rows.length&&<p>Ei avainsanoja tällä rajauksella.</p>}</div>
    <p className="case-caption">Ahrefs-havaintoja 18. Muut ovat tutkimusehdotuksia tai asiakkaan kysymysaiheita. Puuttuva volyymi ei tarkoita nollaa. Kohdesivut ovat suunnitelmia, eivät mitattuja hakusijoituksia.</p>
  </>;
}

const performanceMetrics = [
  { key: 'performance', label: 'Performance' },
  { key: 'accessibility', label: 'Accessibility' },
  { key: 'bestPractices', label: 'Best Practices' },
  { key: 'seo', label: 'SEO' },
] as const;
type PerformanceMetric = typeof performanceMetrics[number]['key'];

function PerformanceReport() {
  const [metric, setMetric] = useState<PerformanceMetric>('performance');
  const current = performanceMetrics.find(item => item.key === metric)!;
  const own = performanceBenchmark[0];
  const rows = performanceBenchmark.flatMap(row => {
    const score = row[metric];
    return score === null ? [] : [{ label: row.business, value: score }];
  }).sort((a,b) => b.value - a.value);
  const missing = performanceBenchmark.filter(row => row[metric] === null).map(row => row.business);
  return <div className="bi-performance-report">
    <div className="bi-stats bi-performance-stats">
      {performanceMetrics.map(item => <Stat key={item.key} label={item.label} value={own[item.key] ?? '–'}/>)}
      <Stat label="Agent Readiness" value="3/3"/>
    </div>
    <div className="bi-filters bi-performance-filters">
      <label>Vertailtava mittari
        <select value={metric} onChange={e => setMetric(e.target.value as PerformanceMetric)}>
          {performanceMetrics.map(item => <option key={item.key} value={item.key}>{item.label}</option>)}
        </select>
      </label>
    </div>
    <Bars title={'Mobile ' + current.label + ' - Competitive Benchmark'} rows={rows} max={100}/>
    {missing.length > 0 && <p className="case-caption">Mittaus puuttuu: {missing.join(', ')}.</p>}
    <p className="case-caption">PageSpeed Insights · Mobile Lab Data · Joulukuu 2026 · Ennen GA4-päivitystä</p>
  </div>;
}

export default function ValonsarallaDashboard() {
  const [view,setView]=useState(0);
  const available=photos.filter(photo=>screenshots[photo.file]);
  return <section className="case-architecture bi-section" aria-labelledby="bi-heading">
    <h3 id="bi-heading">BI &amp; Analytiikka</h3>
    <p>Interaktiivinen verkkoversio alkuperäisten Power BI -raporttien aineistosta.</p>
    <div className="bi-dashboard">
      <div className="bi-tabs" role="group" aria-label="Valitse raporttinäkymä">{reportTitles.map((label,i)=><button type="button" key={label} aria-pressed={view===i} onClick={()=>setView(i)}>{label}</button>)}</div>
      <h4 className="bi-report-title">{reportTitles[view]}</h4>
      {view===0?<GeoReport/>:view===1?<TechnicalReport/>:view===2?<KeywordReport/>:<PerformanceReport/>}
    </div>
    {available.length>0&&<div className="bi-originals"><h3>Alkuperäiset Power BI -raportit</h3><p>Kuvakaappaukset itse rakennetuista raporteista.</p><div className="bi-photo-grid">{available.map(photo=><figure key={photo.file}><a href={screenshots[photo.file]} target="_blank" rel="noopener noreferrer"><img src={screenshots[photo.file]} alt={photo.title+' - Power BI -raportti'} loading="lazy"/></a><figcaption style={{display:"flex",alignItems:"center",gap:8}}>{photo.title}<ArrowUpRight size={17} aria-hidden="true"/></figcaption></figure>)}</div></div>}
  </section>;
}
