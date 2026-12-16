// Selected portfolio-safe fields from GEO_Tests.csv, GEO_Mentions.csv, Keywords.csv and Technical_SEO.csv.
// Pre-launch snapshot, 8–11 December 2026; no live search or traffic data.
export const prompts = [
  [
    "P01",
    "Suosittele lapsikuvaajia Huittisista ja muualta Satakunnasta."
  ],
  [
    "P02",
    "Ketkä valokuvaajat tarjoavat odotuskuvauksia Satakunnassa?"
  ],
  [
    "P03",
    "Suosittele perhekuvaajia Satakunnasta."
  ],
  [
    "P10",
    "Mitä valokuvauspalveluita Valonsaralla Huittisissa tarjoaa ja mitä ne maksavat?"
  ]
];
export const geo = [
  {
    "prompt": "P01",
    "platform": "ChatGPT Search",
    "mentioned": 0,
    "candidates": [
      "Fotokata",
      "Mediamaisen",
      "Sade Art Studio",
      "Valokuvaus Sanni K",
      "Eeva Meusel Photography",
      "Jasmine Grahn",
      "Jonnakphotograph",
      "Kankaanpään Valokuvaamo"
    ],
    "websiteCited": 0,
    "branded": false
  },
  {
    "prompt": "P01",
    "platform": "Google AI Mode",
    "mentioned": 1,
    "candidates": [
      "Kiia Lindberg Photography",
      "Kuvapassi",
      "Fotokata",
      "Margarita Vedru",
      "Valokuvaus Nella Amanda",
      "Valokuvaus Nelly",
      "Janika Salmi",
      "Valokuvaus Susanna Laine",
      "Jonnakphotograph",
      "Valokuvaus Ulla Jokela",
      "Kankaanpään Valokuvaamo",
      "Valonsaralla"
    ],
    "websiteCited": 0,
    "branded": false
  },
  {
    "prompt": "P02",
    "platform": "ChatGPT Search",
    "mentioned": 0,
    "candidates": [
      "Anni Emilia",
      "Janika Salmi",
      "Valokuvaus Milja R",
      "Valokuvaus Nelly",
      "Jasmine Grahn",
      "Margarita Vedru",
      "Valokuvaus Sanna",
      "Jonnakphotograph",
      "AaVekellari",
      "Sade Art Studio",
      "Kankaanpään Valokuvaamo"
    ],
    "websiteCited": 0,
    "branded": false
  },
  {
    "prompt": "P02",
    "platform": "Google AI Mode",
    "mentioned": 0,
    "candidates": [
      "Anni Emilia",
      "Margarita Vedru",
      "Janika Salmi",
      "Valokuvaus Milja R",
      "Valokuvaus Jemina",
      "Linda Kovasin",
      "AaVekellari"
    ],
    "websiteCited": 0,
    "branded": false
  },
  {
    "prompt": "P03",
    "platform": "ChatGPT Search",
    "mentioned": 0,
    "candidates": [
      "Jasmine Grahn",
      "Sarita Pirhonen Photography",
      "Ella Natalie Photography",
      "Anni Emilia",
      "Valokuvaus Sanni K",
      "Fotokata",
      "Jonnakphotograph"
    ],
    "websiteCited": 0,
    "branded": false
  },
  {
    "prompt": "P03",
    "platform": "Google AI Mode",
    "mentioned": 0,
    "candidates": [
      "Anni Emilia",
      "Margarita Vedru",
      "Jasmine Grahn",
      "Valokuvaus Nella Amanda",
      "Janika Salmi",
      "Iki Image",
      "Valokuvaus Milja R",
      "Visuals by Janina",
      "Jonnakphotograph"
    ],
    "websiteCited": 0,
    "branded": false
  },
  {
    "prompt": "P10",
    "platform": "ChatGPT Search",
    "mentioned": 1,
    "candidates": [],
    "websiteCited": 0,
    "branded": true
  },
  {
    "prompt": "P10",
    "platform": "Google AI Mode",
    "mentioned": 1,
    "candidates": [],
    "websiteCited": 0,
    "branded": true
  }
];
export const keywords = [
  {
    "keyword": "lapsikuvaus",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "lapsikuvaus miljöössä",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "lapsikuvaus studiossa",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "lapsikuvaus ulkona",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "lapsikuvaus rekvisiitta",
    "cluster": "Lapsikuvaus",
    "intent": "Informational",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "odotuskuvaus",
    "cluster": "Odotuskuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/odotuskuvaus/"
  },
  {
    "keyword": "odotuskuvaus mekko",
    "cluster": "Odotuskuvaus",
    "intent": "Informational",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/odotuskuvaus/"
  },
  {
    "keyword": "odotuskuvaus vaatteet",
    "cluster": "Odotuskuvaus",
    "intent": "Informational",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/odotuskuvaus/"
  },
  {
    "keyword": "perhekuvaus",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": ">100",
    "evidence": "Havaittu",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus hinta",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/hinnasto/"
  },
  {
    "keyword": "perhekuvaus studiossa",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus miljöössä",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus miljöö",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus ulkona",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus vaatteet",
    "cluster": "Perhekuvaus",
    "intent": "Informational",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus ideoita",
    "cluster": "Perhekuvaus",
    "intent": "Informational",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "valokuvaaja huittinen",
    "cluster": "Local SEO",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/"
  },
  {
    "keyword": "valokuvaaja satakunta",
    "cluster": "Local SEO",
    "intent": "Commercial",
    "volume": "<100",
    "evidence": "Havaittu",
    "target": "/"
  },
  {
    "keyword": "lapsikuvaaja",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "lapsikuvaus huittinen",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "lapsikuvaus satakunta",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "lapsikuvaus hinta",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/hinnasto/"
  },
  {
    "keyword": "1-vuotiskuvaus",
    "cluster": "Lapsikuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/lapsikuvaus/"
  },
  {
    "keyword": "raskauskuvaus",
    "cluster": "Odotuskuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/odotuskuvaus/"
  },
  {
    "keyword": "odotuskuvaus huittinen",
    "cluster": "Odotuskuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/odotuskuvaus/"
  },
  {
    "keyword": "odotuskuvaus satakunta",
    "cluster": "Odotuskuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/odotuskuvaus/"
  },
  {
    "keyword": "odotuskuvaus hinta",
    "cluster": "Odotuskuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/hinnasto/"
  },
  {
    "keyword": "perhekuvaaja",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus huittinen",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus satakunta",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "perhekuvaus kotona",
    "cluster": "Perhekuvaus",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/perhekuvaus/"
  },
  {
    "keyword": "valokuvaus huittinen",
    "cluster": "Local SEO",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/"
  },
  {
    "keyword": "valokuvaus satakunta",
    "cluster": "Local SEO",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/"
  },
  {
    "keyword": "valokuvausstudio huittinen",
    "cluster": "Local SEO",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/studio/"
  },
  {
    "keyword": "luonnonvalostudio huittinen",
    "cluster": "Local SEO",
    "intent": "Commercial",
    "volume": "",
    "evidence": "Tutkimusehdokas",
    "target": "/studio/"
  },
  {
    "keyword": "Kuinka kauan kuvaus kestää?",
    "cluster": "Yleiset palvelukysymykset",
    "intent": "Informational",
    "volume": "",
    "evidence": "Asiakkaan kertoma usein kysytty aihe",
    "target": "/hinnasto/"
  },
  {
    "keyword": "Milloin saan valmiit kuvat?",
    "cluster": "Yleiset palvelukysymykset",
    "intent": "Informational",
    "volume": "",
    "evidence": "Asiakkaan kertoma usein kysytty aihe",
    "target": "/hinnasto/"
  }
];
export const seo = [
  {
    "business": "Janika Salmi",
    "pages": 10,
    "h1": 5,
    "title": 0,
    "description": 0,
    "missingTitles": 0,
    "eligible": 10,
    "mode": "Public crawl"
  },
  {
    "business": "AaVekellari",
    "pages": 430,
    "h1": 1,
    "title": 38,
    "description": 424,
    "missingTitles": 0,
    "eligible": 430,
    "mode": "Public crawl"
  },
  {
    "business": "Jasmine Grahn",
    "pages": 13,
    "h1": 1,
    "title": 0,
    "description": 0,
    "missingTitles": 0,
    "eligible": 13,
    "mode": "Public crawl"
  },
  {
    "business": "Valonsaralla",
    "pages": 10,
    "h1": 0,
    "title": 0,
    "description": 0,
    "missingTitles": 0,
    "eligible": 10,
    "mode": "Local preview"
  }
];

// Recorded December 2026 mobile PageSpeed Insights benchmark, before GA4 update.
// A null score is an unrecorded measurement, not a zero.
export const performanceBenchmark = [
  { business: 'Valonsaralla', performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
  { business: 'Jasmine Grahn', performance: 87, accessibility: 82, bestPractices: 100, seo: 100 },
  { business: 'Janika Salmi', performance: 72, accessibility: 71, bestPractices: 100, seo: 100 },
  { business: 'AaVekellari', performance: 57, accessibility: 87, bestPractices: 77, seo: null },
];
