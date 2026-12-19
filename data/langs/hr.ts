import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31. prosinca 2027."; // = F.exemptionUntilExtended
const DECISION = "72 sata"; // = F.decisionTypical
const USD_APPROX = "otprilike 7–8 američkih dolara"; // = F.feeUsdApprox
const STAY_RANGE = "od 30 do 90 dana"; // = F.stayRange
const STAY_HR = "90 dana"; // = F.stayByCountry.croatia
const VALID = "3 godine"; // = F.validYears
const CHECKED = "19. prosinca 2026.";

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
 * クロアチア語（/hr/）。読者＝クロアチアのパスポート保持者。
 *
 * ⚠️ クロアチアは K-ETA 一時免除の22か国・地域に**入っていない**（韓国大使館の一覧・2026-12-19確認）。
 *    読者にとっての事実は「クロアチア旅券なら搭乗前に K-ETA が必要」（17歳以下・65歳以上〔入国日基準〕、査証所持者を除く）。
 *    独・伊版の「いまは不要」を書き写さない。2027-12-31 の免除延長は読者には関係しない一般情報として扱う。
 * ⚠️ 滞在日数は F.stayByCountry.croatia（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体はクロアチア政府系渡航情報の丁寧な文体（vi）。
 */
export const hr: LangContent = {
  code: "hr",
  htmlLang: "hr",
  label: "Hrvatski",
  audience: "Hrvatska",
  meta: {
    title: "S hrvatskom putovnicom trebate K-ETA prije ukrcaja — pristojba, rokovi i iznimke",
    description: `S hrvatskom putovnicom prije leta za Južnu Koreju trebate K-ETA: Hrvatska nije na popisu zemalja s privremenim izuzećem. Službena pristojba ${F.fee}, valjanost ${VALID}, zahtjev isključivo na ${F.officialHost}.`,
  },
  header: {
    site: "Vodič za K-ETA",
    tagline: "Južna Koreja · Elektroničko putno odobrenje (K-ETA)",
    official: "Službena stranica",
  },
  hero: {
    eyebrow: "Južna Koreja · Elektroničko putno odobrenje · K-ETA",
    h1Before: "S hrvatskom putovnicom ",
    h1Highlight: "trebate K-ETA",
    h1After: " prije ukrcaja",
    lead: `Južna Koreja privremeno je ukinula obvezu K-ETA za neke zemlje i regije do ${EXEMPT_UNTIL}, no Hrvatska nije na tom popisu. S hrvatskom putovnicom K-ETA morate dobiti prije ukrcaja u zrakoplov, osim ako na dan ulaska imate ${F.ketaChildMaxAge} godina ili manje odnosno ${F.ketaSeniorMinAge} godina ili više, ili ako putujete s vizom. Službena pristojba: ${F.fee}; valjanost: ${VALID}.`,
    ctaPrimary: "Podnesite zahtjev na službenoj stranici",
    ctaSecondary: "Trebam li doista K-ETA?",
    disclaimer: "Neovisni vodič · nije povezan s vladom Južne Koreje · Ažurirano",
    imageAlt: "Zakrivljeni krov korejske palače s panoramom Seula u pozadini",
  },
  stats: [
    { v: "Obvezna", l: "prije ukrcaja", s: "za hrvatske putovnice" },
    { v: F.fee, l: "Službena pristojba", s: USD_APPROX },
    { v: VALID, l: "Valjanost", s: "višekratni ulasci" },
    { v: DECISION, l: "Odluka", s: `podnesite zahtjev najmanje ${DECISION} unaprijed` },
  ],
  whatIs: {
    h2: "Trebam li s hrvatskom putovnicom K-ETA? Da ili ne?",
    p1: `Da. Južna Koreja je radi poticanja turizma privremeno ukinula obvezu K-ETA za neke zemlje i regije, a to je izuzeće već više puta produljeno; prema službenoj obavijesti od 23. studenoga 2026. vrijedi do ${EXEMPT_UNTIL} Hrvatska, međutim, nije na popisu zemalja s izuzećem koji je objavilo Veleposlanstvo Republike Koreje. S hrvatskom putovnicom prije ukrcaja u zrakoplov potrebna vam je odobrena K-ETA.`,
    p2: `K-ETA ne trebaju osobe koje na dan ulaska imaju ${F.ketaChildMaxAge} godina ili manje odnosno ${F.ketaSeniorMinAge} godina ili više, kao ni osobe koje putuju s vizom. Zahtjev se podnosi isključivo na ${F.officialHost} ili u službenoj aplikaciji. Konačna provjera je obavijest koja se u službenom zahtjevu prikaže nakon skeniranja stranice putovnice s osobnim podacima: putovnice s izuzećem ondje su označene.`,
  },
  features: [
    {
      h: "Iznimke: dob i viza",
      p: `K-ETA se ne traži od osoba koje na dan ulaska imaju ${F.ketaChildMaxAge} godina ili manje odnosno ${F.ketaSeniorMinAge} godina ili više, kao ni od osoba koje ulaze s vizom. Te osobe ispunjavaju dolaznu karticu (dostupna je i u elektroničkom obliku).`,
    },
    {
      h: "K-ETA ne određuje trajanje boravka",
      p: `Ona dopušta samo ukrcaj u zrakoplov. Trajanje boravka određuje bezvizni režim za pojedino državljanstvo (obično ${STAY_RANGE}; za hrvatske putovnice ${STAY_HR}); o ulasku odlučuje granična kontrola.`,
    },
    {
      h: "Vjerodostojni su samo službeni kanali",
      p: `Zahtjev se podnosi isključivo na ${F.officialHost} i u službenoj aplikaciji. Službena pristojba iznosi ${F.fee}. Stranice koje naplaćuju znatno više iznose posrednici su.`,
    },
  ],
  eligibility: {
    h2: "Što učiniti sada",
    lead: `Odgovor ovisi o putovnici, o dobi na dan ulaska i o načinu ulaska. Veleposlanstvo Republike Koreje objavilo je popis zemalja i regija s izuzećem do ${EXEMPT_UNTIL}; Hrvatska nije na njemu. Konačna potvrda je obavijest koja se prikaže u službenom zahtjevu (na internetskoj stranici ili u aplikaciji) nakon skeniranja putovnice.`,
    th: ["Vaša situacija", "Trebate li K-ETA?", "Što učiniti", "Trošak"],
    rows: [
      [
        "Hrvatska putovnica, ulazak bez vize",
        "Da",
        `Podnijeti zahtjev na ${F.officialHost} ili u službenoj aplikaciji, najmanje ${DECISION} prije polaska`,
        F.fee,
      ],
      [
        `Hrvatska putovnica, na dan ulaska ${F.ketaChildMaxAge} godina ili manje odnosno ${F.ketaSeniorMinAge} godina ili više`,
        "Ne",
        "Ispuniti dolaznu karticu (i u elektroničkom obliku); dobrovoljni zahtjev je moguć",
        "0 bez zahtjeva",
      ],
      [
        `Putovnica zemlje s izuzećem (primjerice Njemačke), ulazak do ${EXEMPT_UNTIL}`,
        "Ne",
        "Moguće je putovati bez zahtjeva; dobrovoljni zahtjev je moguć",
        "0 bez zahtjeva",
      ],
      ["Putovnica bez bezviznog režima ili putovanje s vizom", "Ne primjenjuje se", "Potrebna vam je viza, a ne K-ETA", "prema vizi"],
    ],
    note: `Popis od 22 zemlje i regije s izuzećem objavilo je Veleposlanstvo Republike Koreje i Hrvatska nije na njemu. Često navođeni broj 67 prema službenim čestim pitanjima označava broj bezviznih zemalja i regija na koje se K-ETA primjenjuje, a ne broj zemalja s izuzećem. Službena obavijest o produljenju ne navodi zemlje poimence: osobe s izuzećem dobivaju obavijest nakon skeniranja stranice putovnice s osobnim podacima u zahtjevu na ${F.officialHost}. Provjereno ${CHECKED}`,
  },
  steps: {
    h2: "Postupak",
    items: [
      {
        h: "Provjeriti je li zahtjev potreban",
        p: `S hrvatskom putovnicom jest, osim u slučajevima iznimke prema dobi i vizi. Kada na ${F.officialHost} ili u službenoj aplikaciji započnete zahtjev i skenirate stranicu putovnice s osobnim podacima, obavijest će pokazati odnosi li se izuzeće na vašu putovnicu.`,
      },
      {
        h: "Koristiti službenu stranicu ili službenu aplikaciju",
        p: `Vjerodostojni kanali su samo ${F.officialHost} i službena aplikacija. Službena pristojba iznosi ${F.fee}; više cijene uključuju naknadu za ispunjavanje obrasca.`,
      },
      {
        h: "Učitati fotografiju i platiti",
        p: "Unesite podatke iz putovnice, fotografiju lica i podatke o putovanju te platite karticom. Svi podaci moraju se točno podudarati s putovnicom.",
      },
      {
        h: "Otputovati tek nakon primitka odluke",
        p: `Obrada obično traje do ${DECISION}, bez jamstva. Ne ostavljajte zahtjev za dan polaska; osim toga, odobrenje ne jamči ulazak u zemlju.`,
      },
    ],
    cta: `Idite na ${F.officialHost}`,
  },
  rules: {
    h2: "Što je dopušteno, a što nije",
    allowedH: "Dopušteno",
    allowed: [
      "Turizam i posjeti obitelji i prijateljima",
      "Kratka poslovna putovanja, primjerice sastanci i konferencije",
      "Višekratni ulasci tijekom valjanosti",
      "Imatelji K-ETA ne ispunjavaju dolaznu karticu",
    ],
    deniedH: "Nije dopušteno",
    denied: [
      "Plaćeni rad u Južnoj Koreji",
      "Boravak dulji od razdoblja dopuštenog bezviznim režimom",
      "Korištenje K-ETA umjesto vize (bez bezviznog režima viza je i dalje potrebna)",
      "Podnošenje zahtjeva na neslužbenim stranicama jer se čine bržima",
    ],
  },
  border: {
    h2: "Po dolasku",
    p: "Putujte s istom putovnicom koju ste naveli u zahtjevu: odobrenje je s tom ispravom povezano elektronički i ništa nije potrebno ispisivati. Trajanje boravka određuje bezvizni režim; o njemu odlučuje granična kontrola, a odobrena K-ETA ne jamči ulazak. Imatelji K-ETA ne ispunjavaju dolaznu karticu; oni koji je nemaju (primjerice zbog iznimke prema dobi ili zbog putovanja s vizom) ispunjavaju je, i u elektroničkom obliku.",
  },
  faq: {
    h2: "Česta pitanja",
    items: [
      {
        q: "Trebam li s hrvatskom putovnicom K-ETA?",
        a: `Da. S hrvatskom putovnicom K-ETA vam je potrebna prije ukrcaja u zrakoplov, osim ako na dan ulaska imate ${F.ketaChildMaxAge} godina ili manje odnosno ${F.ketaSeniorMinAge} godina ili više, ili ako putujete s vizom. Hrvatska nije na popisu zemalja s izuzećem koji je objavilo Veleposlanstvo Republike Koreje; konačna provjera je obavijest koja se prikaže nakon skeniranja putovnice u službenom zahtjevu na ${F.officialHost}.`,
      },
      {
        q: `Odnosi li se izuzeće produljeno do ${EXEMPT_UNTIL} na Hrvatsku?`,
        a: "Ne. Produljenje vrijedi samo za zemlje i regije koje su izuzeće već imale, a Hrvatska nije među njima. Na eventualnu promjenu računajte tek kada bude navedena u službenoj obavijesti.",
      },
      {
        q: "Koliko unaprijed trebam podnijeti zahtjev?",
        a: `Čim je putovanje sigurno, a najkasnije ${DECISION} prije polaska. Odluka obično stiže u tom roku, bez jamstva, a ubrzani postupak ne postoji.`,
      },
      {
        q: "Koliko stoji K-ETA?",
        a: `Službena pristojba iznosi ${F.fee} (${USD_APPROX}) i plaća se karticom pri podnošenju zahtjeva. Znatno više cijene potječu od posrednika.`,
      },
      {
        q: "Koliko dugo vrijedi?",
        a: `${VALID} od izdavanja ili do isteka putovnice, ako ona istječe ranije. U tom su razdoblju dopušteni višekratni ulasci.`,
      },
      {
        q: "Koliko dugo mogu ostati?",
        a: `To ne određuje K-ETA, nego bezvizni režim za pojedino državljanstvo (obično ${STAY_RANGE}; za hrvatske putovnice službena stranica navodi ${STAY_HR}). Stvarno trajanje boravka određuje granična kontrola.`,
      },
      {
        q: "Je li K-ETA viza?",
        a: "Ne. Riječ je o prethodnom odobrenju za osobe koje već mogu ući bez vize. Bez bezviznog režima potrebna je viza.",
      },
    ],
  },
  cta: {
    h2: "Podnesite zahtjev na službenoj stranici",
    p: `Vjerodostojni kanali su samo ${F.officialHost} i službena aplikacija. Ovaj je vodič neovisan i ne zaprima zahtjeve.`,
    button: `Otvori ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Neovisni vodič. Bez ikakve povezanosti s vladom Južne Koreje, imigracijskim tijelima ili ${F.officialHost}. Ne zaprimamo zahtjeve: zahtjev se podnosi isključivo putem službenih kanala.`,
  },
  ui: {
    updated: "Ažurirano",
    backToTop: "Natrag na vrh",
    languages: "Jezik",
    articles: "Ostale teme",
    readMore: "Pročitajte više",
    updatedLabel: "19. prosinca 2026.",
  },
  pages: [
    {
      slug: "cijena-keta",
      title: "Koliko stoji K-ETA — i gdje se plaća?",
      description:
        "Službena pristojba, tko je s hrvatskom putovnicom mora platiti i zašto neke stranice naplaćuju znatno više iznose.",
      blocks: [
        { h2: "Prije pristojbe: je li zahtjev obvezan?" },
        {
          p: `S hrvatskom putovnicom jest: Hrvatska nije na popisu zemalja s izuzećem, pa su K-ETA i pristojba obvezni, osim za osobe koje na dan ulaska imaju ${F.ketaChildMaxAge} godina ili manje odnosno ${F.ketaSeniorMinAge} godina ili više i za osobe koje putuju s vizom. Najprije razjasnite to pitanje, a tek onda pristojbu.`,
        },
        { h2: "Službena pristojba" },
        {
          p: `Pristojba iznosi ${F.fee} (${USD_APPROX}). To je iznos koji se plaća korejskim tijelima. Drugih obveznih troškova nema.`,
        },
        { h2: "Zašto se na internetu pojavljuju više cijene" },
        {
          p: `Stranice koje naplaćuju znatno više od ${F.fee} u pravilu su posrednici koji naplaćuju ispunjavanje obrasca. Obrada time nije brža, a odobrenje nije vjerojatnije.`,
        },
        {
          ul: [
            `Službena stranica: ${F.officialHost}`,
            "Plaćeni ubrzani postupak službeno ne postoji",
            "Pristojba se plaća jednom za svaku izdanu K-ETA i ne vraća se",
          ],
        },
        {
          note: "Najskuplja pogreška nije odabir pogrešnog pružatelja usluge, nego plaćanje posredniku ili putovanje bez K-ETA kada je obvezna. Najprije to provjerite, a zatim platite na službenoj stranici.",
        },
      ],
    },
    {
      slug: "dokumenti-keta",
      title: "Što je potrebno za zahtjev za K-ETA",
      description: "Podaci koji se stvarno traže i zahtjevi za fotografiju.",
      blocks: [
        { h2: "Što je potrebno" },
        {
          ul: [
            "Valjana putovnica (unose se broj i datum isteka)",
            "Digitalna fotografija lica (učitava se u zahtjevu)",
            "Dostupna adresa e-pošte",
            "Smještaj u Koreji (naziv i adresa)",
            "Sredstvo plaćanja (kreditna kartica)",
          ],
        },
        { h2: "Zahtjevi za fotografiju" },
        {
          p: "Fotografija mora biti novija, snimljena sprijeda i s jednobojnom pozadinom. Prema službenim čestim pitanjima: u boji, u formatu JPG, najviše 20 MB, bez šešira, marame ili sunčanih naočala, lice sprijeda (otprilike 75 % snimke), oči otvorene i usmjerene prema objektivu. Najsigurniji izbor su bijeli zid i ravnomjerno osvjetljenje.",
        },
        { h2: "Ako smještaj još nije odlučen" },
        {
          p: "Navedite planirani smještaj. Kasnija promjena ne poništava već izdanu K-ETA. Važno je ne ostavljati polje prazno i ne navoditi izmišljenu adresu.",
        },
        {
          note: "Ime unesite točno onako kako je navedeno u putovnici. U slučaju odstupanja zračni prijevoznik možda neće pronaći odobrenje pri prijavi na let.",
        },
      ],
    },
    {
      slug: "trajanje-obrade-keta",
      title: "Koliko traje obrada zahtjeva za K-ETA?",
      description:
        "Što u praksi znači „obično do 72 sata”, što usporava obradu i zašto ne postoji ubrzana varijanta.",
      blocks: [
        { h2: "Službeni podatak" },
        {
          p: `Prema službenim informacijama odluka obično stiže u roku od ${DECISION}. Riječ je o okvirnom podatku, a ne o obvezi. U razdobljima veće potražnje može trajati dulje.`,
        },
        { h2: "Što usporava obradu" },
        {
          ul: [
            "Podaci koji ne odgovaraju putovnici",
            "Neodgovarajuća fotografija koju treba ponovno učitati",
            "Raniji odbijeni ulazak ili prekoračenje dopuštenog razdoblja boravka",
            "Porast broja zahtjeva prije praznika i blagdana",
          ],
        },
        { h2: "Plaćeni ubrzani postupak ne postoji" },
        {
          p: "Tijela ne nude ubrzanu obradu. Tko je oglašava, može ubrzati najviše vlastito ispunjavanje obrasca, ali ne i redoslijed obrade.",
        },
        {
          note: `Ne podnosite zahtjev dan prije polaska. S hrvatskom putovnicom pravi je trenutak odmah nakon što je putovanje sigurno, a najkasnije ${DECISION} prije polaska.`,
        },
      ],
    },
    {
      slug: "valjanost-keta",
      title: "Valjanost K-ETA i što se događa s novom putovnicom",
      description:
        "Koliko se dugo izdana K-ETA može koristiti, zašto s novom putovnicom prestaje vrijediti i po čemu se razlikuje od trajanja boravka.",
      blocks: [
        { h2: "Rok valjanosti" },
        {
          p: `K-ETA se može koristiti ${VALID} od izdavanja i u tom razdoblju omogućuje višekratne ulaske. Ako putovnica istekne ranije, s njom prestaje vrijediti i K-ETA.`,
        },
        { h2: "Nova putovnica, nova K-ETA" },
        {
          p: "Odobrenje je vezano uz broj putovnice. Nakon zamjene, gubitka ili izdavanja nove putovnice prvotna K-ETA više se ne može koristiti i potrebno je podnijeti novi zahtjev s novom putovnicom. Ta se točka lako previdi.",
        },
        { h2: "Valjanost nije trajanje boravka" },
        {
          p: `To se dvoje često miješa. ${VALID} označavaju koliko se dugo odobrenje može koristiti, a ne koliko dugo smijete ostati pri svakom ulasku. To određuje bezvizni režim i obično iznosi ${STAY_RANGE}.`,
        },
        {
          note: "Broj dana koji će vam stvarno biti odobren određuje granična kontrola po dolasku.",
        },
      ],
    },
    {
      slug: "status-keta",
      title: "Provjera statusa K-ETA — kada e-poruka ne stigne",
      description:
        "Kako provjeriti status zahtjeva i gdje nikada ne unositi broj putovnice.",
      blocks: [
        { h2: "Odluka stiže e-poštom" },
        {
          p: "Nakon završetka obrade šalje se obavijest. K-ETA je s putovnicom povezana elektronički i nije je potrebno ispisivati. Snimka zaslona ipak može biti korisna.",
        },
        { h2: "Ako e-poruka ne stigne" },
        {
          ul: [
            "Najprije provjerite mape neželjene pošte i promocija",
            "Provjerite sadrži li unesena adresa tipfeler",
            `Provjerite status pomoću broja zahtjeva na ${F.officialHost}`,
          ],
        },
        { h2: "Broj putovnice unosite samo na službenoj stranici" },
        {
          p: `Jedino mjesto na kojem biste trebali unositi broj putovnice je ${F.officialHost}. Treće strane koje nude plaćenu „provjeru statusa” nepotrebne su i prikupljaju podatke iz vaše putovnice.`,
        },
        {
          note: "Pri prijavi na let zračni prijevoznik provjerava status izravno u korejskom sustavu. Izostanak ispisane kopije stoga nije nikakav nedostatak.",
        },
      ],
    },
    {
      slug: "pitanja-keta",
      title: "K-ETA: česta pitanja",
      description: "Kratki odgovori na najčešća pitanja putnika s hrvatskom putovnicom.",
      checked: CHECKED,
      blocks: [
        { h2: "Trebam li K-ETA ili ne?" },
        {
          p: `S hrvatskom putovnicom trebate, i to prije ukrcaja u zrakoplov. Južna Koreja produljila je do ${EXEMPT_UNTIL} privremeno izuzeće za zemlje i regije koje su ga već imale (obavijest od 23. studenoga 2026.; izuzeće je i ranije produljivano), no Hrvatska nije na popisu zemalja s izuzećem koji je objavilo Veleposlanstvo Republike Koreje. K-ETA ne trebaju osobe koje na dan ulaska imaju ${F.ketaChildMaxAge} godina ili manje odnosno ${F.ketaSeniorMinAge} godina ili više, kao ni osobe koje putuju s vizom. Konačna potvrda je obavijest koja se prikaže nakon skeniranja putovnice u službenom zahtjevu.`,
        },
        { source: SRC_EXTENSION },
        { source: SRC_LIST },
        { h2: "Je li K-ETA viza?" },
        {
          p: "Ne. Riječ je o elektroničkom prethodnom odobrenju. I s odobrenjem o ulasku odlučuje granična kontrola.",
        },
        { h2: "Koliko dugo mogu ostati?" },
        {
          p: `To određuje bezvizni režim, obično ${STAY_RANGE}; za hrvatske putovnice službena stranica navodi ${STAY_HR}. Sama K-ETA to razdoblje ne određuje.`,
        },
        { source: SRC_STAY },
        { h2: "Trebam li je pri presjedanju?" },
        {
          p: "Ako ne ulazite u zemlju i ne napuštate tranzitni prostor, u pravilu ne. Tko napusti zračnu luku, ulazi u zemlju, pa za njega vrijede uvjeti ulaska.",
        },
        { h2: "Smijem li raditi?" },
        {
          p: "Ne. Dopušteni su turizam, posjeti i kratka poslovna putovanja, ali ne i plaćeni rad.",
        },
      ],
    },
    {
      slug: "o-nama",
      title: "O nama i informacije o stranici",
      description: "Tko vodi ovaj neovisni vodič za južnokorejsku K-ETA.",
      blocks: [
        { h2: "Operater" },
        {
          p: "Riječ je o neovisnom vodiču za elektroničko putno odobrenje Južne Koreje (K-ETA). Nismo tijelo javne vlasti i nismo ni na koji način povezani s vladom Južne Koreje ni s imigracijskim tijelima. Operater: MediaX Co., Ltd. (Japan). Kontakt: webmaster@mediax.biz",
        },
        { h2: "Što ne radimo" },
        {
          ul: [
            "Ne zaprimamo zahtjeve.",
            "Ne naplaćujemo naknade za zahtjeve.",
            "Ne pružamo pravno ni imigracijsko savjetovanje.",
          ],
        },
        { h2: "O točnosti informacija" },
        {
          p: "Sve se informacije temelje na službenim izvorima na navedeni datum. Pravila se mijenjaju; uvijek je mjerodavna službena stranica. Upozorenja na pogreške rado primamo i ispravljamo ih.",
        },
      ],
    },
    {
      slug: "privatnost",
      title: "Politika privatnosti",
      description: "Koje podatke ova stranica obrađuje, u koju svrhu i koja su vaša prava.",
      blocks: [
        { h2: "Sažetak" },
        {
          p: "Ova se stranica sastoji od statičnih informativnih stranica. Nema registracije, ništa ne prodaje i ne prikuplja podatke iz putovnica. Osobni podaci obrađuju se samo u tehnički nužnom opsegu.",
        },
        { h2: "Zapisi poslužitelja" },
        {
          p: "Stranica radi putem usluge Cloudflare Pages. Pri posjetu se bilježe IP adresa, datum i vrijeme, zatražena adresa i podaci o pregledniku radi stabilnog rada i zaštite od napada.",
        },
        { h2: "Kolačići i statistika" },
        {
          p: "Ne upotrebljavamo reklamne kolačiće ni skripte trećih strana za praćenje. Ako se u budućnosti uvede mjerenje posjećenosti, najprije će biti opisano u ovom odjeljku.",
        },
        { h2: "Vanjske poveznice" },
        {
          p: "Stranice upućuju na službene internetske stranice na koje se primjenjuju njihove vlastite politike privatnosti.",
        },
        { h2: "Kontakt" },
        { p: "Pitanja o zaštiti osobnih podataka: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "uvjeti",
      title: "Uvjeti korištenja",
      description: "Uvjeti pod kojima se mogu koristiti informacije na ovoj stranici.",
      blocks: [
        { h2: "Svrha" },
        {
          p: "Sadržaj služi općem informiranju o južnokorejskoj K-ETA. Ne predstavlja pravno ni imigracijsko savjetovanje i ne zasniva nikakav ugovorni odnos.",
        },
        { h2: "Bez obrade zahtjeva" },
        {
          p: "Nismo posrednik ni tijelo javne vlasti. Zahtjevi se podnose isključivo putem službenih kanala; ne zaprimamo obrasce, pristojbe ni podatke iz putovnica.",
        },
        { h2: "Odgovornost" },
        {
          p: "Nastojimo da informacije budu ažurne i točne, ali ne možemo jamčiti njihovu potpunost i ispravnost. Za štetu nastalu njihovom uporabom odgovaramo samo u slučaju namjere ili krajnje nepažnje.",
        },
        { h2: "Autorska prava" },
        {
          p: "Tekstovi i grafički elementi zaštićeni su autorskim pravom. Potpuno preuzimanje bez dopuštenja nije dopušteno; kratki citati uz navođenje izvora i poveznicu su dobrodošli.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "izuzece-keta-2027",
      title: `Izuzeće od K-ETA produljeno do ${EXEMPT_UNTIL} — zašto se ne odnosi na hrvatske putovnice`,
      description:
        "Odakle izuzeće potječe, do kada vrijedi, zašto Hrvatska nije obuhvaćena i što to znači za putnike s hrvatskom putovnicom.",
      checked: CHECKED,
      blocks: [
        {
          p: `Južna Koreja privremeno je ukinula obvezu K-ETA za neke zemlje i regije. Prema službenoj obavijesti od 23. studenoga 2026. ukidanje je produljeno za još jednu godinu, od 1. siječnja 2027. do ${EXEMPT_UNTIL} (po korejskom vremenu), za zemlje i regije koje su izuzeće već imale. Hrvatska nije među njima: s hrvatskom putovnicom K-ETA i dalje je obvezna prije polaska.`,
        },
        { source: SRC_EXTENSION },
        { h2: "Zašto izuzeće postoji" },
        {
          p: "Uvedeno je kako bi se privuklo više posjetitelja i otada je već više puta produljeno. Riječ je o privremenoj mjeri: sam sustav nije ukinut.",
        },
        { h2: "Hrvatska nije na popisu zemalja s izuzećem" },
        {
          p: "Obavijest o produljenju odnosi se na zemlje i regije koje trenutačno imaju izuzeće, ali ih ne navodi poimence. Popis koji je objavilo Veleposlanstvo Republike Koreje sadrži 22 stavke: Australija, Austrija, Belgija, Danska, Finska, Francuska, Hongkong, Italija, Japan, Kanada, Makao, Nizozemska, Njemačka, Norveška, Novi Zeland, Poljska, Singapur, Sjedinjene Američke Države (uključujući Guam), Španjolska, Švedska, Tajvan i Ujedinjena Kraljevina. Hrvatska nije na njemu. Često navođeni broj 67 je broj bezviznih zemalja i regija na koje se K-ETA primjenjuje, a ne broj zemalja s izuzećem.",
        },
        { source: SRC_LIST },
        {
          note: `Konačna provjera je obavijest koja se na ${F.officialHost} prikaže nakon skeniranja stranice putovnice s osobnim podacima: ako se izuzeće odnosi na vašu putovnicu, to će u tom trenutku biti navedeno.`,
        },
        { h2: "Što to znači za putnike s hrvatskom putovnicom" },
        {
          ul: [
            "Ulazak bez vize: prije ukrcaja u zrakoplov potrebna je odobrena K-ETA",
            `Iznimke: na dan ulaska ${F.ketaChildMaxAge} godina ili manje odnosno ${F.ketaSeniorMinAge} godina ili više, ili putovanje s vizom`,
            `Datum ${EXEMPT_UNTIL} ne mijenja ništa u položaju hrvatskih putovnica`,
          ],
        },
        {
          note: `Na eventualnu promjenu popisa računajte tek kada bude navedena u službenoj obavijesti. Ne oslanjajte se na starije članke na blogovima; neposredno prije polaska provjerite stanje na ${F.officialHost}.`,
        },
        { h2: "Ako putujete s putovnicom zemlje s izuzećem" },
        {
          p: `Imatelji putovnice zemlje s izuzećem ipak mogu dobrovoljno podnijeti zahtjev. Prednost je to što ne moraju ispunjavati dolaznu karticu; pristojba od ${F.fee} naplaćuje se i u tom slučaju i ne vraća se. Već izdane K-ETA ostaju valjane do isteka svoje valjanosti.`,
        },
      ],
    },
    {
      slug: "kako-podnijeti-keta",
      title: "Kako podnijeti zahtjev za K-ETA: postupak i česte pogreške",
      description: `Službeni kanali, pristojba od ${F.fee}, trajanje obrade i pogreške koje stvarno blokiraju zahtjeve.`,
      blocks: [
        {
          p: `S hrvatskom putovnicom zahtjev je obvezan i podnosi se isključivo na ${F.officialHost} ili u službenoj aplikaciji. Službena pristojba iznosi ${F.fee} (${USD_APPROX}), a odluka obično stiže u roku od ${DECISION}.`,
        },
        { h2: "Što pripremiti" },
        {
          ul: [
            "Valjanu putovnicu",
            "Fotografiju lica koja ispunjava zahtjeve",
            "Smještaj i planirane datume putovanja",
            "Kreditnu karticu za internetsko plaćanje",
          ],
        },
        { h2: "Česte pogreške" },
        {
          ul: [
            "Ime je upisano drukčije nego u putovnici",
            "Fotografija ne ispunjava zahtjeve i odbijena je",
            "Stranica posrednika zamijenjena je za službenu i plaćena je naknada za uslugu",
            "Zahtjev je podnesen tek dan ili dva prije polaska: pri ručnoj obradi rok postaje tijesan",
          ],
        },
        {
          note: `Službena adresa je ${F.officialHost}. U rezultatima pretraživanja oglasi posrednika često se prikazuju više: prije unosa osobnih podataka provjerite adresu.`,
        },
        { h2: "Nakon odobrenja" },
        {
          p: "Odobrenje je s putovnicom povezano elektronički i nije ga potrebno ispisivati. Putujte s istom putovnicom; nakon zamjene putovnice potreban je novi zahtjev.",
        },
      ],
    },
    {
      slug: "trajanje-boravka-koreja",
      title: "Koliko dugo možete ostati u Južnoj Koreji — o tome ne odlučuje K-ETA",
      description:
        "Trajanje boravka određuje bezvizni režim, a ne K-ETA. Kako su te dvije stvari povezane i zašto ih je važno razlikovati.",
      blocks: [
        {
          p: "Mnogi pregledi navode „s K-ETA 90 dana”. Time se miješaju dvije stvari. K-ETA je prethodno odobrenje za ukrcaj u zrakoplov; trajanje boravka određuje bezvizni režim za pojedino državljanstvo.",
        },
        { h2: "Razlika" },
        {
          ul: [
            `Valjanost K-ETA: ${VALID}, višekratni ulasci`,
            `Dopušteno trajanje jednog boravka: prema bezviznom režimu, obično ${STAY_RANGE}; za hrvatske putovnice službena stranica navodi ${STAY_HR}`,
            "Stvarno dopušteno trajanje: određuje ga granična kontrola po dolasku",
          ],
        },
        { source: SRC_STAY },
        { h2: "Zašto ih treba razlikovati" },
        {
          p: "Zato što bezvizne režime dogovaraju i mijenjaju pojedine države. Tko planira dugo putovanje jer je „netko mogao ostati 90 dana”, sam snosi rizik. Prije rezervacije provjerite što vrijedi za vašu putovnicu.",
        },
        {
          note: "Odobrena K-ETA ne jamči ulazak. Po dolasku se i dalje mogu tražiti povratna karta, smještaj i svrha putovanja.",
        },
      ],
    },
  ],
};
