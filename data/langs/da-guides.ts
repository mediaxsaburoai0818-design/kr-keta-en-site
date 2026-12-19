import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * Dansk version af de supplerende emner (struktur = de-guides.ts, kilde = data/pages.ts efter enSlug).
 * ⚠️ Tal kommer fra F (data/facts.ts). Skriv dem ikke direkte i teksten.
 * ⚠️ Læsere = dansk pas = FRITAGET for K-ETA til og med den 31. december 2027
 *    (officiel K-ETA-meddelelse af 23. november 2026, F.exemptionExtensionNoticeUrl).
 *    Omskriv ikke til "ansøg nu". En ansøgning under fritagelsen er frivillig
 *    (gebyret betales; fordelen ifølge meddelelsen = intet indrejsekort).
 *    Danmark står på listen over fritagne lande, som Koreas ambassade har offentliggjort (F.exemptionListUrl);
 *    den endelige kontrol er fortsat pop op-meddelelsen, når passet scannes på k-eta.go.kr.
 */

/** Lokaliserede skrivemåder. ⚠️ Værdierne svarer til FACTS (tilføj ikke andre oplysninger). */
const EXEMPT_UNTIL = "31. december 2027"; // = F.exemptionUntilExtended
const DECISION = "72 timer"; // = F.decisionTypical
const USD_APPROX = "ca. 7–8 amerikanske dollar"; // = F.feeUsdApprox
const STAY_RANGE = "30 til 90 dage"; // = F.stayRange
const STAY_DENMARK = "90 dage"; // = F.stayByCountry.denmark
const QUARANTINE_MAX_FINE = "5 millioner won (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `loven om forebyggelse af smitsomme dyresygdomme (${F.quarantineLaw})`;

/** Dato for kontrol på de officielle hjemmesider (= NEW_CHECKED på de engelske sider) */
const CHECKED = "15. november 2026";
/** Sider, der angiver datoen for den forlængede fritagelse */
const CHECKED_EXEMPT = "19. december 2026";
const ADDED = "2026-12-19";

const SRC_PORTAL = { label: "K-ETA official portal", url: "https://www.k-eta.go.kr/portal/apply/index.do" };
const SRC_FAQ = { label: "K-ETA — Frequently asked questions", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=faq2" };
const SRC_FEE = { label: "K-ETA — Fee information", url: "https://www.k-eta.go.kr/portal/guide/viewetafeeinformation.do" };
const SRC_GUIDE = { label: "K-ETA — Application guide", url: "https://www.k-eta.go.kr/portal/guide/viewetaapplication.do" };
const SRC_RESTRICTION = { label: "K-ETA notice — Restriction on the number of applications", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=38748" };
const SRC_GMAIL = { label: "K-ETA notice — Delay in Gmail email reception", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=307497" };
const SRC_QIA = { label: "Animal and Plant Quarantine Agency — Rules for overseas travellers", url: "https://www.qia.go.kr/english/html/Animal_livestock/02AnimalLivestock_003-5.jsp" };
const SRC_EXTENSION = { label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)", url: F.exemptionExtensionNoticeUrl };
const SRC_EXEMPT_LIST = { label: "Embassy of the Republic of Korea — K-ETA temporary exemption: list of countries and regions", url: F.exemptionListUrl };

export const daGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "hvad-er-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    title: "Hvad er K-ETA? Koreas rejsetilladelse kort forklaret",
    description:
      "K-ETA er Sydkoreas elektroniske rejsetilladelse for visumfrie rejsende: hvad den er, hvem den gælder for, og hvorfor danske statsborgere ikke har brug for den i dag.",
    related: ["ankomst-til-korea", "skal-jeg-have-keta", "opholdets-laengde-korea"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) er en onlinetilladelse, som visumfrie rejsende normalt skal have inden flyvningen til Sydkorea. Den koster ${F.fee} (${USD_APPROX}) og er gyldig i ${F.validYears} år.`,
      },
      { h2: "Kontrollér fritagelsen, før du ansøger" },
      {
        p: `Det er her, de fleste vejledninger tager fejl. Sydkorea har midlertidigt ophævet kravet om K-ETA for en række lande og regioner til og med den ${EXEMPT_UNTIL}, og Danmark er et af dem. Hvis dit statsborgerskab er fritaget, har du ikke brug for en K-ETA. Det er dog stadig muligt at ansøge frivilligt – den officielle meddelelse nævner som fordel, at du så ikke skal udfylde et indrejsekort – men i så fald betaler du gebyret.`,
      },
      {
        note: `Den officielle meddelelse om forlængelsen opregner ikke de fritagne lande; listen er offentliggjort af Republikken Koreas ambassade og omfatter Danmark. Den afgørende kontrol er fortsat den pop op-meddelelse, som fritagne rejsende får, når de scanner passets dataside i ansøgningen på ${F.officialHost}. Kontrollér dit pas på den måde, før du gør noget andet.`,
      },
      { h2: "Det er ikke et visum" },
      {
        p: "K-ETA giver ikke ret til indrejse. Den bekræfter, at du må gå om bord. Ved ankomsten er det fortsat grænsemyndigheden, der træffer afgørelse om indrejsen, og den kan nægte den.",
      },
      { h2: "Den afgør ikke, hvor længe du må blive" },
      {
        p: `Hvor længe du må opholde dig, følger af aftalen om visumfrihed mellem Korea og dit land – typisk ${STAY_RANGE}; for danske pas angiver den officielle hjemmeside ${STAY_DENMARK}. To rejsende på samme fly med samme K-ETA kan få tilladelse til ophold af forskellig længde.`,
      },
      { source: { label: "K-ETA — Eligible countries and allowed period of stay", url: F.stayByCountryUrl } },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "skal-jeg-have-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    title: "Skal jeg have K-ETA? Sådan kontrollerer du, om du er fritaget",
    description:
      "Mange lande er midlertidigt fritaget for K-ETA til og med den 31. december 2027, herunder Danmark. Sådan kontrollerer du dit pas, og hvad der gælder for dem, der ikke er fritaget.",
    related: ["ankomstkort-og-e-gates", "rejse-med-boern", "keta-fritagelse-2027"],
    blocks: [
      {
        p: `Før du bruger penge, bør ét spørgsmål være afklaret: er dit pas fritaget lige nu? Fritagelsen gælder til og med den ${EXEMPT_UNTIL} og afhænger af statsborgerskabet – ikke af, hvor du bor, eller hvilket flyselskab du rejser med. For danske pas gælder den i øjeblikket: fra den 1. januar 2028 forventes K-ETA igen at blive obligatorisk, medmindre fritagelsen forlænges yderligere.`,
      },
      { h2: "Sådan kontrollerer du det" },
      {
        ul: [
          `Påbegynd ansøgningen på den officielle hjemmeside (${F.officialHost}) eller i K-ETA-appen. Ifølge den officielle meddelelse får fritagne rejsende en pop op-meddelelse, når de scanner passets dataside.`,
          "Det er det pas, du faktisk rejser med, der tæller – ikke et eventuelt andet statsborgerskab.",
          "Den, der er fritaget, skal hverken ansøge eller betale. Det er dog muligt at ansøge for at slippe for indrejsekortet; så betaler du gebyret.",
          "Den, der ikke er fritaget, skal gennemføre ansøgningen inden afrejsen.",
        ],
      },
      { h2: "Listen over fritagne lande" },
      {
        p: "Fritagelsen er blevet forlænget og ændret mere end én gang, og antallet af lande angives forskelligt i forskellige medier. Meddelelsen om forlængelsen af 23. november 2026 opregner ikke landene: den gælder de lande, der i øjeblikket er fritaget. Listen er offentliggjort af Republikken Koreas ambassade, og Danmark står på den. Tallet 67, som optræder i visse artikler, er ifølge de officielle ofte stillede spørgsmål antallet af visumfrie lande og regioner, som K-ETA gælder for, ikke antallet af fritagne lande. En liste, der er kopieret ind i en vejledning, kan blive forældet, uden at nogen opdager det: den endelige kontrol er pop op-meddelelsen i den officielle ansøgning.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "Fritaget betyder ikke, at du intet skal forberede" },
      {
        p: "Også uden K-ETA skal du have et gyldigt pas til rejsen, en billet til videre- eller hjemrejse og en adresse i Korea til indrejsekortet. Visse rejsende bliver desuden bedt om at afgive en indrejseerklæring.",
      },
      {
        note: "Den, der rejser på visum (arbejde, studier, længere ophold), er ikke berørt af K-ETA. Den findes kun for visumfri indrejse.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "pas-og-oplysninger",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "K-ETA er knyttet til ét pas",
    description:
      "K-ETA er knyttet til det pas, ansøgningen blev indgivet med. Et nyt pas får den til at udløbe før tid, og oplysninger, der ikke stemmer, stopper dig ved check-in.",
    related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "almindelige-fejl"],
    blocks: [
      {
        p: `En K-ETA er gyldig i ${F.validYears} år, men med en betingelse, som mange overser: den er knyttet til det pas, ansøgningen blev indgivet med. Hvis passet udskiftes, kan tilladelsen ikke længere bruges, selv om de ${F.validYears} år endnu ikke er gået.`,
      },
      { h2: "Hvornår en ny ansøgning er nødvendig" },
      {
        ul: [
          "Passet er blevet fornyet eller udskiftet",
          "Passet er udstedt på ny efter bortkomst eller beskadigelse",
          "Du rejser på et andet statsborgerskab",
        ],
      },
      { h2: "Udfyld oplysningerne præcis, som de står trykt" },
      {
        ul: [
          "Navnet som i den maskinlæsbare zone, ikke som du plejer at skrive det",
          "Pasnummeret tegn for tegn – 0 og O, 1 og I",
          "Det statsborgerskab, der står i passet, ikke bopælslandet",
          "Et foto, der opfylder kravene",
        ],
      },
      { h2: "Kun én officiel kanal" },
      {
        p: `Der ansøges udelukkende på ${F.officialHost}. Gebyret er ${F.fee}. Hjemmesider, der tager mere, er tredjeparter, der lægger deres eget gebyr oven i – og at oplyse dit pasnummer andre steder er en risiko, du ikke behøver at løbe.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Kontrollér før hver ansøgning, om dit statsborgerskab i øjeblikket er fritaget: for danske pas gælder fritagelsen til og med den ${EXEMPT_UNTIL}. En ansøgning under fritagelsen er frivillig: gebyret skal betales og refunderes ikke, og fordelen ifølge den officielle meddelelse er, at du ikke skal udfylde et indrejsekort.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-fritaget-hvad-nu",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    title: `Fritaget for K-ETA til og med den ${EXEMPT_UNTIL}: hvad det betyder`,
    description:
      "Mange statsborgerskaber, herunder det danske, har i dag ikke brug for K-ETA. En ansøgning er frivillig og koster gebyret. Dette gælder stadig.",
    related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "keta-fritagelse-2027"],
    blocks: [
      {
        p: `Et stort antal lande er midlertidigt fritaget for kravet om K-ETA til og med den ${EXEMPT_UNTIL}, og Danmark er et af dem. Hvis dit statsborgerskab er fritaget, behøver du ikke at ansøge. Du kan dog gøre det: ifølge den officielle meddelelse kan fritagne rejsende, der ønsker at få fordelene ved en K-ETA – for eksempel at slippe for at udfylde indrejsekortet – ansøge; i så fald betaler de gebyret.`,
      },
      { h2: "Kontrollér først, betal bagefter" },
      {
        p: "Den officielle meddelelse om forlængelsen af 23. november 2026 opregner ikke de fritagne lande og regioner: forlængelsen gælder dem, der i øjeblikket er fritaget, og fritagne rejsende får en pop op-meddelelse, når de scanner passets dataside i ansøgningen. Listen er offentliggjort af Republikken Koreas ambassade og omfatter Danmark. Medierne har angivet forskellige antal fritagne lande. Tallet 67, som optræder i visse artikler, er ifølge de officielle ofte stillede spørgsmål antallet af visumfrie lande og regioner, som K-ETA gælder for – ikke antallet af fritagne lande. Stol ikke på et tal i en artikel, men kontrollér dit pas i den officielle ansøgning.",
      },
      { h2: "Hvis du er fritaget og alligevel ansøger" },
      {
        ul: [
          `Du betaler ${F.fee} for noget, der ikke er nødvendigt`,
          "Der sker ingen refusion",
          "Fordelen ifølge den officielle meddelelse: du skal ikke udfylde et indrejsekort",
          "En allerede udstedt K-ETA er gyldig indtil sin udløbsdato",
        ],
      },
      { h2: "Dette gælder stadig under fritagelsen" },
      {
        ul: [
          `Den opholdsperiode, som dit lands aftale om visumfrihed giver (for danske pas ${STAY_DENMARK})`,
          "Erklæringen til karantænekontrollen og de tilhørende sanktioner",
          "De toldfri grænser",
          "Grænsemyndighedens kontrol ved ankomsten",
        ],
      },
      {
        p: "Fritagelsen sparer dig altså for ét trin før afrejsen. Den ændrer intet ved det, der sker efter landingen.",
      },
      { h2: "Når fritagelsen ophører" },
      {
        p: `Fritagelsen gælder i øjeblikket til og med den ${EXEMPT_UNTIL}. Hvis den ikke forlænges igen, skal rejsende fra disse lande igen have en K-ETA fra den 1. januar 2028. Kontrollér den officielle portal kort før rejsedatoen i stedet for at gå ud fra, hvordan det var ved din seneste rejse.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_FAQ },
      {
        note: "De fleste penge tabes ved K-ETA ikke på gebyret, men ved at betale en formidlende hjemmeside for en ansøgning, der slet ikke var nødvendig.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "naar-fritagelsen-slutter",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    title: `Hvad sker der, når fritagelsen ophører den ${EXEMPT_UNTIL}?`,
    description: `Mange statsborgerskaber, også det danske, er fritaget for K-ETA til og med den ${EXEMPT_UNTIL}. Hvad det betyder for rejser omkring den dato.`,
    related: ["keta-nyheder", "keta-fritaget-hvad-nu", "keta-fritagelse-2027"],
    blocks: [
      {
        p: `Den nuværende fritagelse er midlertidig: med meddelelsen af 23. november 2026 blev den forlænget med endnu et år, og den annoncerede slutdato er den ${EXEMPT_UNTIL}. Danmark er blandt de fritagne lande. Hvis din rejse ligger tæt på den dato, bør du planlægge ud fra, at kravet genindføres fra den 1. januar 2028, ikke ud fra, at fritagelsen forlænges igen.`,
      },
      { h2: "Hvilken dato der tæller" },
      {
        p: "Det er den dag, du ankommer til Korea, der tæller – ikke bestillingsdagen eller den dag, du rejser fra Danmark. Et fly, der lander efter fritagelsens ophør, kræver tilladelse, også selv om det lettede før.",
      },
      { h2: "Hvis rejsen strækker sig over slutdatoen" },
      {
        ul: [
          `Hvis ankomsten ligger tæt på slutdatoen, bør du ansøge alligevel. K-ETA er gyldig i ${F.validYears} år, så en unødvendig ansøgning er ikke spildt. Ved ankomst i god tid før slutdatoen er den ikke nødvendig med dansk pas.`,
          "Regn ikke med, at flyselskabet orienterer dig. Kontrollen sker på afrejsedagen – for sent til at rette noget.",
          "Kontrollér den officielle portal kort før rejsen: forlængelser og ændringer meddeles først dér.",
        ],
      },
      {
        note: "Fritagelsen er blevet ændret flere gange. Meddelelsen om forlængelsen opregner ikke landene; den liste, som Republikken Koreas ambassade har offentliggjort, omfatter Danmark, men den afgørende kontrol er pop op-meddelelsen, der vises, når passets dataside scannes i den officielle ansøgning. Betragt enhver liste, du læser andre steder – også oversigter som denne – som en henvisning til den officielle side, ikke som en erstatning for den.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "almindelige-fejl",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Almindelige fejl i K-ETA-ansøgningen – og hvad de officielle ofte stillede spørgsmål siger",
    description:
      "Ingen rettelser efter indsendelse, nyt pas betyder ny K-ETA, ændrede rejseoplysninger skal opdateres: de fejl, som de officielle K-ETA-sider advarer imod.",
    related: ["ansoeg-om-keta", "keta-gyldighed", "keta-afslag", "keta-dokumenter"],
    blocks: [
      {
        p: "Den officielle K-ETA-hjemmeside offentliggør ingen liste over de mest almindelige fejl, og K-ETA Center oplyser ikke ansøgerne om den præcise begrundelse for et afslag, da kriterierne er fortrolige. Til gengæld offentliggøres udførlige ofte stillede spørgsmål og en række meddelelser. For hvert af punkterne nedenfor advarer disse officielle sider udtrykkeligt.",
      },
      {
        note: `Med dansk pas er der ikke brug for K-ETA til og med den ${EXEMPT_UNTIL}. Denne side henvender sig til dem, der ansøger frivilligt (for eksempel for at slippe for indrejsekortet), eller som planlægger en rejse fra den 1. januar 2028, hvis fritagelsen ikke forlænges.`,
      },
      { h2: "1. At regne med at kunne rette oplysninger efter indsendelse" },
      {
        p: "Før indsendelsen kan alle oplysninger rettes. Bagefter kan de ikke. Ifølge de officielle ofte stillede spørgsmål kan pasoplysningerne (personoplysningerne) ikke ændres efter indsendelsen, uanset resultatet; der skal indgives en ny ansøgning med korrekte oplysninger. Det gebyr, der allerede er betalt, refunderes ikke, uanset resultatet.",
      },
      { h2: "2. At tro, at en tilladelse med forkerte oplysninger er gyldig" },
      {
        p: "Hvis oplysningerne i en udstedt K-ETA ikke stemmer med passet – pasnummer, statsborgerskab, fødselsdato osv. – kan det ske, at du ikke må gå om bord på flyet eller skibet til Korea, eller at du nægtes indrejse. Den officielle anbefaling: kontrollér, at alt er korrekt, før du betaler.",
      },
      { h2: "3. At skrive navnet, som du plejer" },
      {
        ul: [
          "Navne skal angives med latinske (engelske) bogstaver; specialtegn som bindestreg (-) kan ikke indtastes",
          "Ifølge de ofte stillede spørgsmål bruges den første linje i den maskinlæsbare zone (MRZ) nederst på passets dataside",
          "Hvis passet ikke skelner mellem efternavn og fornavn, kan det fulde navn angives præcis, som det står i MRZ",
          "Hvis passet kun angiver fødselsåret (for eksempel 1999-XX-XX), angives 1999-00-00",
        ],
      },
      { h2: "4. At rejse med et andet pas" },
      {
        p: "Passet på boardingkortet, det pas, du rejser ind i Korea med, og det pas, der er angivet i K-ETA-tilladelsen, skal være det samme. Hvis du får et nyt pas – på grund af navneskift, bortkomst eller fornyelse – skal der indgives en ny ansøgning, også selv om der var en tilladelse til det gamle pas. En ny ansøgning er også nødvendig, hvis statsborgerskab, navn, køn, fødselsdato, pasnummer, passets udløbsdato, oplysninger om smitsomme sygdomme eller strafferegister ændres. Et skift af erhverv kræver ikke en ny ansøgning.",
      },
      { h2: "5. Ikke at opdatere rejseoplysningerne" },
      {
        p: "Hvis formålet med indrejsen, opholdsadressen, kontaktoplysningerne, den planlagte ankomst- eller afrejsedato eller medrejsende ændres, efter at tilladelsen er udstedt, skal de ifølge de officielle anvisninger opdateres på siden [Update Travel Information] på K-ETA-hjemmesiden. Ellers risikerer du at blive nægtet indrejse eller andre ulemper.",
      },
      { h2: "6. At ansøge for sent" },
      {
        ul: [
          "En ansøgning, der først indgives efter ombordstigning, eller når du allerede er i Korea, kan føre til afslag på K-ETA eller til indrejsebegrænsninger",
          "En K-ETA-meddelelse anbefaler at ansøge 1 til 2 måneder før den planlagte indrejsedato",
          `Behandlingen tager normalt op til ${DECISION} og kan tage længere tid, hvis der kommer mange ansøgninger ind`,
          "Ansøgningerne behandles i den rækkefølge, de modtages – der findes ingen hasteprocedure",
          "Et ansøgningsskema, der er gemt som kladde, slettes automatisk, hvis det ikke åbnes igen inden for 7 dage",
        ],
      },
      { h2: "7. At ansøge igen flere gange efter et afslag" },
      {
        p: "Den, der indgiver 3 eller flere ansøgninger inden for 6 måneder, kan først indgive en ny ansøgning 6 måneder efter den dag, hvor resultatet af den første blev meddelt. Dette gælder ikke en ny ansøgning, der indgives, fordi personoplysninger – pasnummer, navn, fødselsdato, køn, statsborgerskab, foto osv. – var angivet forkert. Hvis du skal rejse i karensperioden, henviser den officielle meddelelse til en visumansøgning hos en koreansk ambassade eller et koreansk konsulat.",
      },
      { h2: "8. Et foto, der ikke opfylder kravene" },
      {
        ul: [
          "I farver, i JPG-format, højst 20 MB",
          "Ingen accessories som hat, tørklæde eller solbriller",
          "Hele ansigtet, set lige forfra, ca. 75 % af billedet, øjnene åbne og rettet direkte mod kameraet",
          "Religiøs beklædning er tilladt, men ansigtet skal være tydeligt synligt fra pande til hage",
        ],
      },
      { h2: "9. En e-mailadresse, hvor svaret måske ikke når frem" },
      {
        p: "En K-ETA-meddelelse oplyser om forsinkelser i modtagelsen af e-mails for Gmail-brugere og beder om, at en anden adresse benyttes. Det tilføjes, at amerikanske tjenester som outlook.com og hotmail.com kan have de samme forsinkelser.",
      },
      { h2: "10. En betaling, der ikke går igennem" },
      {
        p: "Hvis der vises en 3DS-fejl (godkendelse af kortholderen), skal du ifølge de ofte stillede spørgsmål kontakte kortudstederen. På gebyrsiden anføres det, at betalingen kan mislykkes, hvis kortet er spærret for betalinger i udlandet.",
      },
      { h2: "11. At tro, at bopælslandet afgør, om du er omfattet" },
      {
        p: "Det er statsborgerskabet på passets dataside, der tæller. Bopælsland, afrejsested, et visum til et tredjeland og vaccinationsstatus er uden betydning.",
      },
      { h2: "To ting, der ikke er formelle fejl" },
      {
        ul: [
          "Urigtige oplysninger: en ansøgning med urigtige oplysninger kan afslås eller tilbagekaldes når som helst, også efter udstedelsen, og du risikerer sanktioner eller indrejsebegrænsninger",
          "At bruge K-ETA til arbejde eller studier: ansættelse, studier og anden lønnet virksomhed kræver et visum udstedt af en koreansk ambassade eller et koreansk konsulat",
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
      { q: "Kan jeg rette min K-ETA, efter at ansøgningen er indsendt?", a: "Nej. Oplysningerne kan kun rettes før indsendelsen. Hvis pasoplysningerne er forkerte, skal der ifølge de officielle ofte stillede spørgsmål indgives en ny ansøgning med korrekte oplysninger." },
      { q: "Skal jeg have en ny K-ETA, hvis jeg skifter job?", a: "Nej. Ifølge de officielle ofte stillede spørgsmål kræver et skift af erhverv ikke en ny ansøgning. Det gør et nyt pas, et nyt navn eller et andet statsborgerskab derimod." },
      { q: "Hvorfor fik jeg afslag på min K-ETA?", a: "K-ETA Center oplyser ikke den præcise begrundelse, da kriterierne er fortrolige. Hvis du ønsker at rejse ind i Korea, henviser de ofte stillede spørgsmål til en visumansøgning hos en koreansk ambassade eller et koreansk konsulat." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "officiel-keta-app",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Den officielle K-ETA-app: hvor du henter den, og hvad du kan gøre i den",
    description:
      "Der ansøges kun på k-eta.go.kr eller i den officielle K-ETA-app fra Koreas justitsministerium. Hvad appen gør det muligt at gøre – og hvad den ikke ændrer.",
    related: ["officiel-keta-hjemmeside", "ansoeg-om-keta", "keta-status", "almindelige-fejl"],
    blocks: [
      {
        p: "Ifølge den officielle K-ETA-hjemmeside kan der kun ansøges på www.k-eta.go.kr eller i mobilappen K-ETA. Appen er en anden adgang til det samme system, ikke en separat tjeneste.",
      },
      {
        note: `Med dansk pas er der ikke brug for K-ETA til og med den ${EXEMPT_UNTIL}. Hvis du alligevel påbegynder en ansøgning, viser en pop op-meddelelse ifølge den officielle meddelelse, at du er fritaget, når du scanner passets dataside. En frivillig ansøgning er fortsat mulig; så betaler du gebyret.`,
      },
      { h2: "Hvor du henter appen" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Søg efter »K-ETA«",
          "På Google Play er udvikleren angivet som 법무부 (justitsministeriet), i App Store er udbyderen Ministry of Justice",
          "Beskrivelsen i butikken præsenterer den som Republikken Koreas regerings officielle app og angiver www.k-eta.go.kr som officiel hjemmeside",
          `Det er gratis at hente appen. K-ETA-gebyret på ${F.fee} pr. person betales i ansøgningen`,
        ],
      },
      {
        note: "Kontrollér udbyderens navn før installationen. Den officielle app udgives af Koreas justitsministerium.",
      },
      { h2: "Hvad appen gør lettere" },
      {
        p: "På hjemmesiden skal ansigtsfotoet og billedet af passets dataside uploades hver for sig i JPG-format under 20 MB. Ifølge de officielle ofte stillede spørgsmål tilpasses filens mål og størrelse automatisk i appen.",
      },
      { h2: "Hvad du ellers kan gøre i appen" },
      {
        ul: [
          "Se afgørelsen under [K-ETA Application Results]",
          "Ændre rejseoplysningerne under [Update Travel Information] på fanen [Application Results]",
          "Kontrollere sagens status – ifølge de ofte stillede spørgsmål på hjemmesiden eller i appen",
        ],
      },
      { h2: "Hvis noget ikke virker" },
      {
        ul: [
          "Betalingsfejl i computerens browser: en officiel meddelelse anbefaler at prøve igen med K-ETA-appen eller den mobile hjemmeside på en mobil enhed",
          "Fejl i appen: ifølge en officiel meddelelse skal K-ETA-appen afinstalleres og installeres igen",
          "En 3DS-fejl (godkendelse af kortholderen): ifølge de ofte stillede spørgsmål skal du kontakte kortudstederen",
        ],
      },
      { h2: "Hvad appen ikke ændrer" },
      {
        ul: [
          `Ansøgningsgebyret er ${F.fee} pr. person (${USD_APPROX}); et gebyr for onlinebetalingen kan komme oveni, normalt omkring 3 %. De officielle sider angiver ikke en anden pris for appen`,
          `Behandlingen tager normalt op til ${DECISION}, og der findes ingen hasteprocedure for nogen ansøgning`,
          `En udstedt K-ETA er gyldig i ${F.validYears} år – uanset hvilken kanal der blev ansøgt gennem`,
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
      { q: "Er K-ETA-appen gratis?", a: `Det er gratis at hente appen. Ansøgningsgebyret for K-ETA på ${F.fee} pr. person betales, når ansøgningen indgives.` },
      { q: "Går det hurtigere med appen end på hjemmesiden?", a: "Det fremgår ikke af de officielle sider. Ansøgningerne behandles i den rækkefølge, de modtages, og der findes ingen hasteprocedure." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "officiel-keta-hjemmeside",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Den officielle K-ETA-hjemmeside – og hvordan du genkender den",
    description: `Ansøg kun på www.k-eta.go.kr eller i den officielle K-ETA-app. Korea har ikke udpeget nogen formidler. Gebyret: ${F.fee} pr. person.`,
    related: ["officiel-keta-app", "keta-pris", "ansoeg-om-keta", "ankomstkort-og-e-gates"],
    blocks: [
      {
        p: "Der findes to officielle ansøgningskanaler: hjemmesiden www.k-eta.go.kr og mobilappen K-ETA. Den officielle hjemmeside advarer mod formidlere, der ligner den til forveksling, og mod phishing-hjemmesider, der opkræver høje gebyrer under påskud af en K-ETA-ansøgning eller en hasteprocedure.",
      },
      { h2: "Der findes ingen autoriserede formidlere" },
      {
        p: "Ifølge en K-ETA-meddelelse har Republikken Koreas regering ikke overdraget K-ETA-ansøgningstjenesten til nogen formidler, og der er konstateret uofficielle hjemmesider, der opkræver et højere gebyr. Korea Immigration Service gentog advarslen i august 2025: der er ikke udpeget nogen formidler, og ansøgninger skal indgives via den officielle hjemmeside eller K-ETA-appen.",
      },
      { h2: "Hvad den officielle hjemmeside opkræver" },
      {
        ul: [
          `${F.fee} pr. person (${USD_APPROX})`,
          "Et gebyr for onlinebetalingen kan komme oveni – normalt omkring 3 %",
          "Når gebyret først er betalt, refunderes det ikke, uanset resultatet",
          "Accepterede kort: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay og Alipay+",
          "For ansøgninger indgivet efter kl. 9.00 (koreansk tid) den 3. juli 2023 sendes en kvittering automatisk til ansøgerens e-mailadresse",
        ],
      },
      { h2: "Hvor lang tid det tager" },
      {
        p: `Ifølge den officielle hjemmeside tager behandlingen normalt op til ${DECISION} og kan tage længere tid, hvis der kommer et uventet stort antal ansøgninger ind. Ansøgningerne behandles i den rækkefølge, de modtages; der findes ingen hasteprocedure.`,
      },
      { h2: "Hvem der driver hjemmesiden, og hvordan du kontakter den" },
      {
        ul: [
          "Hjemmesiden drives af Korea Electronic Travel Authorization (K-ETA) Center under Republikken Koreas justitsministerium",
          "K-ETA Center tilbyder som udgangspunkt ikke betjening pr. telefon eller ved personligt fremmøde. Spørgsmål sendes via [Ask Us] på koreansk, engelsk, thai eller russisk",
          "Ansøgningsskemaet og de vigtigste meddelelser findes på 10 sprog, men felterne i ansøgningen accepterer kun engelsk",
          "På hjemmesiden kan ikke-registrerede brugere medtage op til 9 andre personer i en ansøgning, registrerede op til 1 000",
        ],
      },
      { h2: "e-Arrival card har sin egen officielle hjemmeside" },
      {
        p: "Korea Immigration Service advarer mod falske hjemmesider for e-Arrival card. Den eneste officielle hjemmeside er www.e-arrivalcard.go.kr; enhver hjemmeside, der beder om betalingsoplysninger til dette formål, er ikke en officiel tjeneste. For dig, der rejser med dansk pas, er det i øjeblikket den vigtigste adresse: så længe du er fritaget for K-ETA og ikke har ansøgt om den, udfylder du et indrejsekort – online på denne hjemmeside eller på papir.",
      },
      {
        note: `Denne vejledning er uafhængig og er ikke en officiel hjemmeside. Vi modtager ikke ansøgninger eller betalinger. Ansøg kun på ${F.officialHost} eller i K-ETA-appen.`,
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
      { q: "Findes der en officielt autoriseret K-ETA-formidler?", a: "Nej. Den koreanske regering oplyser, at den ikke har udpeget nogen formidler til K-ETA-ansøgninger." },
      { q: "Kan jeg ringe til K-ETA Center?", a: "K-ETA Center tilbyder som udgangspunkt ikke betjening pr. telefon eller ved personligt fremmøde. Brug [Ask Us] på den officielle hjemmeside." },
    ],
  },

  /* ── news ── */
  {
    slug: "keta-nyheder",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPT,
    title: `Nyheder om K-ETA: fritagelsen forlænget til og med den ${EXEMPT_UNTIL} og tidligere ændringer`,
    description: `Den 23. november 2026 blev den midlertidige fritagelse for K-ETA forlænget til og med den ${EXEMPT_UNTIL}. De officielle ændringer siden 2021.`,
    related: ["keta-fritagelse-2027", "keta-spoergsmaal", "ankomstkort-og-e-gates"],
    blocks: [
      {
        p: "Denne side oplister de ændringer af K-ETA, der er offentliggjort på den koreanske regerings officielle hjemmesider, hver med den dato, der er angivet på den officielle side. Vi opdaterer den, når vi kontrollerer disse sider; datoen for den seneste kontrol står øverst.",
      },
      { h2: `23. november 2026 – fritagelsen forlænget til og med den ${EXEMPT_UNTIL}` },
      {
        ul: [
          `Den midlertidige fritagelse er forlænget med endnu et år. Den forlængede periode løber fra den 1. januar 2027 til og med den ${EXEMPT_UNTIL} (koreansk tid)`,
          "Forlængelsen gælder de lande og regioner, der i øjeblikket er fritaget. Meddelelsen opregner dem ikke; fritagne rejsende får en pop op-meddelelse, når de scanner passets dataside i ansøgningen",
          "Fritagne rejsende, der ønsker at få fordelene ved en K-ETA, for eksempel at slippe for at udfylde indrejsekortet, kan stadig ansøge; i så fald betaler de gebyret",
          "Den, der allerede har en K-ETA, kan bruge den indtil udløbsdatoen. Det betalte gebyr refunderes ikke",
        ],
      },
      {
        note: `For dig, der rejser med dansk pas, betyder det: til og med den ${EXEMPT_UNTIL} er der ikke brug for K-ETA. Danmark står på listen over fritagne lande, som Republikken Koreas ambassade har offentliggjort.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23. december 2025 – fritagelsen forlænget for hele 2026" },
      {
        ul: [
          "Justitsministeriet havde forlænget den midlertidige fritagelse med ét år for at støtte turismen, fra den 1. januar 2026 til udgangen af samme år (koreansk tid)",
          "Heller ikke den meddelelse opregnede de fritagne lande, men henviste til pop op-meddelelsen i ansøgningen",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Efter den ${EXEMPT_UNTIL}` },
      {
        p: "Hvis fritagelsen ikke forlænges igen, forventes K-ETA også at blive obligatorisk for danske pas fra den 1. januar 2028. Der var ikke annonceret nogen yderligere forlængelse ved vores seneste kontrol. Hvis du rejser fra og med den 1. januar 2028, bør du kontrollere K-ETA-meddelelserne kort før afrejsen.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Tidligere ændringer" },
      {
        ul: [
          "1. september 2021 – K-ETA indføres",
          "1. september 2022 – rejsende fra de 112 lande, der dengang var omfattet af K-ETA, skal have den, før de går om bord på et fly eller skib til Jeju fra udlandet",
          "9. januar 2023 – indehavere af diplomat- og tjenestepas fritages for K-ETA",
          `3. juli 2023 – visumfrie rejsende på ${F.ketaChildMaxAge} år eller derunder og ${F.ketaSeniorMinAge} år eller derover fritages, og gyldigheden forlænges fra 2 til ${F.validYears} år. For ansøgninger indgivet fra kl. 9.00 (koreansk tid) den dag sendes kvitteringen automatisk pr. e-mail`,
          "18. marts 2024 – indrejseformålet »Tour (Incentive Travel)« tilføjes, for rejser og møder med 10 eller flere personer, der betales af en virksomhed",
          "31. august 2025 – Korea Immigration Service åbner i Incheon Lufthavn en særlig indrejseskranke for udenlandske forretningsrejsende, i drift frem til december",
          "2026 (meddelelse af 11. marts 2026) – K-ETA Center oplyser om forsinkelser i modtagelsen af e-mails for Gmail-brugere og beder om, at en anden adresse benyttes",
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
        note: "Startdatoen for den midlertidige fritagelse og datoerne for forlængelser før 2025 er ikke angivet. De ældre meddelelser findes ikke længere på k-eta.go.kr, og vi har ikke kunnet bekræfte disse datoer på nogen officiel side.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "visum-c3-kortvarigt-ophold",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Koreas visum til kortvarigt ophold (C-3): hvornår du skal have visum i stedet for K-ETA",
    description:
      "Afslag på K-ETA, karensperiode for ansøgninger, arbejde eller studier: i disse tilfælde går vejen via et visum. Kategorierne i visummet til kortvarigt ophold C-3 i korte træk.",
    related: ["keta-afslag", "opholdets-laengde-korea", "almindelige-fejl"],
    blocks: [
      {
        p: "K-ETA findes kun for rejsende, der må rejse ind i Korea uden visum. I flere situationer henviser de officielle K-ETA-sider i stedet til et visum, som søges via en koreansk ambassade eller et koreansk konsulat.",
      },
      { h2: "Hvornår der i stedet er brug for et visum" },
      {
        ul: [
          "K-ETA er afslået – ifølge de ofte stillede spørgsmål søger du så visum hos den nærmeste koreanske ambassade eller det nærmeste konsulat",
          "Du er omfattet af karensperioden for ansøgninger (3 eller flere ansøgninger inden for 6 måneder) og skal rejse i den periode",
          "Du planlægger ansættelse, studier eller anden lønnet virksomhed",
          "Dit statsborgerskab er ikke fritaget for visumkravet – adgangen til K-ETA afhænger af statsborgerskabet på passets dataside. For danske pas er det ikke tilfældet",
        ],
      },
      { h2: "Hvis du allerede har et visum" },
      {
        p: "Den, der har et gyldigt koreansk visum, har ikke brug for K-ETA. Ifølge de officielle anvisninger afgøres status og opholdets længde med et gyldigt visum af dette visum, uanset om du også har en K-ETA.",
      },
      { h2: "Kategorierne i visummet til kortvarigt ophold C-3" },
      {
        p: "I Korea Visa Portal dækker »Short Term Visit« ophold på 90 dage eller kortere og er opdelt i følgende kategorier:",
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
        p: "Visa Navigator beskriver Short-Term General (C-3-1) som kategorien for besøg hos slægtninge, venskabelige sportsbegivenheder, deltagelse i eller besøg på arrangementer og møder, kultur og kunst, almen uddannelse, kurser, religiøse ceremonier, indsamling af videnskabeligt materiale og lignende formål. Lønnet virksomhed og ansættelse er ikke tilladt.",
      },
      {
        p: "Indehavere af et APEC Business Travel Card får ved indrejsen status som Short-Term Business (C-3-4) og kan opholde sig i op til 90 dage.",
      },
      { h2: "Sådan ansøger du" },
      {
        p: "Visa Navigator angiver tre veje: ansøgning hos en koreansk repræsentation i udlandet, ansøgning om elektronisk visum og ansøgning om bekræftelse af visumudstedelse (Confirmation of Visa Issuance). Hvilken vej der er tilgængelig, hvilke dokumenter der kræves, hvad det koster, og hvor lang tid det tager, afhænger af statsborgerskabet og af den ansvarlige ambassade eller det ansvarlige konsulat. Undersøg det hos dem eller i Visa Navigator, før du ansøger.",
      },
      {
        note: "Immigration Contact Center kan kontaktes på nummer +82-1345. Dansk er ikke blandt tjenestens sprog; vi anbefaler, at du bruger engelsk.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Skal jeg have K-ETA, hvis jeg har et koreansk visum?", a: "Nej. Ifølge de officielle ofte stillede spørgsmål har indehavere af et gyldigt koreansk visum ikke brug for K-ETA." },
      { q: "Hvilke dokumenter kræves der til et C-3-visum?", a: "Det afhænger af statsborgerskabet og af den ansvarlige koreanske ambassade eller det ansvarlige konsulat. Undersøg det hos dem eller i Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-afslag",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "Afslag på K-ETA – hvad gør jeg nu?",
    description:
      "Et afslag betyder ikke automatisk, at du ikke kan rejse, men vejen via nettet er lukket. Hvilket næste skridt der faktisk gælder.",
    related: ["visum-c3-kortvarigt-ophold", "almindelige-fejl"],
    blocks: [
      {
        p: `De fleste ansøgninger afgøres inden for ${DECISION}. Hvis afgørelsen er et afslag, kan du i praksis ikke rejse ind uden visum og skal i stedet søge om visum.`,
      },
      {
        note: `Med dansk pas er du fritaget for K-ETA til og med den ${EXEMPT_UNTIL}. Denne side vedrører dig, hvis du har ansøgt frivilligt eller ansøger med henblik på en rejse fra 2028.`,
      },
      { h2: "Det hjælper sjældent at ansøge igen" },
      {
        p: "Den, der indsender de samme oplysninger igen, får normalt det samme resultat. Hvis noget var angivet forkert – et pasnummer, en fødselsdato, et navn stavet anderledes end i passet – er det værd at rette det. Ellers går vejen via en visumansøgning hos en koreansk repræsentation i udlandet.",
      },
      { h2: "Rejs ikke af sted for at prøve" },
      {
        p: "Flyselskaberne kontrollerer status før ombordstigningen. Den, der møder op i lufthavnen med et afslag i systemet, bliver afvist allerede ved check-in, ikke først ved grænsen.",
      },
      {
        note: "Et afslag er en afgørelse om netop den ansøgning, ikke et permanent forbud. En visumansøgning behandles særskilt, på grundlag af egne dokumenter.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "transit-gennem-korea",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Transit gennem Korea: skal man have K-ETA?",
    description:
      "Om K-ETA er nødvendig ved en mellemlanding, afhænger af, om du passerer indrejsekontrollen eller ej. At blive i transitområdet og at rejse ind i landet er to forskellige ting.",
    related: ["ankomst-til-korea", "vaesker-og-powerbanks", "lufthavne-korea"],
    blocks: [
      {
        p: "En mellemlanding i Incheon er en af de mest almindelige grunde til dette spørgsmål, og svaret afhænger af én ting: forlader du det internationale transitområde?",
      },
      { h2: "Hvis du bliver i transitområdet" },
      {
        p: "Den, der bliver i det internationale transitområde og tager et tilslutningsfly, rejser ikke ind i Korea. Derfor er der ikke brug for en indrejsetilladelse, da der ikke finder nogen indrejse sted.",
      },
      { h2: "Hvis du forlader lufthavnen" },
      {
        p: "Den, der passerer indrejsekontrollen – for at hente indchecket bagage, overnatte uden for lufthavnen eller besøge byen mellem to fly – rejser ind i landet. Så er det K-ETA eller en gældende fritagelse, der tæller, præcis som ved en ferierejse.",
      },
      { h2: "Ved lange mellemlandinger bliver det mere kompliceret" },
      {
        ul: [
          "Bagage, der ikke er indchecket til den endelige destination, tvinger dig til at rejse ind i landet",
          "En mellemlanding med overnatning på et hotel uden for lufthavnen er en indrejse",
          "Et terminalskift, der kræver, at du passerer indrejsekontrollen igen, er en indrejse",
        ],
      },
      {
        note: `Afklar dette før bestillingen, ikke ved transitskranken. Med dansk pas er der ikke brug for K-ETA ved indrejse til og med den ${EXEMPT_UNTIL}. For senere rejser: hvis det er muligt, at du forlader lufthavnen, bør du ansøge i god tid og have tilladelsen klar – den er gyldig i ${F.validYears} år, så den er ikke spildt.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "graensekontrol-ved-ankomst",
    enSlug: "border-questions",
    added: ADDED,
    title: "Hvad der sker ved ankomsten til Korea",
    description:
      "Indrejsekontrol, karantæne og told er tre separate kontroller. Den, der ved, hvad hver af dem spørger om, kommer igennem på ti minutter i stedet for en time.",
    related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "medicin-paa-rejsen"],
    blocks: [
      {
        p: "Ankommende passagerer passerer tre kontroller, som tre forskellige myndigheder er ansvarlige for. De spørger om forskellige ting, og blanketterne er separate.",
      },
      { h2: "1. Indrejsekontrol" },
      {
        ul: [
          "Hvor længe og hvor du skal opholde dig",
          "Om du har en billet til videre- eller hjemrejse",
          "Formålet med besøget",
          "Fingeraftryk og et ansigtsfoto for de fleste ankommende rejsende",
        ],
      },
      {
        p: "Her fastlægges, hvor længe du må blive. En gyldig K-ETA – eller en gældende fritagelse, som i øjeblikket for danske pas – bringer dig frem til denne skranke; den afgør ikke udfaldet.",
      },
      { h2: "2. Karantæne" },
      {
        p: `Korea kontrollerer ankommende rejsende for produkter af animalsk og vegetabilsk oprindelse. Det er ikke en formalitet: den, der ikke angiver dem, risikerer efter ${QUARANTINE_LAW} en sanktion på op til ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Told" },
      {
        p: `Alle rejsende afgiver en erklæring om deres personlige ejendele. Varer over den toldfri grænse på ${F.customsGoodsAllowance} skal angives.`,
      },
      { h2: "Hvad du bør have klar før landingen" },
      {
        ul: [
          "Den fulde adresse på dit opholdssted i Korea",
          "Oplysningerne om flyet til den videre rejse",
          "Et ærligt svar på spørgsmålet om fødevarer og planter i bagagen",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Hvis du er i tvivl om, hvorvidt noget skal angives, så angiv det. Den, der angiver noget, der viser sig at være tilladt, risikerer ingen sanktion.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "karantaene-foedevarer",
    enSlug: "quarantine",
    added: ADDED,
    title: "Karantæne i Korea: kød, planter og sanktionen for manglende angivelse",
    description: `Den, der ikke angiver produkter af animalsk eller vegetabilsk oprindelse ved ankomsten til Korea, risikerer en sanktion på op til ${QUARANTINE_MAX_FINE}.`,
    related: ["ankomst-til-korea", "medicin-paa-rejsen", "toldfri-graenser-korea"],
    blocks: [
      {
        p: "Korea har skærpet grænsekarantænen betydeligt på grund af afrikansk svinepest og andre dyresygdomme. Kødprodukter i bagagen er en af de måder, disse sygdomme spredes på, og reglerne håndhæves ved ankomsten.",
      },
      { h2: "Sanktionen" },
      {
        p: `Den, der ikke afgiver erklæringen til karantænekontrollen, kan efter ${QUARANTINE_LAW} få en sanktion på op til ${QUARANTINE_MAX_FINE}. Sanktionen gælder den manglende angivelse, ikke kun varer, der viser sig at være forbudte.`,
      },
      { h2: "Hvad der skal angives" },
      {
        ul: [
          "Kød og kødprodukter af enhver art – også saltede, tørrede eller konserverede",
          "Mejeriprodukter og æg",
          "Frisk frugt, grøntsager, frø og nødder",
          "Planter, jord og genstande, der har jord på sig",
          "Levende dyr og alt, der har været brugt sammen med dyr",
        ],
      },
      { h2: "Hvad rejsende tror er harmløst – men ikke er det" },
      {
        ul: [
          "Pålæg eller tørret kød købt i afrejselufthavnen",
          "Hjemmelavet mad, som familien har pakket ned",
          "Tørret kød i pakker med instantnudler",
          "Frugt, der er taget med fra flyet",
        ],
      },
      { h2: "Reglen, der holder dig på den sikre side" },
      {
        p: "Det koster ingenting at angive. Hvis varen er tilladt, beholder du den; hvis den ikke er, bliver den taget i forvaring, og så er sagen afsluttet. Sanktionen gælder den manglende angivelse – at tie er altså aldrig det bedste valg.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "toldfri-graenser-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Toldfri grænser ved indrejse i Korea",
    description: `Den generelle toldfri grænse er ${F.customsGoodsAllowance}, med separate grænser for alkohol, tobak og parfume. Under ${F.customsAgeMin} år gælder der ingen toldfri mængder for alkohol og tobak.`,
    related: ["ankomst-til-korea", "penge-og-drikkepenge", "momsrefusion-korea", "rygning-vape-alkohol"],
    blocks: [
      {
        p: "Told og karantæne er to forskellige ting. Karantænekontrollen spørger, om en vare udgør en sundhedsrisiko; tolden spørger, om der skal betales told. Begge angives ved ankomsten, og den, der har passeret den ene kontrol, er ikke færdig med den anden.",
      },
      { h2: "De toldfri grænser" },
      {
        ul: [
          `Varer generelt: i alt ${F.customsGoodsAllowance} i værdi for afgiftspligtige varer`,
          `Alkohol: op til ${F.customsAlcoholLitres} liter i alt og ${F.customsAlcoholValue}, beregnet separat fra den generelle grænse`,
          `Tobak: ${F.customsCigarettes} cigaretter`,
          `Parfume: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Aldersgrænse" },
      {
        p: `Rejsende under ${F.customsAgeMin} år – beregnet ud fra fødselsåret, ikke fødselsdagen – er ikke omfattet af de toldfri grænser for alkohol og tobak. Det er her, familier tager fejl, når de regner med også at kunne bruge en teenagers toldfri mængde.`,
      },
      { h2: "Hvis du overskrider grænsen" },
      {
        p: "Angiv det. Told og afgifter beregnes af det overskydende. At undlade at angive varer over den toldfri grænse er et særskilt problem, uafhængigt af tolden – og dyrere.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Også taxfree-køb foretaget under rejsen til Korea tæller med i den toldfri grænse. At købet sker i lufthavnens sikkerhedsområde fritager dem ikke.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "udrejse-og-genindrejse",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Forlade Korea og rejse ind igen – med samme K-ETA",
    description: `En K-ETA er gyldig i ${F.validYears} år til flere indrejser; du behøver ikke at ansøge på ny før hver rejse. Ved hver indrejse fastlægges opholdets længde dog på ny.`,
    related: ["ankomst-til-korea", "momsrefusion-korea", "vaesker-og-powerbanks"],
    blocks: [
      {
        p: `En K-ETA er gyldig i ${F.validYears} år og til flere indrejser. Korte rejser ud af Korea og tilbage igen kræver altså ikke en ny ansøgning. Hver indrejse vurderes dog for sig, og grænsemyndigheden fastlægger hver gang på ny, hvor længe du må blive.`,
      },
      {
        note: `Med dansk pas er der slet ikke brug for K-ETA til sådanne rejser til og med den ${EXEMPT_UNTIL}. Kontrollér din situation, før du betaler noget.`,
      },
      { h2: "Hvad der ikke nulstilles" },
      {
        ul: [
          "Selve visumfriheden – en ordning på 30 dage bliver ikke til et permanent ophold ved gentagne indrejser",
          "K-ETA'ens gyldighed – den udløber under alle omstændigheder på den oprindelige dato",
          "Registreringen af, hvordan du hidtil har brugt den",
        ],
      },
      { h2: "Gentagne besøg bliver bemærket" },
      {
        p: "Som de fleste lande betragter Korea visumfri indrejse som en indrejse med besøgsformål. Den, der rejser ud i nogle dage og kommer tilbage, hver gang opholdsperioden er ved at udløbe, kan ses i systemet, og grænsemyndigheden kan nægte indrejse, også med en gyldig K-ETA.",
      },
      { h2: "Hvad du bør have klar ved genindrejsen" },
      {
        ul: [
          "En billet til videre- eller hjemrejse",
          "Adressen på dit opholdssted i Korea",
          "Noget, der viser, at du rejser hjem: arbejde, studier, familie",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "rejsetilladelser-sammenlignet",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Hvilken rejsetilladelse skal man have? NZeTA, eVisitor, K-ETA, ESTA og de andre sammenlignet",
    description:
      "Lignende navne, meget forskellige regler. Hvilket system der gælder for hvilket rejsemål, hvad det koster, og hvilke fejl forvekslingen fører til.",
    related: ["keta-pris", "opholdets-laengde-korea", "officiel-keta-hjemmeside"],
    blocks: [
      {
        p: "Elektroniske rejsetilladelser ser ud til at kunne bruges i flæng. Det kan de ikke. Hvert land har sit eget system med sin egen liste over omfattede lande, sin egen pris og sin egen opfattelse af, hvad dokumentet er – nogle er visa, andre udtrykkeligt ikke.",
      },
      {
        p: `Denne side gør rede for, hvad der er hvad. For Sydkorea gælder K-ETA, som koster ${F.fee}.`,
      },
      {
        note: "Én regel gælder overalt: der ansøges på den pågældende regerings hjemmeside, og ingen formidler kan fremskynde en afgørelse. Hjemmesider, der opkræver et mangedobbelt af det officielle gebyr, udfylder det samme skema for dig.",
      },
      { h2: "Sydkorea – K-ETA" },
      {
        p: `Koster ${F.fee} og er gyldig i ${F.validYears} år. Mange statsborgerskaber er midlertidigt fritaget til og med den ${EXEMPT_UNTIL} – i øjeblikket blandt andet Danmark. Kontrollér derfor før en ansøgning, om den overhovedet er nødvendig. Opholdets længde bestemmes af aftalen om visumfrihed for dit statsborgerskab, ikke af K-ETA selv – typisk ${STAY_RANGE}; for danske pas ${STAY_DENMARK}.`,
      },
      { h2: "New Zealand – NZeTA" },
      {
        p: "En forhåndstilladelse for visumfrie pas, ikke et visum. Prisen består af to dele: et ansøgningsgebyr og en separat afgift til naturbeskyttelse og turisme. Derfor varierer de samlede beløb afhængigt af kilden.",
      },
      { h2: "Australien – eVisitor eller ETA" },
      {
        p: "Australien bruger to systemer afhængigt af passet. eVisitor (subclass 651) er et visum og er gratis. ETA (subclass 601) er den betalingspligtige mulighed og søges i den officielle app.",
      },
      { h2: "Storbritannien – ETA" },
      {
        p: "Gælder for besøg på op til 6 måneder i Storbritannien, på Jersey, Guernsey og Isle of Man. GOV.UK angiver en pris på 20 £. Der ansøges via den officielle tjeneste.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "USA – ESTA, og Canada – eTA" },
      {
        p: "Begge har lignende systemer for visumfrie rejsende. Vi angiver ikke deres gebyrer her, da vi ikke kunne bekræfte de aktuelle beløb i officielle kilder, da siden blev skrevet – en forældet pris er værre end ingen pris. Kontrollér direkte på de officielle hjemmesider og kun dér.",
      },
      {
        ul: [
          "USA: esta.cbp.dhs.gov",
          "Canada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "De fejl, der virkelig koster penge" },
      {
        ul: [
          "At tro, at én tilladelse dækker en rejse til flere lande. Hvert rejsemål skal vurderes for sig, også en mellemlanding, hvor du forlader lufthavnen.",
          "At tro, at det er et visum. Nogle er det, andre ikke – og forskellen afgør, hvad du må foretage dig på stedet.",
          "At tro, at prisen er det eneste, der gælder. Flere systemer opkræver et tillægsgebyr eller forskellige beløb afhængigt af ansøgningskanalen.",
          "At ansøge via en betalingspligtig formidler i den tro, at det går hurtigere. Det er det samme skema og den samme afgørelse.",
        ],
      },
      { h2: "Kontrollér dit pas, ikke en oversigt" },
      {
        p: "Listerne over omfattede lande ændres, og den, der har to pas, får ofte to forskellige svar. Hvert af de nævnte systemer tilbyder en officiel kontrol. Brug den for det pas, du faktisk rejser med.",
      },
    ],
  },
];
