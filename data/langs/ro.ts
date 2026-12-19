import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31 decembrie 2027"; // = F.exemptionUntilExtended
const DECISION = "72 de ore"; // = F.decisionTypical
const USD_APPROX = "aproximativ 7–8 dolari americani"; // = F.feeUsdApprox
const STAY_RANGE = "între 30 și 90 de zile"; // = F.stayRange
const STAY_RO = "90 de zile"; // = F.stayByCountry.romania
const CHECKED = "19 decembrie 2026";

const SRC_EXTENSION = {
  label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
  url: F.exemptionExtensionNoticeUrl,
};
const SRC_LIST = {
  label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
  url: F.exemptionListUrl,
};
const SRC_STAY = {
  label: "K-ETA — Eligible countries and allowed period of stay",
  url: F.stayByCountryUrl,
};

/**
 * ルーマニア語（/ro/）。読者＝ルーマニアのパスポート保持者。
 *
 * ⚠️ ルーマニアは K-ETA 一時免除の22か国・地域に**入っていない**（韓国大使館の一覧・2026-12-19確認）。
 *    読者にとっての事実は「ルーマニア旅券なら搭乗前に K-ETA が必要」（17歳以下・65歳以上〔入国日基準〕、査証所持者を除く）。
 *    独・伊版の「いまは不要」を書き写さない。2027-12-31 の免除延長は読者には関係しない一般情報として扱う。
 * ⚠️ 滞在日数は F.stayByCountry.romania（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体はルーマニア政府系渡航情報の丁寧体（dumneavoastră／非人称）。
 */
export const ro: LangContent = {
  code: "ro",
  htmlLang: "ro",
  label: "Română",
  audience: "România",
  meta: {
    title: "Cu pașaport românesc aveți nevoie de K-ETA înainte de îmbarcare — taxă, termene și excepții",
    description: `Cu pașaport românesc aveți nevoie de K-ETA înainte de îmbarcarea spre Coreea de Sud: România nu figurează pe lista țărilor scutite temporar. Taxa oficială ${F.fee}, valabilitate ${F.validYears} ani, cerere numai pe ${F.officialHost}.`,
  },
  header: {
    site: "Ghid K-ETA",
    tagline: "Coreea de Sud · Autorizație electronică de călătorie (K-ETA)",
    official: "Site oficial",
  },
  hero: {
    eyebrow: "Coreea de Sud · Autorizație electronică de călătorie · K-ETA",
    h1Before: "Cu pașaport românesc ",
    h1Highlight: "aveți nevoie de K-ETA",
    h1After: " înainte de îmbarcare",
    lead: `Coreea de Sud a suspendat temporar obligația K-ETA pentru anumite țări și regiuni până la ${EXEMPT_UNTIL}, însă România nu figurează pe această listă. Cu pașaport românesc trebuie să obțineți K-ETA înainte de îmbarcare, cu excepția cazului în care, la data intrării, aveți ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult, sau călătoriți cu viză. Taxa oficială: ${F.fee}; valabilitate: ${F.validYears} ani.`,
    ctaPrimary: "Depuneți cererea pe site-ul oficial",
    ctaSecondary: "Am nevoie cu adevărat de K-ETA?",
    disclaimer: "Ghid independent · fără legătură cu guvernul Coreei de Sud · Actualizat",
    imageAlt: "Acoperișul curbat al unui palat coreean, cu panorama orașului Seul în fundal",
  },
  stats: [
    { v: "Obligatorie", l: "înainte de îmbarcare", s: "pentru pașapoartele românești" },
    { v: F.fee, l: "Taxa oficială", s: USD_APPROX },
    { v: `${F.validYears} ani`, l: "Valabilitate", s: "intrări multiple" },
    { v: DECISION, l: "Decizie", s: `depuneți cererea cu cel puțin ${DECISION} înainte` },
  ],
  whatIs: {
    h2: "Am nevoie de K-ETA cu pașaport românesc? Da sau nu?",
    p1: `Da. Pentru a sprijini turismul, Coreea de Sud a suspendat obligația K-ETA pentru anumite țări și regiuni, iar această scutire a fost prelungită de mai multe ori; potrivit anunțului oficial din 23 noiembrie 2026, ea se aplică până la ${EXEMPT_UNTIL}. România nu figurează însă pe lista țărilor scutite publicată de Ambasada Republicii Coreea. Cu pașaport românesc aveți nevoie de o K-ETA aprobată înainte de îmbarcare.`,
    p2: `Nu au nevoie de K-ETA persoanele care, la data intrării, au ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult, nici cele care călătoresc cu viză. Cererea se depune numai pe ${F.officialHost} sau în aplicația oficială. Verificarea decisivă este mesajul afișat în cererea oficială după scanarea paginii cu date a pașaportului: pașapoartele scutite sunt semnalate în acel moment.`,
  },
  features: [
    {
      h: "Excepții: vârsta și viza",
      p: `K-ETA nu se solicită persoanelor care, la data intrării, au ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult, nici celor care intră cu viză. Aceste persoane completează cardul de sosire (disponibil și în format electronic).`,
    },
    {
      h: "K-ETA nu stabilește durata șederii",
      p: `Permite doar îmbarcarea. Durata șederii depinde de regimul de scutire de viză aplicabil cetățeniei dumneavoastră (de regulă ${STAY_RANGE}; pentru pașapoartele românești ${STAY_RO}); decizia privind intrarea aparține controlului la frontieră.`,
    },
    {
      h: "Doar canalele oficiale sunt autentice",
      p: `Cererea se depune exclusiv pe ${F.officialHost} și în aplicația oficială. Taxa oficială este de ${F.fee}. Site-urile care percep sume semnificativ mai mari sunt intermediari.`,
    },
  ],
  eligibility: {
    h2: "Ce trebuie făcut acum",
    lead: `Răspunsul depinde de pașaport, de vârsta la data intrării și de modul de intrare. Ambasada Republicii Coreea a publicat lista țărilor și regiunilor scutite până la ${EXEMPT_UNTIL}; România nu figurează pe ea. Confirmarea definitivă este mesajul afișat în cererea oficială (pe site sau în aplicație) după scanarea pașaportului.`,
    th: ["Situația dumneavoastră", "Aveți nevoie de K-ETA?", "Ce trebuie făcut", "Cost"],
    rows: [
      [
        "Pașaport românesc, intrare fără viză",
        "Da",
        `Cerere pe ${F.officialHost} sau în aplicația oficială, cu cel puțin ${DECISION} înainte de plecare`,
        F.fee,
      ],
      [
        `Pașaport românesc, ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult la data intrării`,
        "Nu",
        "Completarea cardului de sosire (și în format electronic); cererea voluntară este posibilă",
        "0 fără cerere",
      ],
      [
        `Pașaport al unei țări scutite (de exemplu Germania), intrare până la ${EXEMPT_UNTIL}`,
        "Nu",
        "Se poate călători fără cerere; cererea voluntară este posibilă",
        "0 fără cerere",
      ],
      ["Pașaport fără regim de scutire de viză sau călătorie cu viză", "Nu se aplică", "Aveți nevoie de viză, nu de K-ETA", "în funcție de viză"],
    ],
    note: `Lista celor 22 de țări și regiuni scutite a fost publicată de Ambasada Republicii Coreea, iar România nu figurează pe ea. Cifra de 67, des citată, reprezintă potrivit întrebărilor frecvente oficiale numărul țărilor și regiunilor scutite de viză cărora li se aplică K-ETA, nu numărul țărilor scutite. Anunțul oficial privind prelungirea nu enumeră țările: persoanele scutite primesc un mesaj după scanarea paginii cu date a pașaportului în cererea de pe ${F.officialHost}. Verificat la ${CHECKED}.`,
  },
  steps: {
    h2: "Procedura",
    items: [
      {
        h: "Verificați dacă cererea este necesară",
        p: `Cu pașaport românesc este necesară, cu excepția cazurilor legate de vârstă și de viză. Când începeți cererea pe ${F.officialHost} sau în aplicația oficială și scanați pagina cu date a pașaportului, mesajul afișat arată dacă pașaportul beneficiază de scutire.`,
      },
      {
        h: "Folosiți site-ul oficial sau aplicația oficială",
        p: `Singurele canale autentice sunt ${F.officialHost} și aplicația oficială. Taxa oficială este de ${F.fee}; prețurile mai mari includ un comision pentru completarea formularului.`,
      },
      {
        h: "Încărcați fotografia și efectuați plata",
        p: "Introduceți datele din pașaport, fotografia feței și informațiile despre călătorie, apoi plătiți cu cardul. Toate datele trebuie să corespundă exact cu pașaportul.",
      },
      {
        h: "Plecați numai după primirea deciziei",
        p: `Evaluarea durează de regulă până la ${DECISION}, fără garanție. Nu lăsați cererea pentru ziua plecării; în plus, aprobarea nu garantează intrarea în țară.`,
      },
    ],
    cta: `Accesați ${F.officialHost}`,
  },
  rules: {
    h2: "Ce este permis și ce nu",
    allowedH: "Permis",
    allowed: [
      "Turism și vizite la familie și prieteni",
      "Călătorii scurte de afaceri, de exemplu întâlniri și conferințe",
      "Intrări multiple pe durata valabilității",
      "Titularii K-ETA nu completează cardul de sosire",
    ],
    deniedH: "Nepermis",
    denied: [
      "Desfășurarea unei activități lucrative în Coreea de Sud",
      "Șederea peste perioada permisă de regimul de scutire de viză",
      "Folosirea K-ETA în locul unei vize (fără regim de scutire, viza rămâne obligatorie)",
      "Depunerea cererii pe site-uri neoficiale pentru că par mai rapide",
    ],
  },
  border: {
    h2: "După sosire",
    p: "Călătoriți cu același pașaport pe care l-ați indicat în cerere: autorizația este legată electronic de acest document și nu trebuie tipărit nimic. Durata șederii depinde de regimul de scutire de viză; decizia aparține controlului la frontieră, iar o K-ETA aprobată nu garantează intrarea. Titularii K-ETA nu completează cardul de sosire; persoanele care nu au K-ETA (de exemplu, din cauza excepției de vârstă sau pentru că intră cu viză) îl completează, inclusiv în format electronic.",
  },
  faq: {
    h2: "Întrebări frecvente",
    items: [
      {
        q: "Am nevoie de K-ETA cu pașaport românesc?",
        a: `Da. Cu pașaport românesc aveți nevoie de K-ETA înainte de îmbarcare, cu excepția cazului în care, la data intrării, aveți ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult, sau călătoriți cu viză. România nu figurează pe lista țărilor scutite publicată de Ambasada Republicii Coreea; verificarea decisivă este mesajul afișat după scanarea pașaportului în cererea oficială de pe ${F.officialHost}.`,
      },
      {
        q: `Se aplică României scutirea prelungită până la ${EXEMPT_UNTIL}?`,
        a: "Nu. Prelungirea se aplică doar țărilor și regiunilor care beneficiau deja de scutire, iar România nu se numără printre acestea. Orice eventuală modificare trebuie luată în considerare numai după ce apare într-un anunț oficial.",
      },
      {
        q: "Cu cât timp înainte trebuie depusă cererea?",
        a: `De îndată ce călătoria este sigură și cel târziu cu ${DECISION} înainte de plecare. Decizia sosește de regulă în acest interval, fără garanție, iar o procedură accelerată nu există.`,
      },
      {
        q: "Cât costă K-ETA?",
        a: `Taxa oficială este de ${F.fee} (${USD_APPROX}) și se plătește cu cardul la depunerea cererii. Prețurile semnificativ mai mari provin de la intermediari.`,
      },
      {
        q: "Cât timp este valabilă?",
        a: `${F.validYears} ani de la emitere sau până la expirarea pașaportului, dacă aceasta intervine mai devreme. În această perioadă sunt permise intrări multiple.`,
      },
      {
        q: "Cât timp pot rămâne?",
        a: `Nu o stabilește K-ETA, ci regimul de scutire de viză aplicabil cetățeniei dumneavoastră (de regulă ${STAY_RANGE}; pentru pașapoartele românești site-ul oficial indică ${STAY_RO}). Durata efectivă a șederii este stabilită de controlul la frontieră.`,
      },
      {
        q: "Este K-ETA o viză?",
        a: "Nu. Este o autorizație prealabilă pentru persoanele care pot deja intra fără viză. Fără regim de scutire de viză, viza este obligatorie.",
      },
    ],
  },
  cta: {
    h2: "Depuneți cererea pe site-ul oficial",
    p: `Singurele canale autentice sunt ${F.officialHost} și aplicația oficială. Acest ghid este independent și nu primește cereri.`,
    button: `Deschideți ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Ghid independent. Fără nicio legătură cu guvernul Coreei de Sud, cu autoritățile de imigrare sau cu ${F.officialHost}. Nu primim cereri: cererea trebuie depusă exclusiv prin canalele oficiale.`,
  },
  ui: {
    updated: "Actualizat",
    backToTop: "Înapoi sus",
    languages: "Limba",
    articles: "Alte subiecte",
    readMore: "Citiți mai mult",
    updatedLabel: "19 decembrie 2026",
  },
  pages: [
    {
      slug: "cost-keta",
      title: "Cât costă K-ETA — și unde se plătește?",
      description:
        "Taxa oficială, cine trebuie să o plătească având pașaport românesc și de ce unele site-uri percep sume mult mai mari.",
      blocks: [
        { h2: "Înainte de taxă: este cererea obligatorie?" },
        {
          p: `Cu pașaport românesc, da: România nu figurează pe lista țărilor scutite, astfel încât K-ETA și taxa sunt obligatorii, cu excepția persoanelor care, la data intrării, au ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult și a celor care călătoresc cu viză. Lămuriți mai întâi această întrebare și abia apoi ocupați-vă de taxă.`,
        },
        { h2: "Taxa oficială" },
        {
          p: `Taxa este de ${F.fee} (${USD_APPROX}). Aceasta este suma plătită autorităților coreene. Nu există alte costuri obligatorii.`,
        },
        { h2: "De ce apar prețuri mai mari pe internet" },
        {
          p: `Site-urile care percep mult mai mult de ${F.fee} sunt de regulă intermediari care taxează completarea formularului. Evaluarea nu devine astfel mai rapidă, iar aprobarea nu devine mai probabilă.`,
        },
        {
          ul: [
            `Site oficial: ${F.officialHost}`,
            "O procedură accelerată contra cost nu există oficial",
            "Taxa se plătește o singură dată pentru fiecare K-ETA emisă și nu se rambursează",
          ],
        },
        {
          note: "Cea mai costisitoare greșeală nu este alegerea unui furnizor nepotrivit, ci plata către un intermediar sau călătoria fără K-ETA atunci când aceasta este obligatorie. Verificați mai întâi, apoi plătiți pe site-ul oficial.",
        },
      ],
    },
    {
      slug: "documente-keta",
      title: "Ce este necesar pentru cererea K-ETA",
      description: "Datele care se solicită efectiv și cerințele privind fotografia.",
      blocks: [
        { h2: "Ce este necesar" },
        {
          ul: [
            "Pașaport valabil (se introduc numărul și data expirării)",
            "Fotografie digitală a feței (se încarcă în cerere)",
            "O adresă de e-mail accesibilă",
            "Cazarea în Coreea (denumire și adresă)",
            "Mijloc de plată (card de credit)",
          ],
        },
        { h2: "Cerințe privind fotografia" },
        {
          p: "Fotografia trebuie să fie recentă, din față și cu fundal uniform. Potrivit întrebărilor frecvente oficiale: color, în format JPG, de cel mult 20 MB, fără pălărie, eșarfă sau ochelari de soare, fața din față (aproximativ 75 % din imagine), ochii deschiși și orientați spre obiectiv. Cea mai sigură variantă este un perete alb și o iluminare uniformă.",
        },
        { h2: "Dacă cazarea nu este încă stabilită" },
        {
          p: "Indicați cazarea planificată. O modificare ulterioară nu anulează K-ETA deja emisă. Important este să nu lăsați câmpul gol și să nu indicați o adresă inventată.",
        },
        {
          note: "Introduceți numele exact așa cum figurează în pașaport. În cazul unor diferențe, compania aeriană poate să nu găsească autorizația la check-in.",
        },
      ],
    },
    {
      slug: "durata-procesare-keta",
      title: "Cât durează procesarea K-ETA?",
      description:
        "Ce înseamnă în practică „de regulă în 72 de ore”, ce întârzie evaluarea și de ce nu există o variantă accelerată.",
      blocks: [
        { h2: "Informația oficială" },
        {
          p: `Potrivit informațiilor oficiale, decizia sosește de regulă în ${DECISION}. Este o valoare orientativă, nu un angajament. În perioadele cu cerere ridicată poate dura mai mult.`,
        },
        { h2: "Ce întârzie evaluarea" },
        {
          ul: [
            "Date care nu corespund cu pașaportul",
            "O fotografie neconformă, care trebuie încărcată din nou",
            "Un refuz de intrare anterior sau depășirea perioadei de ședere permise",
            "Creșterea numărului de cereri înaintea vacanțelor și sărbătorilor",
          ],
        },
        { h2: "Nu există o procedură accelerată contra cost" },
        {
          p: "Autoritățile nu oferă o evaluare accelerată. Cine o promovează poate accelera cel mult propria completare a formularului, dar nu modifică ordinea de evaluare.",
        },
        {
          note: `Nu depuneți cererea cu o zi înainte de plecare. Cu pașaport românesc, momentul potrivit este imediat după ce călătoria devine sigură și cel târziu cu ${DECISION} înainte de plecare.`,
        },
      ],
    },
    {
      slug: "valabilitate-keta",
      title: "Valabilitatea K-ETA și ce se întâmplă la schimbarea pașaportului",
      description:
        "Cât timp poate fi folosită o K-ETA emisă, de ce își pierde valabilitatea odată cu un pașaport nou și prin ce diferă de durata șederii.",
      blocks: [
        { h2: "Perioada de valabilitate" },
        {
          p: `K-ETA poate fi folosită timp de ${F.validYears} ani de la emitere și permite intrări multiple în această perioadă. Dacă pașaportul expiră mai devreme, K-ETA încetează odată cu el.`,
        },
        { h2: "Pașaport nou, K-ETA nouă" },
        {
          p: "Autorizația este legată de numărul pașaportului. După înlocuirea, pierderea sau emiterea unui pașaport nou, K-ETA inițială nu mai poate fi folosită și trebuie depusă o cerere nouă cu noul pașaport. Acest aspect este ușor de trecut cu vederea.",
        },
        { h2: "Valabilitatea nu înseamnă durata șederii" },
        {
          p: `Cele două noțiuni sunt adesea confundate. Cei ${F.validYears} ani indică cât timp poate fi folosită autorizația, nu cât timp puteți rămâne la fiecare intrare. Aceasta depinde de regimul de scutire de viză și este de regulă ${STAY_RANGE}.`,
        },
        {
          note: "Numărul de zile acordat efectiv este stabilit de controlul la frontieră la sosire.",
        },
      ],
    },
    {
      slug: "stare-keta",
      title: "Verificarea stării K-ETA — când e-mailul nu sosește",
      description:
        "Cum aflați starea cererii și unde nu trebuie să introduceți niciodată numărul pașaportului.",
      blocks: [
        { h2: "Decizia sosește prin e-mail" },
        {
          p: "După finalizarea evaluării se trimite o notificare. K-ETA este legată electronic de pașaport și nu trebuie tipărită. O captură de ecran poate fi totuși utilă.",
        },
        { h2: "Dacă e-mailul nu sosește" },
        {
          ul: [
            "Verificați mai întâi dosarele de mesaje nedorite și de promoții",
            "Verificați dacă adresa introdusă nu conține o greșeală de scriere",
            `Aflați starea cererii folosind numărul cererii pe ${F.officialHost}`,
          ],
        },
        { h2: "Introduceți numărul pașaportului numai pe site-ul oficial" },
        {
          p: `Singurul loc în care ar trebui să introduceți numărul pașaportului este ${F.officialHost}. Terții care oferă o „verificare a stării” contra cost sunt inutili și obțin datele din pașaportul dumneavoastră.`,
        },
        {
          note: "La check-in, compania aeriană verifică starea direct în sistemul coreean. Lipsa unei copii tipărite nu reprezintă, așadar, niciun dezavantaj.",
        },
      ],
    },
    {
      slug: "intrebari-keta",
      title: "K-ETA: întrebări frecvente",
      description: "Răspunsuri scurte la cele mai frecvente întrebări ale călătorilor cu pașaport românesc.",
      checked: CHECKED,
      blocks: [
        { h2: "Am nevoie de K-ETA sau nu?" },
        {
          p: `Cu pașaport românesc, da, înainte de îmbarcare. Coreea de Sud a prelungit până la ${EXEMPT_UNTIL} scutirea temporară pentru țările și regiunile care beneficiau deja de ea (anunțul din 23 noiembrie 2026; scutirea a mai fost prelungită și anterior), însă România nu figurează pe lista țărilor scutite publicată de Ambasada Republicii Coreea. Nu au nevoie de K-ETA persoanele care, la data intrării, au ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult, nici cele care călătoresc cu viză. Confirmarea definitivă este mesajul afișat după scanarea pașaportului în cererea oficială.`,
        },
        { source: SRC_EXTENSION },
        { source: SRC_LIST },
        { h2: "Este K-ETA o viză?" },
        {
          p: "Nu. Este o autorizație prealabilă electronică. Chiar și cu autorizație, decizia privind intrarea aparține controlului la frontieră.",
        },
        { h2: "Cât timp pot rămâne?" },
        {
          p: `Durata este stabilită de regimul de scutire de viză, de regulă ${STAY_RANGE}; pentru pașapoartele românești site-ul oficial indică ${STAY_RO}. K-ETA în sine nu stabilește această durată.`,
        },
        { source: SRC_STAY },
        { h2: "Am nevoie de ea la o escală?" },
        {
          p: "Dacă nu intrați în țară și nu părăsiți zona de tranzit, de regulă nu. Cine părăsește aeroportul intră în țară și, prin urmare, i se aplică condițiile de intrare.",
        },
        { h2: "Pot lucra?" },
        {
          p: "Nu. Sunt permise turismul, vizitele și călătoriile scurte de afaceri, nu activitățile lucrative.",
        },
      ],
    },
    {
      slug: "despre-noi",
      title: "Despre noi și informații despre site",
      description: "Cine administrează acest ghid independent despre K-ETA din Coreea de Sud.",
      blocks: [
        { h2: "Operator" },
        {
          p: "Acesta este un ghid independent despre autorizația electronică de călătorie a Coreei de Sud (K-ETA). Nu suntem o autoritate și nu avem nicio legătură cu guvernul Coreei de Sud sau cu autoritățile de imigrare. Operator: MediaX Co., Ltd. (Japonia). Contact: webmaster@mediax.biz",
        },
        { h2: "Ce nu facem" },
        {
          ul: [
            "Nu primim cereri.",
            "Nu percepem taxe pentru cereri.",
            "Nu oferim consultanță juridică sau în materie de imigrare.",
          ],
        },
        { h2: "Despre exactitatea informațiilor" },
        {
          p: "Toate informațiile se bazează pe surse oficiale la data indicată. Regulile se schimbă; prevalează întotdeauna site-ul oficial. Semnalările privind erorile sunt binevenite și vor fi corectate.",
        },
      ],
    },
    {
      slug: "confidentialitate",
      title: "Politica de confidențialitate",
      description: "Ce date prelucrează acest site, în ce scop și ce drepturi aveți.",
      blocks: [
        { h2: "Rezumat" },
        {
          p: "Acest site este format din pagini informative statice. Nu are înregistrare, nu vinde nimic și nu colectează date din pașapoarte. Datele cu caracter personal sunt prelucrate numai în măsura strict necesară din punct de vedere tehnic.",
        },
        { h2: "Jurnalele serverului" },
        {
          p: "Site-ul funcționează prin serviciul Cloudflare Pages. La fiecare vizită se înregistrează adresa IP, data și ora, adresa solicitată și informații despre browser, pentru a asigura funcționarea stabilă și protecția împotriva atacurilor.",
        },
        { h2: "Cookie-uri și statistici" },
        {
          p: "Nu folosim cookie-uri publicitare și nici scripturi de urmărire ale terților. Dacă pe viitor va fi introdusă măsurarea traficului, aceasta va fi descrisă mai întâi în această secțiune.",
        },
        { h2: "Linkuri externe" },
        {
          p: "Paginile conțin linkuri către site-uri oficiale, care au propriile politici de confidențialitate.",
        },
        { h2: "Contact" },
        { p: "Întrebări privind protecția datelor: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "termeni",
      title: "Termeni de utilizare",
      description: "Condițiile în care pot fi folosite informațiile de pe acest site.",
      blocks: [
        { h2: "Scop" },
        {
          p: "Conținutul are un scop strict informativ privind K-ETA din Coreea de Sud. Nu constituie consultanță juridică sau în materie de imigrare și nu creează niciun raport contractual.",
        },
        { h2: "Fără procesarea cererilor" },
        {
          p: "Nu suntem nici intermediar, nici autoritate. Cererile se depun exclusiv prin canalele oficiale; nu primim formulare, taxe sau date din pașapoarte.",
        },
        { h2: "Răspundere" },
        {
          p: "Depunem eforturi pentru ca informațiile să fie actuale și corecte, dar nu putem garanta că sunt complete și lipsite de erori. Răspundem pentru prejudiciile rezultate din utilizarea lor numai în caz de intenție sau culpă gravă.",
        },
        { h2: "Drepturi de autor" },
        {
          p: "Textele și elementele grafice sunt protejate prin drepturi de autor. Preluarea integrală fără acord nu este permisă; citatele scurte cu indicarea sursei și link sunt binevenite.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "scutire-keta-2027",
      title: `Scutirea de K-ETA prelungită până la ${EXEMPT_UNTIL} — de ce nu se aplică pașapoartelor românești`,
      description:
        "De unde provine scutirea, până când se aplică, de ce România nu este inclusă și ce înseamnă aceasta pentru călătorii cu pașaport românesc.",
      checked: CHECKED,
      blocks: [
        {
          p: `Coreea de Sud a suspendat obligația K-ETA pentru anumite țări și regiuni. Potrivit anunțului oficial din 23 noiembrie 2026, suspendarea a fost prelungită cu încă un an, de la 1 ianuarie 2027 până la ${EXEMPT_UNTIL} (ora Coreei), pentru țările și regiunile care beneficiau deja de scutire. România nu se numără printre acestea: cu pașaport românesc, K-ETA rămâne obligatorie înainte de plecare.`,
        },
        { source: SRC_EXTENSION },
        { h2: "De ce există scutirea" },
        {
          p: "A fost introdusă pentru a atrage mai mulți vizitatori și de atunci a fost prelungită de mai multe ori. Este o măsură temporară: sistemul în sine nu a fost desființat.",
        },
        { h2: "România nu figurează pe lista țărilor scutite" },
        {
          p: "Anunțul privind prelungirea se referă la țările și regiunile care beneficiază în prezent de scutire, dar nu le enumeră. Lista publicată de Ambasada Republicii Coreea cuprinde 22 de poziții: Australia, Austria, Belgia, Canada, Danemarca, Finlanda, Franța, Germania, Hong Kong, Italia, Japonia, Macao, Norvegia, Noua Zeelandă, Polonia, Regatul Unit, Singapore, Spania, Statele Unite (inclusiv Guam), Suedia, Taiwan și Țările de Jos. România nu figurează pe ea. Cifra de 67, des citată, reprezintă numărul țărilor și regiunilor scutite de viză cărora li se aplică K-ETA, nu numărul țărilor scutite.",
        },
        { source: SRC_LIST },
        {
          note: `Verificarea decisivă este mesajul afișat pe ${F.officialHost} după scanarea paginii cu date a pașaportului: dacă pașaportul beneficiază de scutire, acest lucru va fi indicat în acel moment.`,
        },
        { h2: "Ce înseamnă aceasta pentru călătorii cu pașaport românesc" },
        {
          ul: [
            "Intrare fără viză: înainte de îmbarcare este necesară o K-ETA aprobată",
            `Excepții: ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult la data intrării, sau călătorie cu viză`,
            `Data de ${EXEMPT_UNTIL} nu schimbă nimic pentru pașapoartele românești`,
          ],
        },
        {
          note: `Orice eventuală modificare a listei trebuie luată în considerare numai după ce apare într-un anunț oficial. Nu vă bazați pe articole mai vechi de pe bloguri; verificați situația pe ${F.officialHost} cu puțin timp înainte de plecare.`,
        },
        { h2: "Dacă aveți pașaportul unei țări scutite" },
        {
          p: `Titularii pașaportului unei țări scutite pot totuși depune o cerere voluntară. Avantajul este că nu trebuie să completeze cardul de sosire; taxa de ${F.fee} se percepe însă și în acest caz și nu se rambursează. K-ETA deja emise rămân valabile până la expirarea lor.`,
        },
      ],
    },
    {
      slug: "cum-aplici-keta",
      title: "Cum se solicită K-ETA: procedura și greșelile frecvente",
      description: `Canalele oficiale, taxa de ${F.fee}, durata evaluării și greșelile care blochează efectiv cererile.`,
      blocks: [
        {
          p: `Cu pașaport românesc, cererea este obligatorie și se depune exclusiv pe ${F.officialHost} sau în aplicația oficială. Taxa oficială este de ${F.fee} (${USD_APPROX}), iar decizia sosește de regulă în ${DECISION}.`,
        },
        { h2: "Ce trebuie pregătit" },
        {
          ul: [
            "Pașaport valabil",
            "O fotografie a feței care respectă cerințele",
            "Cazarea și datele planificate ale călătoriei",
            "Card de credit pentru plata online",
          ],
        },
        { h2: "Greșeli frecvente" },
        {
          ul: [
            "Numele este scris altfel decât în pașaport",
            "Fotografia nu respectă cerințele și este respinsă",
            "Site-ul unui intermediar este confundat cu cel oficial și se plătește un comision de serviciu",
            "Cererea este depusă cu doar o zi sau două înainte de plecare: în cazul unei evaluări manuale, termenul devine strâns",
          ],
        },
        {
          note: `Adresa oficială este ${F.officialHost}. În rezultatele căutării, anunțurile intermediarilor apar adesea mai sus: verificați adresa înainte de a introduce date personale.`,
        },
        { h2: "După aprobare" },
        {
          p: "Autorizația este legată electronic de pașaport și nu trebuie tipărită. Călătoriți cu același pașaport; după schimbarea pașaportului este necesară o cerere nouă.",
        },
      ],
    },
    {
      slug: "durata-sederii-coreea",
      title: "Cât timp puteți rămâne în Coreea de Sud — nu decide K-ETA",
      description:
        "Durata șederii depinde de regimul de scutire de viză, nu de K-ETA. Cum se leagă cele două și de ce este important să fie deosebite.",
      blocks: [
        {
          p: "Multe prezentări afirmă „cu K-ETA, 90 de zile”. Astfel se confundă două lucruri. K-ETA este o autorizație prealabilă pentru îmbarcare; durata șederii depinde de regimul de scutire de viză aplicabil cetățeniei respective.",
        },
        { h2: "Diferența" },
        {
          ul: [
            `Valabilitatea K-ETA: ${F.validYears} ani, intrări multiple`,
            `Durata permisă a unei șederi: conform regimului de scutire de viză, de regulă ${STAY_RANGE}; pentru pașapoartele românești site-ul oficial indică ${STAY_RO}`,
            "Durata acordată efectiv: este stabilită de controlul la frontieră la sosire",
          ],
        },
        { source: SRC_STAY },
        { h2: "De ce trebuie deosebite" },
        {
          p: "Pentru că regimurile de scutire de viză sunt negociate și modificate de fiecare stat. Cine planifică o călătorie lungă pentru că „cineva a putut rămâne 90 de zile” își asumă singur riscul. Înainte de rezervare, verificați ce se aplică pașaportului dumneavoastră.",
        },
        {
          note: "O K-ETA aprobată nu garantează intrarea. La sosire pot fi solicitate în continuare biletul de întoarcere, cazarea și scopul călătoriei.",
        },
      ],
    },
  ],
};
