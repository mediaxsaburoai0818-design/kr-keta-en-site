import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * 英語ページの横展開（hr 版・2026-12-19）。構成は de-guides.ts / cs-guides.ts / pt-guides.ts と同じ。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝クロアチア旅券。一時免除の対象外（在ベルギー韓国大使館の22か国・地域一覧に無い）。
 *    搭乗前にK-ETAが必要（入国日に17歳以下・65歳以上、またはビザ所持者を除く）。「申請不要」に書き換えない。
 * ⚠️ 免除の期限は F.exemptionUntilExtended（2027-12-31）。最終確認は申請時のポップアップ。
 */

/** Lokalizirani zapisi. ⚠️ Vrijednosti odgovaraju FACTS (ne uvoditi druge brojke). */
const EXEMPT_UNTIL = "31. prosinca 2027."; // = F.exemptionUntilExtended
const DECISION = "72 sata"; // = F.decisionTypical
const USD_APPROX = "približno 7–8 američkih dolara"; // = F.feeUsdApprox
const STAY_RANGE = "30 do 90 dana"; // = F.stayRange
const STAY_CROATIA = "90 dana"; // = F.stayByCountry.croatia
const QUARANTINE_MAX_FINE = "5 milijuna vona (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `Zakona o sprječavanju zaraznih bolesti životinja (${F.quarantineLaw})`;

/** Provjereno na službenim stranicama 15. 11. 2026. (= NEW_CHECKED engleskih stranica) */
const CHECKED = "15. studenoga 2026.";
/** Stranice koje navode datum produljenog izuzeća (provjereno 19. 12. 2026.) */
const CHECKED_EXEMPTION = "19. prosinca 2026.";
const ADDED = "2026-12-19";

/** Standardna rečenica za čitatelje s hrvatskom putovnicom (izuzeće se na njih ne odnosi). */
const HR_REQUIRED = `S hrvatskom putovnicom K-ETA je obvezna prije ukrcaja u zrakoplov. Iznimka vrijedi samo za putnike koji na dan ulaska imaju ${F.ketaChildMaxAge} ili manje godina ili ${F.ketaSeniorMinAge} ili više godina te za putnike s vizom.`;

const SRC_PORTAL = { label: "K-ETA official portal", url: "https://www.k-eta.go.kr/portal/apply/index.do" };
const SRC_FAQ = { label: "K-ETA — Frequently asked questions", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=faq2" };
const SRC_FEE = { label: "K-ETA — Fee information", url: "https://www.k-eta.go.kr/portal/guide/viewetafeeinformation.do" };
const SRC_GUIDE = { label: "K-ETA — Application guide", url: "https://www.k-eta.go.kr/portal/guide/viewetaapplication.do" };
const SRC_RESTRICTION = { label: "K-ETA notice — Restriction on the number of applications", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=38748" };
const SRC_GMAIL = { label: "K-ETA notice — Delay in Gmail email reception", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=307497" };
const SRC_QIA = { label: "Animal and Plant Quarantine Agency — Rules for overseas travellers", url: "https://www.qia.go.kr/english/html/Animal_livestock/02AnimalLivestock_003-5.jsp" };
const SRC_EXTENSION = { label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)", url: F.exemptionExtensionNoticeUrl };
const SRC_EXEMPT_LIST = { label: "Embassy of the Republic of Korea in Belgium — Temporary K-ETA exemption (22 countries/regions)", url: F.exemptionListUrl };
const SRC_STAY = { label: "K-ETA — Eligible countries and permitted length of stay", url: F.stayByCountryUrl };

export const hrGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "sto-je-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Što je K-ETA? Putna dozvola za Koreju jasno objašnjena",
    description:
      "K-ETA je elektronička putna dozvola Južne Koreje za putnike bez vize: što je, na koga se odnosi i zašto je s hrvatskom putovnicom obvezna.",
    related: ["dolazak-u-koreju", "trebam-li-keta", "trajanje-boravka-koreja"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) internetska je dozvola koju putnici oslobođeni obveze vize pribavljaju prije putovanja u Južnu Koreju. Stoji ${F.fee} (${USD_APPROX}) i vrijedi ${F.validYears} godine.`,
      },
      { h2: "S hrvatskom putovnicom K-ETA je potrebna" },
      {
        p: `U ovom su dijelu mnogi vodiči zavaravajući. Južna Koreja privremeno je obustavila obvezu K-ETA za skupinu zemalja i regija do ${EXEMPT_UNTIL} Hrvatska, međutim, nije među njima. ${HR_REQUIRED}`,
      },
      {
        note: `Popis 22 zemlje i regije s privremenim izuzećem objavilo je Veleposlanstvo Republike Koreje u Belgiji i Hrvatska na njemu nije navedena. Službena obavijest o produljenju izuzeća ne nabraja zemlje: putnicima na koje se izuzeće odnosi prikazuje se obavijest na zaslonu prilikom skeniranja stranice putovnice s osobnim podacima u zahtjevu na ${F.officialHost}. Ta je obavijest mjerodavna provjera.`,
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Nije riječ o vizi" },
      {
        p: "K-ETA ne daje pravo na ulazak u zemlju. Ona samo potvrđuje da se možete ukrcati u zrakoplov. O ulasku odlučuje granična policija po dolasku, koja ga može i odbiti.",
      },
      { h2: "Ne određuje koliko dugo možete ostati" },
      {
        p: `Dopušteno trajanje boravka proizlazi iz bezviznog režima između Koreje i vaše zemlje, obično ${STAY_RANGE}. Prema službenoj stranici zemalja koje ispunjavaju uvjete, za nositelje hrvatskih putovnica ono iznosi ${STAY_CROATIA}. Dva putnika u istom zrakoplovu s istom K-ETA mogu dobiti različito trajanje boravka, a konačnu odluku donosi granični službenik.`,
      },
      { source: SRC_STAY },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "trebam-li-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Trebam li K-ETA? S hrvatskom putovnicom da",
    description:
      `Mnoge zemlje izuzete su od K-ETA do ${EXEMPT_UNTIL} Hrvatska nije. Tko mora podnijeti zahtjev za K-ETA, tko je oslobođen te obveze i kako provjeriti svoju putovnicu.`,
    related: ["dolazna-kartica-i-e-vrata", "putovanje-s-djecom", "izuzece-keta-2027"],
    blocks: [
      {
        p: `Najprije treba razjasniti jedno pitanje: odnosi li se izuzeće trenutačno na vašu putovnicu? Privremeno izuzeće vrijedi do ${EXEMPT_UNTIL} i ovisi o državljanstvu, a ne o mjestu prebivališta ni o zrakoplovnom prijevozniku. Na hrvatske putovnice ono se ne odnosi. ${HR_REQUIRED}`,
      },
      { h2: "Kako postupiti" },
      {
        ul: [
          `Zahtjev podnosite isključivo na službenoj stranici (${F.officialHost}) ili u aplikaciji K-ETA. Prema službenoj obavijesti putnicima s izuzećem prikazuje se obavijest prilikom skeniranja stranice putovnice s osobnim podacima; kod hrvatske putovnice ta se obavijest ne bi trebala prikazati.`,
          "Mjerodavna je putovnica s kojom stvarno putujete, a ne eventualno drugo državljanstvo.",
          `Zahtjev dovršite prije polaska, i to najmanje ${DECISION} unaprijed.`,
          `Ako na dan ulaska imate ${F.ketaChildMaxAge} ili manje godina ili ${F.ketaSeniorMinAge} ili više godina, ili ako putujete s vizom, K-ETA vam nije potrebna; u tom slučaju ispunjavate dolaznu karticu.`,
        ],
      },
      { h2: "Što navodi službeni popis" },
      {
        p: "Izuzeće je produljivano i mijenjano više puta, a različiti mediji navode različit broj zemalja. Veleposlanstvo Republike Koreje u Belgiji objavilo je popis 22 zemlje i regije s izuzećem: Hrvatska nije na njemu. Službena obavijest o posljednjem produljenju ne nabraja zemlje i upućuje na obavijest koja se prikazuje prilikom skeniranja putovnice u službenom zahtjevu. Ta je obavijest mjerodavna provjera; popis preuzet u vodič može zastarjeti, a da to nitko ne primijeti.",
      },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_EXTENSION },
      { h2: "Osim K-ETA treba pripremiti i druge stvari" },
      {
        p: "Potrebni su i putovnica valjana za vrijeme putovanja, karta za nastavak putovanja ili povratna karta te adresa u Koreji. Od nekih se putnika dodatno traži i dolazna prijava.",
      },
      {
        note: "Ako putujete s vizom (rad, studij, dugotrajni boravak), K-ETA se na vas ne odnosi. Ona postoji samo za ulazak bez vize.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "putovnica-i-podaci",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "Vaša K-ETA vezana je uz jednu putovnicu",
    description:
      "K-ETA je povezana s putovnicom za koju je izdana. Nova putovnica prijevremeno okončava njezinu valjanost, a podaci koji se ne podudaraju onemogućuju ukrcaj već pri prijavi za let.",
    related: ["dolazak-u-koreju", "dolazna-kartica-i-e-vrata", "ceste-pogreske"],
    blocks: [
      {
        p: `K-ETA vrijedi ${F.validYears} godine, ali uz uvjet koji mnogi previđaju: vezana je uz putovnicu s kojom je zahtjev podnesen. Ako se ta putovnica zamijeni, dozvola se više ne može upotrijebiti iako ${F.validYears} godine još nisu protekle.`,
      },
      { h2: "Kada je potrebno podnijeti novi zahtjev" },
      {
        ul: [
          "Obnovili ste ili zamijenili putovnicu",
          "Izdana vam je nova putovnica zbog gubitka ili oštećenja",
          "Putujete s drugim državljanstvom",
        ],
      },
      { h2: "Unesite podatke točno onako kako su otisnuti" },
      {
        ul: [
          "Imena onako kako su navedena u strojno čitljivoj zoni, a ne onako kako ih obično pišete",
          "Broj putovnice znak po znak: 0 i O, 1 i I",
          "Državljanstvo navedeno u putovnici, a ne zemlju prebivališta",
          "Fotografiju koja ispunjava propisane zahtjeve",
        ],
      },
      { h2: "Jedini službeni kanal" },
      {
        p: `Zahtjev se podnosi isključivo na ${F.officialHost}. Pristojba iznosi ${F.fee}. Stranice koje naplaćuju više posrednici su s vlastitom naknadom, a unositi broj putovnice negdje drugdje nepotreban je rizik.`,
      },
      { source: SRC_PORTAL },
      {
        note: `S hrvatskom putovnicom K-ETA je obvezna: Hrvatska nije među zemljama s izuzećem do ${EXEMPT_UNTIL} Ova se stranica stoga izravno odnosi na vas. Plaćena pristojba ne vraća se bez obzira na ishod.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-izuzeti-sto-uciniti",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Izuzeće od K-ETA do ${EXEMPT_UNTIL}: što znači (i zašto se ne odnosi na Hrvatsku)`,
    description:
      "Neka državljanstva zasad ne trebaju K-ETA; Hrvatska nije na popisu. Za izuzete putnike zahtjev je dobrovoljan i naplaćuje se. Što vrijedi i nadalje.",
    related: ["dolazak-u-koreju", "dolazna-kartica-i-e-vrata", "izuzece-keta-2027"],
    blocks: [
      {
        p: `Mnoge zemlje imaju do ${EXEMPT_UNTIL} privremeno izuzeće od obveze K-ETA. Hrvatska nije na popisu zemalja s izuzećem: ${HR_REQUIRED} Za putnike s hrvatskom putovnicom ova stranica ima samo informativni karakter, primjerice ako putuju sa suputnicima iz zemlje na koju se izuzeće odnosi. Tko ima izuzeće, ne mora podnijeti zahtjev, ali može: prema službenoj obavijesti putnici s izuzećem koji žele iskoristiti pogodnosti dozvole K-ETA, primjerice da ne moraju predati dolaznu karticu, mogu je zatražiti; u tom se slučaju naplaćuje pristojba.`,
      },
      { h2: "Najprije provjeriti, zatim platiti" },
      {
        p: "Službena obavijest o produljenju ne nabraja zemlje i regije s izuzećem; putnicima s izuzećem prikazuje se obavijest prilikom skeniranja stranice putovnice s osobnim podacima u zahtjevu. Popis 22 zemlje i regije s izuzećem objavljen je u obavijesti Veleposlanstva Republike Koreje u Belgiji i Hrvatska nije na njemu. Mediji su navodili različit broj zemalja s izuzećem. Broj 67, koji se pojavljuje u nekim člancima, prema službenim čestim pitanjima broj je zemalja i regija s bezviznim režimom na koje se K-ETA odnosi, a ne broj zemalja izuzetih od K-ETA. Ne oslanjajte se na brojku iz članka: provjerite vlastitu putovnicu u službenom zahtjevu.",
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Ako imate izuzeće, a ipak zatražite K-ETA" },
      {
        ul: [
          `Plaćate ${F.fee} za nešto što vam nije potrebno`,
          "Pristojba se ne vraća",
          "Pogodnost prema službenoj obavijesti: ne morate predati dolaznu karticu",
        ],
      },
      { h2: "Što vrijedi i za vrijeme izuzeća" },
      {
        ul: [
          "Trajanje boravka dopušteno bezviznim režimom pojedine zemlje",
          "Karantenska prijava i povezane sankcije",
          "Carinska ograničenja",
          "Kontrola granične policije po dolasku",
        ],
      },
      {
        p: "Izuzeće dakle uštedi jedan korak prije polaska. Na ono što se događa nakon slijetanja ne utječe.",
      },
      { h2: "Kada izuzeće završi" },
      {
        p: `Izuzeće je produljeno više puta i trenutačno vrijedi do ${EXEMPT_UNTIL} Ako ne bude ponovno produljeno, putnici iz tih zemalja od 1. siječnja 2028. ponovno će trebati K-ETA. Za putnike s hrvatskom putovnicom ništa se ne mijenja: K-ETA je potrebna već danas.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_FAQ },
      {
        note: "Kod K-ETA najveći gubitak ne nastaje zbog pristojbe, nego zbog plaćanja posredničkoj stranici za zahtjev koji se mogao podnijeti izravno na službenoj stranici ili koji uopće nije bio potreban.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "kraj-izuzeca",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Što će se dogoditi kada izuzeće istekne ${EXEMPT_UNTIL}?`,
    description: `Mnoge zemlje izuzete su od K-ETA do ${EXEMPT_UNTIL}; Hrvatska nije. Što taj datum znači i zašto za hrvatske putovnice ništa ne mijenja.`,
    related: ["novosti-keta", "keta-izuzeti-sto-uciniti", "izuzece-keta-2027"],
    blocks: [
      {
        p: `Sadašnje izuzeće privremeno je, a najavljeni datum njegova završetka je ${EXEMPT_UNTIL} Hrvatska nije na popisu zemalja s izuzećem: s hrvatskom putovnicom K-ETA je potrebna već sada i taj datum na tome ništa ne mijenja. Ova je stranica namijenjena onima koji putuju s državljanima zemalja s izuzećem ili žele razumjeti vremenski okvir. Ako se putovanje tih putnika približava tom datumu, preporučljivo je računati s ponovnim uvođenjem obveze od 1. siječnja 2028., a ne s novim produljenjem.`,
      },
      { h2: "Koji je datum mjerodavan" },
      {
        p: "Mjerodavan je dan dolaska u Koreju, a ne dan rezervacije ni dan polaska iz vaše zemlje. Let koji sleti nakon isteka izuzeća zahtijeva dozvolu, čak i ako je poletio ranije.",
      },
      { h2: "Ako putujete blizu krajnjeg datuma" },
      {
        ul: [
          `Ako se dolazak približava krajnjem datumu, putnik iz zemlje s izuzećem trebao bi ipak zatražiti K-ETA. Vrijedi ${F.validYears} godine, pa nepotreban zahtjev neće biti uzaludan. S hrvatskom putovnicom zahtjev je potreban uvijek, bez obzira na datum.`,
          "Ne oslanjajte se na obavijest zrakoplovnog prijevoznika. Provjera se obavlja na dan polaska, kada je za bilo kakve promjene već prekasno.",
          "Neposredno prije putovanja pregledajte službeni portal: produljenja i promjene ondje se najavljuju najprije.",
        ],
      },
      {
        note: "Izuzeće je već nekoliko puta mijenjano. Veleposlanstvo Republike Koreje u Belgiji objavilo je popis zemalja s izuzećem, ali ga obavijest o posljednjem produljenju ne ponavlja: odnosi li se izuzeće na putovnicu, pokazat će obavijest na zaslonu prilikom skeniranja stranice s osobnim podacima u službenom zahtjevu. Popise koje nađete drugdje, uključujući sažetke poput ovoga, smatrajte uputom na službenu stranicu, a ne njezinom zamjenom.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "ceste-pogreske",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Česte pogreške u zahtjevu za K-ETA i što navode službena česta pitanja",
    description:
      "Nema ispravaka nakon slanja, nova putovnica zahtijeva novu K-ETA, promjene putovanja treba ažurirati: pogreške na koje upozoravaju službene stranice K-ETA.",
    related: ["kako-podnijeti-keta", "valjanost-keta", "keta-odbijena", "dokumenti-keta"],
    blocks: [
      {
        p: "Službena stranica K-ETA ne objavljuje popis najčešćih pogrešaka, a K-ETA Center podnositeljima zahtjeva ne priopćuje točan razlog odbijanja jer su kriteriji povjerljivi. Objavljuje, međutim, opširna česta pitanja i niz obavijesti. Službene stranice izričito upozoravaju na svaku od sljedećih točaka.",
      },
      {
        note: "S hrvatskom putovnicom K-ETA je obvezna i ova se stranica izravno odnosi na vas.",
      },
      { h2: "1. Oslanjati se na mogućnost ispravka podataka nakon slanja" },
      {
        p: "Prije slanja možete ispraviti sve podatke. Nakon toga više ne. Prema službenim čestim pitanjima podaci iz putovnice (osobni podaci) ne mogu se nakon slanja promijeniti bez obzira na ishod; u tom je slučaju potrebno podnijeti novi zahtjev s točnim podacima. Već plaćena pristojba ne vraća se bez obzira na ishod.",
      },
      { h2: "2. Smatrati dozvolu s pogrešnim podacima valjanom" },
      {
        p: "Ako se podaci u odobrenoj K-ETA ne podudaraju s putovnicom (broj putovnice, državljanstvo, datum rođenja itd.), možda vam neće biti dopušten ukrcaj u zrakoplov ili na brod za Koreju, odnosno ulazak može biti odbijen. Službena je preporuka provjeriti točnost svih podataka prije plaćanja.",
      },
      { h2: "3. Pisati ime onako kako ste navikli" },
      {
        ul: [
          "Imena je potrebno unijeti latinicom (engleskim znakovima); posebni znakovi, poput spojnice (-), ne mogu se unijeti",
          "Prema čestim pitanjima upotrijebite prvi redak strojno čitljive zone (MRZ) u donjem dijelu stranice putovnice s osobnim podacima",
          "Ako putovnica ne razdvaja prezime i ime, dopušteno je unijeti puno ime točno onako kako je navedeno u MRZ-u",
          "Ako putovnica navodi samo godinu rođenja (primjerice 1999-XX-XX), unesite 1999-00-00",
        ],
      },
      { h2: "4. Putovati s drugom putovnicom" },
      {
        p: "Putovnica navedena na ukrcajnoj karti, putovnica s kojom ulazite u Koreju i putovnica za koju je izdana dozvola K-ETA moraju biti iste. Ako dobijete novu putovnicu zbog promjene imena, gubitka ili obnove, morate podnijeti novi zahtjev, čak i ako ste imali dozvolu za prethodnu putovnicu. Novi zahtjev potreban je i pri promjeni državljanstva, imena, spola, datuma rođenja, broja putovnice, datuma isteka putovnice, podataka o zaraznim bolestima ili kaznene evidencije. Sama promjena zanimanja ne zahtijeva novi zahtjev.",
      },
      { h2: "5. Ne ažurirati podatke o putovanju" },
      {
        p: "Ako se nakon odobrenja dozvole promijene svrha ulaska, adresa boravka, kontaktni podaci, predviđeni datum dolaska ili odlaska ili suputnici, prema službenim uputama potrebno ih je ažurirati na stranici [Update Travel Information] na stranici K-ETA. U protivnom prijeti odbijanje ulaska ili druge poteškoće.",
      },
      { h2: "6. Podnijeti zahtjev prekasno" },
      {
        ul: [
          "Zahtjev podnesen nakon ukrcaja u zrakoplov ili tek u Koreji može dovesti do odbijanja K-ETA ili do ograničenja ulaska",
          "Jedna od obavijesti K-ETA preporučuje podnošenje zahtjeva 1 do 2 mjeseca prije planiranog datuma ulaska",
          `Obrada obično traje najviše ${DECISION} i može se produljiti pri velikom broju zahtjeva`,
          "Zahtjevi se obrađuju redoslijedom zaprimanja; ubrzana obrada ne postoji",
          "Nedovršeni obrazac automatski se briše ako ga ne otvorite ponovno u roku od 7 dana",
        ],
      },
      { h2: "7. Ponavljati zahtjev nakon odbijanja" },
      {
        p: "Tko podnese 3 ili više zahtjeva u razdoblju od 6 mjeseci, može ponovno podnijeti zahtjev tek nakon 6 mjeseci od dana kada mu je priopćen ishod prvog zahtjeva. To se pravilo ne odnosi na novi zahtjev podnesen zbog pogrešno unesenih osobnih podataka: broja putovnice, imena, datuma rođenja, spola, državljanstva, fotografije itd. Ako morate putovati za vrijeme zabrane, službena obavijest upućuje na zahtjev za vizu u veleposlanstvu ili konzulatu Republike Koreje.",
      },
      { h2: "8. Fotografija koja ne ispunjava zahtjeve" },
      {
        ul: [
          "U boji, u formatu JPG, najviše 20 MB",
          "Bez dodataka poput šešira, marame ili sunčanih naočala",
          "Cijelo lice sprijeda, koje zauzima približno 75 % snimke, otvorenih očiju i s pogledom ravno u objektiv",
          "Vjerska odjeća je dopuštena, ali lice mora biti dobro vidljivo od čela do brade",
        ],
      },
      { h2: "9. Adresa e-pošte na koju ishod možda neće stići" },
      {
        p: "Jedna od obavijesti K-ETA navodi kašnjenja u isporuci poruka korisnicima Gmaila i traži upotrebu druge adrese. Dodaje da ista kašnjenja mogu zahvatiti i američke usluge poput outlook.com i hotmail.com.",
      },
      { h2: "10. Plaćanje koje ne uspije" },
      {
        p: "Ako se prikaže pogreška 3DS (provjera vlasnika kartice), prema čestim pitanjima potrebno je obratiti se izdavatelju kartice. Stranica s pristojbama navodi da plaćanje može biti neuspješno ako kartica ima blokirana plaćanja u inozemstvu.",
      },
      { h2: "11. Pretpostaviti da o ispunjavanju uvjeta odlučuje mjesto prebivališta" },
      {
        p: "Mjerodavno je državljanstvo navedeno na stranici putovnice s osobnim podacima. Mjesto prebivališta, mjesto polaska, viza treće zemlje ni cijepni status nemaju utjecaja.",
      },
      { h2: "Dvije stvari koje nisu formalne pogreške" },
      {
        ul: [
          "Neistiniti podaci: zahtjev s neistinitim podacima može u bilo kojem trenutku biti odbijen ili poništen, čak i nakon odobrenja dozvole, i može dovesti do sankcija ili ograničenja ulaska",
          "Korištenje K-ETA za rad ili studij: zaposlenje, studij i bilo koja druga djelatnost kojom se ostvaruje prihod zahtijevaju vizu koju izdaje veleposlanstvo ili konzulat Republike Koreje",
        ],
      },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_FEE },
      { source: { label: "K-ETA notice — Information about K-ETA (from 9 January 2023)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=99397" } },
      { source: { label: "K-ETA notice — Estimated time for K-ETA screening", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=11468" } },
      { source: SRC_RESTRICTION },
      { source: SRC_GMAIL },
    ],
    faq: [
      { q: "Mogu li K-ETA ispraviti nakon slanja?", a: "Ne. Podaci se mogu ispraviti samo prije slanja. Ako su podaci iz putovnice pogrešni, prema službenim čestim pitanjima potrebno je podnijeti novi zahtjev s točnim podacima." },
      { q: "Trebam li novu K-ETA ako promijenim posao?", a: "Ne. Prema službenim čestim pitanjima promjena zanimanja ne zahtijeva novi zahtjev. Nova putovnica, novo ime ili drugo državljanstvo, naprotiv, zahtijevaju ga." },
      { q: "Zašto je moja K-ETA odbijena?", a: "K-ETA Center ne priopćuje točan razlog jer su kriteriji povjerljivi. Ako želite ući u Koreju, česta pitanja upućuju na zahtjev za vizu u veleposlanstvu ili konzulatu Republike Koreje." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "sluzbena-keta-aplikacija",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Službena aplikacija K-ETA: gdje je preuzeti i što omogućuje",
    description:
      "Zahtjev se podnosi isključivo na k-eta.go.kr ili u službenoj aplikaciji K-ETA Ministarstva pravosuđa Republike Koreje. Što aplikacija omogućuje, a što ne mijenja.",
    related: ["sluzbena-keta-stranica", "kako-podnijeti-keta", "status-keta", "ceste-pogreske"],
    blocks: [
      {
        p: "Prema službenoj stranici K-ETA zahtjev se može podnijeti samo na www.k-eta.go.kr ili u mobilnoj aplikaciji pod nazivom K-ETA. Aplikacija je drugi pristup istom sustavu, a ne zasebna usluga.",
      },
      {
        note: `S hrvatskom putovnicom K-ETA je obvezna i zahtjev možete podnijeti u ovoj aplikaciji. Hrvatska nije među zemljama s izuzećem do ${EXEMPT_UNTIL}`,
      },
      { h2: "Gdje preuzeti aplikaciju" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Potražite „K-ETA“",
          "Na Google Playu kao razvojni programer naveden je 법무부 (Ministarstvo pravosuđa), a na App Storeu kao pružatelj Ministry of Justice",
          "Opis u trgovini predstavlja je kao službenu aplikaciju Vlade Republike Koreje i navodi www.k-eta.go.kr kao službenu stranicu",
          `Preuzimanje je besplatno. Pristojba za K-ETA u iznosu od ${F.fee} po osobi plaća se pri podnošenju zahtjeva`,
        ],
      },
      {
        note: "Prije instalacije provjerite naziv pružatelja. Službena aplikacija dolazi od Ministarstva pravosuđa Republike Koreje.",
      },
      { h2: "Što aplikacija olakšava" },
      {
        p: "Na internetskoj stranici potrebno je učitati fotografiju lica i snimku stranice putovnice s osobnim podacima, svaku u formatu JPG do 20 MB. Prema službenim čestim pitanjima aplikacija automatski prilagođava dimenzije i veličinu datoteke.",
      },
      { h2: "Što se još može učiniti u aplikaciji" },
      {
        ul: [
          "Pregledati ishod u odjeljku [K-ETA Application Results]",
          "Promijeniti podatke o putovanju u odjeljku [Update Travel Information] na kartici [Application Results]",
          "Provjeriti status zahtjeva, prema čestim pitanjima na internetskoj stranici ili u aplikaciji",
        ],
      },
      { h2: "Ako nešto ne radi" },
      {
        ul: [
          "Pogreške pri plaćanju u pregledniku na računalu: službena obavijest preporučuje pokušati s aplikacijom K-ETA ili mobilnom verzijom stranice na mobilnom uređaju",
          "Pogreške u aplikaciji: prema službenoj obavijesti deinstalirajte aplikaciju K-ETA i ponovno je instalirajte",
          "Pogreška 3DS (provjera vlasnika kartice): prema čestim pitanjima obratite se izdavatelju kartice",
        ],
      },
      { h2: "Što aplikacija ne mijenja" },
      {
        ul: [
          `Pristojba za zahtjev iznosi ${F.fee} po osobi (${USD_APPROX}); može se dodati naknada za internetsko plaćanje, obično približno 3 %. Službene stranice za aplikaciju ne navode drugu cijenu`,
          `Obrada obično traje najviše ${DECISION}, a ubrzana obrada ne postoji ni za jedan zahtjev`,
          `Odobrena K-ETA vrijedi ${F.validYears} godine bez obzira na to kojim je putem zahtjev podnesen`,
        ],
      },
      { source: { label: "K-ETA official website — application", url: F.officialUrl } },
      { source: SRC_FAQ },
      { source: SRC_FEE },
      { source: { label: "K-ETA notice — How to fix payment errors", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=56631" } },
      { source: { label: "K-ETA notice — How to fix errors when applying for K-ETA", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=268391" } },
      { source: { label: "Google Play — K-ETA (Ministry of Justice)", url: "https://play.google.com/store/apps/details?id=kr.go.keta" } },
      { source: { label: "App Store — K-ETA (Ministry of Justice)", url: "https://apps.apple.com/us/app/k-eta/id1562976724" } },
    ],
    faq: [
      { q: "Je li aplikacija K-ETA besplatna?", a: `Preuzimanje je besplatno. Pristojba za zahtjev za K-ETA u iznosu od ${F.fee} po osobi naplaćuje se pri podnošenju zahtjeva.` },
      { q: "Je li putem aplikacije brže nego putem internetske stranice?", a: "Službene stranice o tome ništa ne navode. Zahtjevi se obrađuju redoslijedom zaprimanja, a ubrzana obrada ne postoji." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "sluzbena-keta-stranica",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Službena stranica K-ETA i kako je prepoznati",
    description: `Zahtjev za K-ETA podnosite isključivo na www.k-eta.go.kr ili u službenoj aplikaciji K-ETA. Koreja podnošenje zahtjeva nije povjerila nijednom posredniku. Pristojba: ${F.fee} po osobi.`,
    related: ["sluzbena-keta-aplikacija", "cijena-keta", "kako-podnijeti-keta", "dolazna-kartica-i-e-vrata"],
    blocks: [
      {
        p: "Postoje dva službena načina podnošenja zahtjeva: internetska stranica www.k-eta.go.kr i mobilna aplikacija pod nazivom K-ETA. Službena stranica upozorava na posrednike sličnog izgleda i phishing stranice koje pod izlikom zahtjeva za K-ETA ili ubrzane obrade naplaćuju visoke naknade.",
      },
      { h2: "Ovlašteni posrednici ne postoje" },
      {
        p: "Prema obavijesti K-ETA Vlada Republike Koreje uslugu podnošenja zahtjeva za K-ETA nije povjerila nijednom posredniku, a otkrivene su neslužbene stranice koje naplaćuju višu pristojbu za zahtjev. Korejska imigracijska služba ponovila je to upozorenje u kolovozu 2025.: nijedan posrednik nije ovlašten, a zahtjevi se moraju podnositi putem službene stranice ili aplikacije K-ETA.",
      },
      { h2: "Što naplaćuje službena stranica" },
      {
        ul: [
          `${F.fee} po osobi (${USD_APPROX})`,
          "Može se dodati naknada za internetsko plaćanje, obično približno 3 %",
          "Plaćena pristojba ne vraća se bez obzira na ishod",
          "Prihvaćene kartice: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay i Alipay+",
          "Za zahtjeve podnesene nakon 3. srpnja 2023. u 9:00 (po korejskom vremenu) potvrda o plaćanju automatski se šalje na adresu e-pošte podnositelja zahtjeva",
        ],
      },
      { h2: "Koliko traje" },
      {
        p: `Prema službenoj stranici obrada obično traje najviše ${DECISION} i može se produljiti ako se zaprimi neočekivano velik broj zahtjeva. Zahtjevi se obrađuju redoslijedom zaprimanja; ubrzana obrada ne postoji.`,
      },
      { h2: "Tko upravlja stranicom i kako se obratiti podršci" },
      {
        ul: [
          "Stranicom upravlja Korea Electronic Travel Authorization (K-ETA) Center Ministarstva pravosuđa Republike Koreje",
          "K-ETA Center u pravilu ne pruža telefonsku ni osobnu podršku. Upiti se šalju putem [Ask Us] na korejskom, engleskom, tajlandskom ili ruskom jeziku",
          "Obrazac zahtjeva i važne obavijesti dostupni su na 10 jezika, ali polja zahtjeva prihvaćaju samo engleski",
          "Na internetskoj stranici neregistrirani korisnici mogu u jedan zahtjev uključiti do 9 dodatnih osoba, a registrirani do 1000",
        ],
      },
      { h2: "Elektronička dolazna kartica ima vlastitu službenu stranicu" },
      {
        p: `Korejska imigracijska služba upozorava na lažne stranice elektroničke dolazne kartice (e-Arrival card). Jedina službena stranica za tu svrhu je www.e-arrivalcard.go.kr; svaka stranica koja za tu svrhu traži podatke za plaćanje nije službena usluga. S hrvatskom putovnicom i odobrenom K-ETA dolaznu karticu ne morate predati. Predati je moraju, internetski na toj stranici ili u papirnatom obliku, hrvatski putnici koji ulaze bez K-ETA jer imaju ${F.ketaChildMaxAge} ili manje godina ili ${F.ketaSeniorMinAge} ili više godina ili jer putuju s vizom.`,
      },
      {
        note: `Ovaj je vodič neovisan i nije službena stranica. Ne primamo zahtjeve ni plaćanja. Zahtjev za K-ETA podnosite isključivo na ${F.officialHost} ili u aplikaciji K-ETA.`,
      },
      { source: { label: "K-ETA official website — application", url: F.officialUrl } },
      { source: { label: "K-ETA notice — Beware of non-official websites and agencies", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=114771" } },
      { source: { label: "Korea Immigration Service — Beware of unofficial K-ETA websites (18 August 2025)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/598009/artclView.do" } },
      { source: SRC_FEE },
      { source: { label: "K-ETA notice — How to get a payment receipt", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=130892" } },
      { source: SRC_FAQ },
      { source: { label: "Korea Immigration Service — Beware of fake e-Arrival card websites (9 March 2026)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/604164/artclView.do" } },
    ],
    faq: [
      { q: "Postoji li službeno ovlašteni posrednik za K-ETA?", a: "Ne. Korejska vlada navodi da obradu zahtjeva za K-ETA nije povjerila nijednom posredniku." },
      { q: "Mogu li nazvati K-ETA Center?", a: "K-ETA Center u pravilu ne pruža telefonsku ni osobnu podršku. Upotrijebite [Ask Us] na službenoj stranici." },
    ],
  },

  /* ── news ── */
  {
    slug: "novosti-keta",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Novosti o K-ETA: izuzeće produljeno do ${EXEMPT_UNTIL} i ranije promjene`,
    description: `Dana 23. studenoga 2026. najavljeno je produljenje izuzeća od K-ETA do ${EXEMPT_UNTIL}; Hrvatske se ono ne tiče. Službene promjene od 2021.`,
    related: ["izuzece-keta-2027", "pitanja-keta", "dolazna-kartica-i-e-vrata"],
    blocks: [
      {
        p: "Ova stranica sažima promjene K-ETA objavljene na službenim stranicama korejske vlade, uvijek s datumom koji navodi službena stranica. Ažurira se pri svakoj reviziji tih stranica; datum posljednje revizije naveden je iznad.",
      },
      { h2: `23. studenoga 2026.: izuzeće produljeno do ${EXEMPT_UNTIL}` },
      {
        ul: [
          `Privremeno izuzeće produljeno je za još jednu godinu. Produljeno razdoblje traje od 1. siječnja 2027. do ${EXEMPT_UNTIL} (po korejskom vremenu)`,
          "Produljenje se odnosi na zemlje i regije koje trenutačno imaju izuzeće. Obavijest ih ne nabraja; putnicima s izuzećem prikazuje se obavijest prilikom skeniranja stranice putovnice s osobnim podacima u zahtjevu",
          "Putnici s izuzećem mogu ipak zatražiti K-ETA i platiti pristojbu, primjerice kako ne bi morali predati dolaznu karticu",
          "Već odobrene K-ETA ostaju valjane do isteka. Plaćene pristojbe ne vraćaju se",
        ],
      },
      {
        note: "Za putnike s hrvatskom putovnicom ovo produljenje ništa ne mijenja: Hrvatska nije na popisu zemalja s izuzećem i K-ETA ostaje obvezna.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23. prosinca 2025.: izuzeće produljeno na cijelu 2026. godinu" },
      {
        ul: [
          "Ministarstvo pravosuđa produljilo je privremeno izuzeće za još jednu godinu radi potpore turizmu; produljeno razdoblje obuhvaćalo je cijelu 2026. godinu (po korejskom vremenu)",
          "Putnici s izuzećem koji su željeli iskoristiti pogodnosti dozvole K-ETA, primjerice da ne predaju dolaznu karticu, mogli su je zatražiti i platiti pristojbu",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Nakon ${EXEMPT_UNTIL}` },
      {
        p: "Obavijest od 23. studenoga 2026. obuhvaća razdoblje do kraja 2027. i ne navodi što će uslijediti. Ako ne dođe do novog produljenja, putnici iz zemalja s izuzećem od 1. siječnja 2028. ponovno će trebati K-ETA. Tko putuje oko tog datuma ili kasnije, trebao bi neposredno prije polaska pregledati obavijesti K-ETA.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Ranije promjene" },
      {
        ul: [
          "1. rujna 2021.: uvođenje K-ETA",
          "1. rujna 2022.: putnici iz tadašnjih 112 zemalja koje ispunjavaju uvjete za K-ETA trebaju K-ETA prije ukrcaja u zrakoplov ili na brod koji iz inozemstva plovi ili leti na Jeju",
          "9. siječnja 2023.: nositelji diplomatskih i službenih putovnica oslobođeni su K-ETA",
          `3. srpnja 2023.: od K-ETA oslobođeni su putnici bez vize u dobi od ${F.ketaChildMaxAge} ili manje godina i ${F.ketaSeniorMinAge} ili više godina, a valjanost se produljuje s 2 na ${F.validYears} godine. Za zahtjeve podnesene od 9:00 (po korejskom vremenu) tog dana potvrda o plaćanju šalje se automatski e-poštom`,
          "18. ožujka 2024.: kao svrha ulaska dodaje se „Tour (Incentive Travel)“ za putovanja i sastanke 10 ili više osoba koje financira tvrtka",
          "31. kolovoza 2025.: Korejska imigracijska služba otvara u zračnoj luci Incheon, privremeno do prosinca, zaseban ulazni šalter za strane poslovne putnike",
          "2026. (obavijest od 11. ožujka 2026.): K-ETA Center obavještava o kašnjenjima u isporuci poruka korisnicima Gmaila i traži upotrebu druge adrese",
        ],
      },
      { source: { label: "K-ETA notice — Beware of non-official websites and agencies (implementation date)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=114771" } },
      { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
      { source: { label: "K-ETA notice — Information about K-ETA (from 9 January 2023)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=99397" } },
      { source: { label: "K-ETA notice — Expansion of validity and age exemption (3 July 2023)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175270" } },
      { source: { label: "K-ETA notice — How to get a payment receipt", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=130892" } },
      { source: { label: "K-ETA notice — New purpose of entry: Tour (Incentive Travel)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=223021" } },
      { source: { label: "Korea Immigration Service — Reduced wait times for foreign business travellers (27 August 2025)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/598244/artclView.do" } },
      { source: SRC_GMAIL },
      {
        note: "Ovdje ne navodimo datum početka privremenog izuzeća ni datume produljenja prije 2025. Starije obavijesti više nisu dostupne na k-eta.go.kr i te datume nije bilo moguće provjeriti ni na jednoj službenoj stranici.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "viza-c3-kratki-boravak",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Korejska viza za kratkotrajni boravak (C-3): kada vam je umjesto K-ETA potrebna viza",
    description:
      "Odbijena K-ETA, zabrana podnošenja zahtjeva, rad ili studij: u tim slučajevima put vodi preko vize. Kategorije vize za kratkotrajni boravak C-3.",
    related: ["keta-odbijena", "trajanje-boravka-koreja", "ceste-pogreske"],
    blocks: [
      {
        p: "K-ETA postoji samo za putnike koji u Koreju mogu ući bez vize. U nizu situacija službene stranice K-ETA upućuju umjesto toga na vizu, koja se traži putem veleposlanstva ili konzulata Republike Koreje.",
      },
      { h2: "Kada vam je potrebna viza" },
      {
        ul: [
          "Vaša K-ETA je odbijena: prema čestim pitanjima u tom slučaju zatražite vizu u najbližem veleposlanstvu ili konzulatu Republike Koreje",
          "Na vas se odnosi zabrana podnošenja zahtjeva (3 ili više zahtjeva u razdoblju od 6 mjeseci), a morate putovati za to vrijeme",
          "Namjeravate raditi, studirati ili obavljati drugu djelatnost kojom se ostvaruje prihod",
          "Vaše državljanstvo nije oslobođeno obveze vize: ispunjavanje uvjeta za K-ETA ovisi o državljanstvu navedenom na stranici putovnice s osobnim podacima. To se ne odnosi na hrvatske putovnice, koje su oslobođene obveze vize i stoga koriste K-ETA",
        ],
      },
      { h2: "Ako već imate vizu" },
      {
        p: "Tko ima valjanu korejsku vizu, ne treba K-ETA. Prema službenim uputama, uz valjanu vizu boravišni status i njegovo trajanje određuju se prema toj vizi, bez obzira na to imate li i K-ETA.",
      },
      { h2: "Kategorije vize za kratkotrajni boravak C-3" },
      {
        p: "Na portalu Korea Visa Portal „Short Term Visit“ naveden je za boravke do 90 dana i dijeli se na sljedeće kategorije:",
      },
      {
        ul: [
          "Short-Term General (C-3-1)",
          "Group Tourist (C-3-2)",
          "Business Visitor (General) (C-3-4)",
          "Business Visitor (Agreement) (C-3-5)",
          "Business Visitor (Sponsored) (C-3-6)",
          "Short term Visitor (Overseas Korean) (C-3-8)",
          "Ordinary Tourist (C-3-9)",
          "Direct Transit Visa (Air-side) (C-3-10)",
        ],
      },
      {
        p: "Visa Navigator opisuje Short-Term General (C-3-1) kao kategoriju za posjete rodbini, prijateljske utakmice, sudjelovanje na događanjima i sastancima, kulturu i umjetnost, opće osposobljavanje, tečajeve, vjerske obrede, prikupljanje znanstvene građe i slične svrhe. Djelatnost kojom se ostvaruje prihod i zaposlenje nisu dopušteni.",
      },
      {
        p: "Nositelji kartice APEC Business Travel Card pri ulasku dobivaju status Short-Term Business (C-3-4) i mogu ostati do 90 dana.",
      },
      { h2: "Kako podnijeti zahtjev" },
      {
        p: "Visa Navigator navodi tri načina: zahtjev putem diplomatsko-konzularnog predstavništva Republike Koreje u inozemstvu, zahtjev za elektroničku vizu i zahtjev za potvrdu o izdavanju vize (Confirmation of Visa Issuance). Dostupan način, potrebni dokumenti, pristojba i trajanje obrade ovise o državljanstvu i o nadležnom veleposlanstvu ili konzulatu. Prije podnošenja zahtjeva raspitajte se kod njih ili u Visa Navigatoru.",
      },
      {
        note: "Immigration Contact Center dostupan je na broju +82-1345. Hrvatski nije među ponuđenim jezicima; preporučujemo engleski, dostupan od 9:00 do 22:00 (po korejskom vremenu).",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Trebam li K-ETA ako imam korejsku vizu?", a: "Ne. Prema službenim čestim pitanjima nositelji valjane korejske vize ne trebaju K-ETA." },
      { q: "Koji su dokumenti potrebni za vizu C-3?", a: "Ovisi o državljanstvu i o nadležnom veleposlanstvu ili konzulatu Republike Koreje. Raspitajte se kod njih ili na portalu Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-odbijena",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA odbijena: što dalje?",
    description:
      "Odbijanje automatski ne znači da ne možete putovati, ali je internetski put zatvoren. Koji je u praksi sljedeći korak.",
    related: ["viza-c3-kratki-boravak", "ceste-pogreske"],
    blocks: [
      {
        p: `O većini zahtjeva odlučuje se u roku od ${DECISION}. Ako je ishod odbijanje, u praksi ne možete ući bez vize i umjesto toga morate zatražiti vizu.`,
      },
      {
        note: "S hrvatskom putovnicom K-ETA je obvezna, pa se odbijanje izravno odnosi na vas: bez K-ETA ili vize nećete moći otputovati u Koreju.",
      },
      { h2: "Ponovni zahtjev rijetko pomaže" },
      {
        p: "Tko ponovno pošalje iste podatke, u pravilu dobiva isti ishod. Ako je nešto pogrešno uneseno, primjerice broj putovnice, datum rođenja ili ime napisano drukčije nego u putovnici, isplati se to ispraviti. U protivnom put vodi preko zahtjeva za vizu u diplomatsko-konzularnom predstavništvu Republike Koreje u inozemstvu.",
      },
      { h2: "Ne putujte naslijepo" },
      {
        p: "Zrakoplovni prijevoznici provjeravaju status prije ukrcaja. Tko dođe u zračnu luku s odbijanjem u sustavu, bit će odbijen već pri prijavi za let, a ne tek na granici.",
      },
      {
        note: "Odbijanje je odluka o konkretnom zahtjevu, a ne trajna zabrana. Zahtjev za vizu razmatra se zasebno i na temelju vlastite dokumentacije.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "tranzit-kroz-koreju",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Presjedanje u Koreji: trebate li K-ETA?",
    description:
      "Trebate li pri presjedanju K-ETA, ovisi o tome prolazite li ulaznu kontrolu. Boravak u tranzitnom prostoru i ulazak u zemlju dvije su različite stvari.",
    related: ["dolazak-u-koreju", "tekucine-i-powerbankovi", "zracne-luke-koreja"],
    blocks: [
      {
        p: "Presjedanje u Incheonu jedan je od najčešćih razloga za ovo pitanje, a odgovor ovisi o jednoj točki: napuštate li međunarodni tranzitni prostor?",
      },
      { h2: "Ako ostanete u tranzitnom prostoru" },
      {
        p: "Tko ostane u međunarodnom tranzitnom prostoru i ukrca se na sljedeći let, ne ulazi u Koreju. Stoga mu nije potrebna ni dozvola za ulazak, jer do ulaska ne dolazi.",
      },
      { h2: "Ako napustite zračnu luku" },
      {
        p: "Tko prođe ulaznu kontrolu kako bi preuzeo predanu prtljagu, prenoćio izvan zračne luke ili između dva leta razgledao grad, ulazi u zemlju. U tom je slučaju mjerodavna K-ETA (ili važeće izuzeće za zemlje s izuzećem), kao i pri odmoru.",
      },
      { h2: "Kod dugih presjedanja situacija se komplicira" },
      {
        ul: [
          "Prtljaga koja nije predana do konačnog odredišta prisiljava vas na ulazak u zemlju",
          "Presjedanje s noćenjem u hotelu izvan zračne luke smatra se ulaskom",
          "Promjena terminala koja zahtijeva ponovni prolazak ulazne kontrole smatra se ulaskom",
        ],
      },
      {
        note: `Razjasnite to prije rezervacije, a ne tek na šalteru za presjedanje. S hrvatskom putovnicom, ako postoji mogućnost da napustite zračnu luku, zatražite K-ETA unaprijed i imajte dozvolu kod sebe: vrijedi ${F.validYears} godine, pa neće biti uzaludna.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "granicna-kontrola-dolazak",
    enSlug: "border-questions",
    added: ADDED,
    title: "Što vas čeka po dolasku u Koreju",
    description:
      "Ulazna kontrola, karantena i carina tri su zasebne provjere. Tko zna što svaka od njih pita, proći će za deset minuta umjesto za sat vremena.",
    related: ["dolazak-u-koreju", "dolazna-kartica-i-e-vrata", "lijekovi-na-putovanju"],
    blocks: [
      {
        p: "Putnici u dolasku prolaze tri provjere za koje su nadležna tri različita tijela. Svaka pita nešto drugo i ima vlastite obrasce.",
      },
      { h2: "1. Ulazna kontrola" },
      {
        ul: [
          "Koliko dugo i gdje ćete boraviti",
          "Imate li kartu za nastavak putovanja ili povratnu kartu",
          "Svrha posjeta",
          "Otisci prstiju i fotografija lica, kod većine putnika u dolasku",
        ],
      },
      {
        p: "Ovdje se utvrđuje dopušteno trajanje boravka. Valjana K-ETA, s hrvatskom putovnicom obvezna, dovodi vas do ovog šaltera; o ishodu ne odlučuje.",
      },
      { h2: "2. Karantena" },
      {
        p: `Koreja kontrolira putnike u dolasku zbog proizvoda životinjskog i biljnog podrijetla. To nije formalnost: tko ih ne prijavi, prema odredbama ${QUARANTINE_LAW} riskira novčanu kaznu do ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Carina" },
      {
        p: `Svi putnici predaju prijavu osobnih stvari. Robu iznad ograničenja od ${F.customsGoodsAllowance} potrebno je ocariniti.`,
      },
      { h2: "Što pripremiti prije slijetanja" },
      {
        ul: [
          "Potpunu adresu smještaja u Koreji",
          "Podatke o sljedećem letu",
          "Istinit odgovor na pitanje o hrani i biljkama u prtljazi",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Ako niste sigurni treba li nešto prijaviti, prijavite to. Tko prijavi nešto što je na kraju dopušteno, ne mora se bojati nikakve sankcije.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "karantena-hrana",
    enSlug: "quarantine",
    added: ADDED,
    title: "Karantena u Koreji: meso, biljke i kazna za neprijavljivanje",
    description: `Tko pri dolasku u Koreju ne prijavi proizvode životinjskog ili biljnog podrijetla, riskira novčanu kaznu do ${QUARANTINE_MAX_FINE}.`,
    related: ["dolazak-u-koreju", "lijekovi-na-putovanju", "carinske-olaksice-koreja"],
    blocks: [
      {
        p: "Koreja je znatno pooštrila graničnu karantenu zbog afričke svinjske kuge i drugih zaraznih bolesti životinja. Mesni proizvodi u prtljazi jedan su od putova širenja tih bolesti, a pravila se primjenjuju pri dolasku.",
      },
      { h2: "Sankcije" },
      {
        p: `Tko ne preda karantensku prijavu, prema odredbama ${QUARANTINE_LAW} može biti kažnjen novčanom kaznom do ${QUARANTINE_MAX_FINE}. Kazna se odnosi na samo neprijavljivanje, a ne samo na robu za koju se utvrdi da je zabranjena.`,
      },
      { h2: "Što morate prijaviti" },
      {
        ul: [
          "Meso i mesne proizvode svih vrsta, uključujući dimljene, sušene ili konzervirane",
          "Mliječne proizvode i jaja",
          "Svježe voće, povrće, sjemenke i orašaste plodove",
          "Biljke, zemlju i predmete na kojima je zemlja",
          "Žive životinje i sve što je korišteno sa životinjama",
        ],
      },
      { h2: "Što putnici smatraju bezopasnim, a nije" },
      {
        ul: [
          "Suhomesnati proizvodi ili sušeno meso kupljeno u zračnoj luci polaska",
          "Domaća hrana koju je pripremila obitelj",
          "Sušeno meso u paketićima instant rezanaca",
          "Voće iz zrakoplova",
        ],
      },
      { h2: "Pravilo koje vas štiti" },
      {
        p: "Prijava ništa ne stoji. Ako je roba dopuštena, zadržavate je; ako nije, bit će uništena i stvar je riješena. Kazna se odnosi na onoga tko ne prijavi, pa šutnja nikada nije najbolji izbor.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "carinske-olaksice-koreja",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Carinske olakšice pri ulasku u Koreju",
    description: `Opće ograničenje iznosi ${F.customsGoodsAllowance}, uz zasebna ograničenja za alkohol, duhan i parfem. Osobe mlađe od ${F.customsAgeMin} godina nemaju pravo na olakšicu za alkohol ni duhan.`,
    related: ["dolazak-u-koreju", "novac-i-napojnice", "povrat-poreza-koreja", "pusenje-vejp-alkohol"],
    blocks: [
      {
        p: "Carina i karantena dvije su različite stvari. Karantena pita predstavlja li roba zdravstveni rizik; carina pita treba li platiti carinu. Oboje se prijavljuje pri dolasku, a prolazak jedne provjere ne znači ispunjenje druge.",
      },
      { h2: "Ograničenja" },
      {
        ul: [
          `Roba općenito: ukupna vrijednost ${F.customsGoodsAllowance}`,
          `Alkohol: ukupno do ${F.customsAlcoholLitres} litre i ${F.customsAlcoholValue}, računa se odvojeno od općeg ograničenja`,
          `Duhan: ${F.customsCigarettes} cigareta`,
          `Parfem: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Dobna granica" },
      {
        p: `Putnici mlađi od ${F.customsAgeMin} godina, računano prema godini rođenja, a ne prema datumu rođendana, nemaju pravo na olakšicu za alkohol ni duhan. Upravo ovdje griješe obitelji koje računaju na korištenje olakšice maloljetnog djeteta.`,
      },
      { h2: "Ako prekoračite ograničenje" },
      {
        p: "Prijavite to. Carina i porezi obračunavaju se na iznos iznad ograničenja. Neprijavljivanje robe iznad ograničenja zaseban je problem, neovisan o samom porezu, i skuplje stoji.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "U ograničenje se uračunavaju i kupnje u bescarinskim prodavaonicama na putu u Koreju. Kupnja u zaštićenoj zoni ne oslobađa ih ograničenja.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "odlazak-i-povratak",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Odlazak iz Koreje i povratak s istom K-ETA",
    description: `K-ETA vrijedi ${F.validYears} godine za višekratne ulaske; nije potrebno podnositi zahtjev prije svakog putovanja. Pri svakom ulasku trajanje boravka utvrđuje se iznova.`,
    related: ["dolazak-u-koreju", "povrat-poreza-koreja", "tekucine-i-powerbankovi"],
    blocks: [
      {
        p: `K-ETA vrijedi ${F.validYears} godine i za višekratne ulaske. Kratki izlasci iz Koreje s povratkom stoga ne zahtijevaju novi zahtjev. Svaki se ulazak, međutim, razmatra zasebno i granična policija svaki put utvrđuje dopušteno trajanje boravka.`,
      },
      {
        note: `S hrvatskom putovnicom K-ETA vam je potrebna i za ta putovanja, a istu možete više puta koristiti dok je valjana. Prema službenoj stranici zemalja koje ispunjavaju uvjete, trajanje boravka za hrvatske putovnice iznosi ${STAY_CROATIA}.`,
      },
      { source: SRC_STAY },
      { h2: "Što se ne poništava" },
      {
        ul: [
          "Samo oslobođenje od obveze vize: režim od 30 dana ne pretvara se višekratnim ulascima u stalni boravak",
          "Valjanost vaše K-ETA: i dalje istječe na izvorni datum",
          "Evidencija o tome kako ste je dosad koristili",
        ],
      },
      { h2: "Česti posjeti privlače pozornost" },
      {
        p: "Kao i većina zemalja, Koreja ulazak bez vize smatra ulaskom radi posjeta. Tko na nekoliko dana otputuje i vraća se svaki put kada istekne dopušteno trajanje boravka, evidentiran je u sustavu, a granična policija može odbiti ulazak čak i uz valjanu K-ETA.",
      },
      { h2: "Što pripremiti pri ponovnom ulasku" },
      {
        ul: [
          "Kartu za nastavak putovanja ili povratnu kartu",
          "Adresu smještaja u Koreji",
          "Dokaz da ćete se vratiti kući: posao, studij, obitelj",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "putne-dozvole-usporedba",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Koja vam je putna dozvola potrebna? NZeTA, eVisitor, K-ETA, ESTA i druge u usporedbi",
    description:
      "Slični nazivi, vrlo različita pravila. Koji sustav vrijedi za koje odredište, koliko stoji i do kojih pogrešaka dovodi njihovo miješanje.",
    related: ["cijena-keta", "trajanje-boravka-koreja", "sluzbena-keta-stranica"],
    blocks: [
      {
        p: "Izvana se elektroničke putne dozvole čine zamjenjivima. Nisu. Svaka zemlja ima vlastiti sustav s vlastitim popisom zemalja koje ispunjavaju uvjete, vlastitom cijenom i vlastitim shvaćanjem onoga što dokument jest: neke su dozvole vize, a druge izričito nisu.",
      },
      {
        p: `Ova stranica pokazuje što je što. Za Južnu Koreju to je K-ETA, koja stoji ${F.fee}.`,
      },
      {
        note: "Jedno pravilo vrijedi svugdje: zahtjev se podnosi na stranici nadležne vlade i nijedan posrednik ne može ubrzati odluku. Stranice koje naplaćuju višestruki iznos službene pristojbe za vas ispunjavaju isti obrazac.",
      },
      { h2: "Južna Koreja: K-ETA" },
      {
        p: `Stoji ${F.fee} i vrijedi ${F.validYears} godine. Neka državljanstva imaju privremeno izuzeće do ${EXEMPT_UNTIL}, ali Hrvatska nije među njima: s hrvatskom putovnicom K-ETA je potrebna. Koliko dugo možete ostati, određuje bezvizni režim vašeg državljanstva, a ne sama K-ETA: obično ${STAY_RANGE}.`,
      },
      { h2: "Novi Zeland: NZeTA" },
      {
        p: "Prethodna dozvola za putovnice oslobođene obveze vize, a ne viza. Cijena se sastoji od dva dijela: pristojbe za zahtjev i zasebnog doprinosa za zaštitu prirode i turizam. Zbog toga se ukupni iznosi razlikuju ovisno o izvoru.",
      },
      { h2: "Australija: eVisitor ili ETA" },
      {
        p: "Australija koristi dva sustava ovisno o putovnici. eVisitor (subclass 651) je viza i besplatan je. ETA (subclass 601) je plaćena alternativa i traži se u službenoj aplikaciji.",
      },
      { h2: "Ujedinjena Kraljevina: ETA" },
      {
        p: "Odnosi se na posjete do 6 mjeseci Ujedinjenoj Kraljevini, Jerseyju, Guernseyju i Otoku Man. GOV.UK navodi cijenu od 20 £. Traži se putem službene usluge.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Sjedinjene Američke Države: ESTA, i Kanada: eTA" },
      {
        p: "Obje zemlje imaju usporedive sustave za putnike oslobođene obveze vize. Njihove pristojbe ovdje ne navodimo jer u vrijeme pisanja ove stranice aktualne iznose nije bilo moguće provjeriti u službenim izvorima, a zastarjela cijena gora je od nikakve. Provjerite ih izravno na službenim stranicama, i samo ondje.",
      },
      {
        ul: [
          "Sjedinjene Američke Države: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Pogreške koje stvarno stoje novca" },
      {
        ul: [
          "Pretpostaviti da jedna dozvola pokriva putovanje kroz više zemalja. Svako odredište treba razmotriti zasebno, uključujući presjedanje pri kojem napuštate zračnu luku.",
          "Pretpostaviti da je riječ o vizi. Neke su dozvole vize, a druge nisu, i ta razlika određuje što smijete raditi u odredišnoj zemlji.",
          "Pretpostaviti da je cijena konačna. Nekoliko sustava naplaćuje dodatni doprinos ili drukčiji iznos ovisno o načinu podnošenja zahtjeva.",
          "Podnijeti zahtjev putem plaćenog posrednika u uvjerenju da će biti brže. Riječ je o istom obrascu i istoj odluci.",
        ],
      },
      { h2: "Provjerite vlastitu putovnicu, a ne sažetak" },
      {
        p: "Popisi zemalja koje ispunjavaju uvjete mijenjaju se, a tko ima dvije putovnice, često dobiva dva različita odgovora. Svaki od navedenih sustava nudi službeni način provjere. Upotrijebite ga za putovnicu s kojom stvarno putujete.",
      },
    ],
  },
];
