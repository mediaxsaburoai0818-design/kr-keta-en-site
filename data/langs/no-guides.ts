import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * Norsk (bokmål) versjon av tilleggsemnene (struktur = de-guides.ts, kilde = data/pages.ts per enSlug).
 * ⚠️ Tall hentes fra F (data/facts.ts). Ikke skriv dem direkte i teksten.
 * ⚠️ Lesere = norsk pass = UNNTATT fra K-ETA til og med 31. desember 2027
 *    (offisiell K-ETA-kunngjøring 23. november 2026, F.exemptionExtensionNoticeUrl).
 *    Ikke skriv om til «søk nå». En søknad under unntaket er frivillig
 *    (gebyret betales; fordelen ifølge kunngjøringen = ikke noe ankomstkort).
 *    Norge står på listen over unntatte land som Koreas ambassade har publisert (F.exemptionListUrl);
 *    den endelige kontrollen er fortsatt popup-meldingen når passet skannes på k-eta.go.kr.
 */

/** Lokaliserte skrivemåter. ⚠️ Verdiene tilsvarer FACTS (ikke legg til andre opplysninger). */
const EXEMPT_UNTIL = "31. desember 2027"; // = F.exemptionUntilExtended
const DECISION = "72 timer"; // = F.decisionTypical
const USD_APPROX = "omtrent 7–8 amerikanske dollar"; // = F.feeUsdApprox
const STAY_RANGE = "30 til 90 dager"; // = F.stayRange
const STAY_NORWAY = "90 dager"; // = F.stayByCountry.norway
const QUARANTINE_MAX_FINE = "5 millioner won (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `loven om forebygging av smittsomme dyresykdommer (${F.quarantineLaw})`;

/** Dato for kontroll mot offisielle nettsteder (= NEW_CHECKED på de engelske sidene) */
const CHECKED = "15. november 2026";
/** Sider som oppgir datoen for det forlengede unntaket */
const CHECKED_EXEMPT = "19. desember 2026";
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

export const norGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "hva-er-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    title: "Hva er K-ETA? Koreas reisetillatelse kort forklart",
    description:
      "K-ETA er Sør-Koreas elektroniske reisetillatelse for visumfrie reisende: hva den er, hvem den gjelder for, og hvorfor norske statsborgere ikke trenger den i dag.",
    related: ["ankomst-til-korea", "trenger-jeg-keta", "oppholdets-lengde-korea"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) er en tillatelse på nett som visumfrie reisende normalt skaffer seg før flyreisen til Sør-Korea. Den koster ${F.fee} (${USD_APPROX}) og gjelder i ${F.validYears} år.`,
      },
      { h2: "Kontroller unntaket før du søker" },
      {
        p: `Det er her de fleste veiledninger tar feil. Sør-Korea har midlertidig opphevet kravet om K-ETA for en rekke land og regioner til og med ${EXEMPT_UNTIL}, og Norge er ett av dem. Hvis statsborgerskapet ditt er unntatt, trenger du ingen K-ETA. Det er likevel mulig å søke frivillig – den offisielle kunngjøringen oppgir som fordel at du da ikke trenger å fylle ut ankomstkort – men i så fall betaler du gebyret.`,
      },
      {
        note: `Den offisielle kunngjøringen om forlengelsen nevner ikke de unntatte landene; listen er publisert av Republikken Koreas ambassade og omfatter Norge. Den avgjørende kontrollen er fortsatt popup-meldingen som unntatte reisende får når de skanner passets dataside i søknaden på ${F.officialHost}. Kontroller passet ditt på denne måten før du gjør noe annet.`,
      },
      { h2: "Det er ikke et visum" },
      {
        p: "K-ETA gir ingen rett til innreise. Den bekrefter at du kan gå om bord. Ved ankomst er det fortsatt grensemyndigheten som avgjør innreisen, og den kan nekte den.",
      },
      { h2: "Den avgjør ikke hvor lenge du kan bli" },
      {
        p: `Hvor lenge du kan oppholde deg, følger av avtalen om visumfrihet mellom Korea og ditt land – vanligvis ${STAY_RANGE}; for norske pass oppgir det offisielle nettstedet ${STAY_NORWAY}. To reisende på samme fly med samme K-ETA kan få tillatelse til opphold av ulik lengde.`,
      },
      { source: { label: "K-ETA — Eligible countries and allowed period of stay", url: F.stayByCountryUrl } },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "trenger-jeg-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    title: "Trenger jeg K-ETA? Slik kontrollerer du om du er unntatt",
    description:
      "Mange land er midlertidig unntatt fra K-ETA til og med 31. desember 2027, blant dem Norge. Slik kontrollerer du passet ditt, og dette gjelder for den som ikke er unntatt.",
    related: ["ankomstkort-og-e-gates", "reise-med-barn", "keta-unntak-2027"],
    blocks: [
      {
        p: `Før du bruker penger, må ett spørsmål være avklart: er passet ditt unntatt akkurat nå? Unntaket gjelder til og med ${EXEMPT_UNTIL} og avhenger av statsborgerskapet – ikke av hvor du bor eller hvilket flyselskap du reiser med. For norske pass gjelder det for øyeblikket: fra 1. januar 2028 ventes K-ETA å bli obligatorisk igjen, med mindre unntaket forlenges ytterligere.`,
      },
      { h2: "Slik kontrollerer du det" },
      {
        ul: [
          `Start søknaden på det offisielle nettstedet (${F.officialHost}) eller i K-ETA-appen. Ifølge den offisielle kunngjøringen får unntatte reisende en popup-melding når de skanner passets dataside.`,
          "Det er passet du faktisk reiser med, som teller – ikke et eventuelt annet statsborgerskap.",
          "Den som er unntatt, trenger verken å søke eller betale. Det er likevel mulig å søke for å slippe ankomstkortet; da betaler du gebyret.",
          "Den som ikke er unntatt, må fullføre søknaden før avreise.",
        ],
      },
      { h2: "Listen over unntatte land" },
      {
        p: "Unntaket er forlenget og endret mer enn én gang, og antallet land oppgis ulikt i ulike medier. Kunngjøringen om forlengelsen 23. november 2026 nevner ikke landene: den gjelder de landene som for øyeblikket er unntatt. Listen er publisert av Republikken Koreas ambassade, og Norge står på den. Tallet 67, som forekommer i enkelte artikler, er ifølge de offisielle ofte stilte spørsmålene antallet visumfrie land og regioner som K-ETA gjelder for, ikke antallet unntatte land. En liste som er kopiert inn i en veiledning, kan bli utdatert uten at noen merker det: den endelige kontrollen er popup-meldingen i den offisielle søknaden.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "Unntatt betyr ikke at du ikke trenger å forberede noe" },
      {
        p: "Også uten K-ETA trenger du et gyldig pass for reisen, en billett for videre- eller returreise og en adresse i Korea til ankomstkortet. Enkelte reisende blir i tillegg bedt om å levere en innreiseerklæring.",
      },
      {
        note: "Den som reiser med visum (arbeid, studier, lengre opphold), berøres ikke av K-ETA. Ordningen finnes bare for visumfri innreise.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "pass-og-opplysninger",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "K-ETA er knyttet til ett pass",
    description:
      "K-ETA er koblet til passet som søknaden ble gjort med. Et nytt pass gjør at den opphører før tiden, og opplysninger som ikke stemmer, stopper deg ved innsjekkingen.",
    related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "vanlige-feil"],
    blocks: [
      {
        p: `En K-ETA gjelder i ${F.validYears} år, men med en betingelse som mange overser: den er knyttet til passet som søknaden ble gjort med. Hvis passet byttes ut, kan tillatelsen ikke lenger brukes, selv om de ${F.validYears} årene ennå ikke er gått.`,
      },
      { h2: "Når en ny søknad er nødvendig" },
      {
        ul: [
          "Passet er fornyet eller byttet ut",
          "Passet er utstedt på nytt etter tap eller skade",
          "Du reiser med et annet statsborgerskap",
        ],
      },
      { h2: "Fyll inn opplysningene nøyaktig slik de står trykt" },
      {
        ul: [
          "Navnet som i den maskinlesbare sonen, ikke slik du pleier å skrive det",
          "Passnummeret tegn for tegn – 0 og O, 1 og I",
          "Statsborgerskapet som er oppgitt i passet, ikke bostedslandet",
          "Et bilde som oppfyller kravene",
        ],
      },
      { h2: "Bare én offisiell kanal" },
      {
        p: `Søknaden gjøres kun på ${F.officialHost}. Gebyret er ${F.fee}. Nettsteder som tar mer betalt, er tredjeparter som legger på et eget gebyr – og å oppgi passnummeret ditt et annet sted er en risiko du ikke trenger å ta.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Kontroller før hver søknad om statsborgerskapet ditt for øyeblikket er unntatt: for norske pass gjelder unntaket til og med ${EXEMPT_UNTIL}. En søknad under unntaket er frivillig: gebyret må betales og refunderes ikke, og fordelen ifølge den offisielle kunngjøringen er at du ikke trenger å fylle ut ankomstkort.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-unntatt-hva-na",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    title: `Unntatt fra K-ETA til og med ${EXEMPT_UNTIL}: hva det innebærer`,
    description:
      "Mange statsborgerskap, blant dem det norske, trenger i dag ingen K-ETA. En søknad er frivillig og koster gebyret. Dette gjelder likevel.",
    related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "keta-unntak-2027"],
    blocks: [
      {
        p: `Et stort antall land er midlertidig unntatt fra kravet om K-ETA til og med ${EXEMPT_UNTIL}, og Norge er ett av dem. Hvis statsborgerskapet ditt er unntatt, trenger du ikke å søke. Du kan likevel gjøre det: ifølge den offisielle kunngjøringen kan unntatte reisende som ønsker å benytte seg av fordelene ved en K-ETA – for eksempel å slippe å fylle ut ankomstkortet – søke; i så fall betaler de gebyret.`,
      },
      { h2: "Kontroller først, betal deretter" },
      {
        p: "Den offisielle kunngjøringen om forlengelsen 23. november 2026 nevner ikke de unntatte landene og regionene: forlengelsen gjelder dem som for øyeblikket er unntatt, og unntatte reisende får en popup-melding når de skanner passets dataside i søknaden. Listen er publisert av Republikken Koreas ambassade og omfatter Norge. Mediene har oppgitt ulike antall unntatte land. Tallet 67, som forekommer i enkelte artikler, er ifølge de offisielle ofte stilte spørsmålene antallet visumfrie land og regioner som K-ETA gjelder for – ikke antallet unntatte land. Stol ikke på et tall i en artikkel, men kontroller passet ditt i den offisielle søknaden.",
      },
      { h2: "Hvis du er unntatt og likevel søker" },
      {
        ul: [
          `Du betaler ${F.fee} for noe som ikke er nødvendig`,
          "Det gis ingen refusjon",
          "Fordelen ifølge den offisielle kunngjøringen: du trenger ikke å fylle ut ankomstkort",
          "En allerede utstedt K-ETA gjelder fram til utløpsdatoen",
        ],
      },
      { h2: "Dette gjelder likevel under unntaket" },
      {
        ul: [
          `Den oppholdstiden som ditt lands avtale om visumfrihet gir (for norske pass ${STAY_NORWAY})`,
          "Erklæringen til karantenekontrollen og de tilhørende sanksjonene",
          "De tollfrie kvotene",
          "Grensemyndighetens kontroll ved ankomst",
        ],
      },
      {
        p: "Unntaket sparer deg altså for ett trinn før avreise. Det endrer ingenting av det som skjer etter landing.",
      },
      { h2: "Når unntaket opphører" },
      {
        p: `Unntaket gjelder for øyeblikket til og med ${EXEMPT_UNTIL}. Hvis det ikke forlenges igjen, trenger reisende fra disse landene en K-ETA igjen fra 1. januar 2028. Kontroller den offisielle portalen kort tid før reisedatoen i stedet for å gå ut fra hvordan det var på forrige reise.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_FAQ },
      {
        note: "Mest penger taper man på K-ETA ikke gjennom gebyret, men ved å betale et formidlende nettsted for en søknad som ikke engang var nødvendig.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "nar-unntaket-opphorer",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    title: `Hva skjer når unntaket opphører ${EXEMPT_UNTIL}?`,
    description: `Mange statsborgerskap, også det norske, er unntatt fra K-ETA til og med ${EXEMPT_UNTIL}. Hva det innebærer for reiser rundt denne datoen.`,
    related: ["keta-nyheter", "keta-unntatt-hva-na", "keta-unntak-2027"],
    blocks: [
      {
        p: `Det nåværende unntaket er midlertidig: med kunngjøringen 23. november 2026 ble det forlenget med ytterligere ett år, og den varslede sluttdatoen er ${EXEMPT_UNTIL}. Norge er blant de unntatte landene. Hvis reisen din faller nær denne datoen, bør du planlegge ut fra at kravet gjeninnføres fra 1. januar 2028, ikke ut fra at unntaket forlenges igjen.`,
      },
      { h2: "Hvilken dato som teller" },
      {
        p: "Det er dagen du ankommer Korea, som teller – ikke bestillingsdagen eller dagen du reiser fra Norge. Et fly som lander etter at unntaket har opphørt, krever tillatelse, selv om det lettet før.",
      },
      { h2: "Hvis reisen strekker seg over sluttdatoen" },
      {
        ul: [
          `Hvis ankomsten ligger nær sluttdatoen, bør du søke likevel. K-ETA gjelder i ${F.validYears} år, så en unødvendig søknad er ikke bortkastet. Ved ankomst i god tid før sluttdatoen er det ikke nødvendig med norsk pass.`,
          "Ikke regn med at flyselskapet informerer deg. Kontrollen skjer på avreisedagen – for sent til å rette opp noe.",
          "Kontroller den offisielle portalen kort tid før reisen: forlengelser og endringer kunngjøres der først.",
        ],
      },
      {
        note: "Unntaket er endret flere ganger. Kunngjøringen om forlengelsen nevner ikke landene; listen som Republikken Koreas ambassade har publisert, omfatter Norge, men den avgjørende kontrollen er popup-meldingen som vises når passets dataside skannes i den offisielle søknaden. Betrakt enhver liste du leser andre steder – også sammendrag som dette – som en henvisning til den offisielle siden, ikke som en erstatning for den.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "vanlige-feil",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Vanlige feil i K-ETA-søknaden – og hva de offisielle ofte stilte spørsmålene sier",
    description:
      "Ingen rettelser etter innsendt søknad, nytt pass betyr ny K-ETA, endrede reiseopplysninger skal oppdateres: feilene som de offisielle K-ETA-sidene advarer mot.",
    related: ["soke-om-keta", "keta-gyldighet", "keta-avslag", "keta-dokumenter"],
    blocks: [
      {
        p: "Det offisielle K-ETA-nettstedet publiserer ingen liste over de vanligste feilene, og K-ETA Center opplyser ikke søkere om den nøyaktige grunnen til et avslag, fordi kriteriene er taushetsbelagte. Derimot publiseres utførlige ofte stilte spørsmål og en rekke kunngjøringer. For hvert av punktene nedenfor advarer disse offisielle sidene uttrykkelig.",
      },
      {
        note: `Med norsk pass trengs ingen K-ETA til og med ${EXEMPT_UNTIL}. Denne siden er for den som søker frivillig (for eksempel for å slippe ankomstkortet) eller planlegger en reise fra 1. januar 2028, dersom unntaket ikke forlenges.`,
      },
      { h2: "1. Regne med å kunne rette opplysninger etter innsendt søknad" },
      {
        p: "Før innsending kan alle opplysninger rettes. Etterpå er det ikke mulig. Ifølge de offisielle ofte stilte spørsmålene kan passopplysningene (personopplysningene) ikke endres etter innsending, uansett utfall; det må sendes en ny søknad med korrekte opplysninger. Gebyret som allerede er betalt, refunderes ikke, uansett utfall.",
      },
      { h2: "2. Tro at en tillatelse med feil opplysninger er gyldig" },
      {
        p: "Hvis opplysningene i en utstedt K-ETA ikke stemmer med passet – passnummer, statsborgerskap, fødselsdato osv. – kan det hende at du ikke får gå om bord på flyet eller skipet til Korea, eller at du nektes innreise. Den offisielle anbefalingen: kontroller at alt er korrekt før betaling.",
      },
      { h2: "3. Skrive navnet slik du pleier å skrive det" },
      {
        ul: [
          "Navn skal oppgis med latinske (engelske) bokstaver; spesialtegn som bindestrek (-) kan ikke oppgis",
          "Ifølge de ofte stilte spørsmålene brukes den første linjen i den maskinlesbare sonen (MRZ) nederst på passets dataside",
          "Hvis passet ikke skiller mellom etternavn og fornavn, kan hele navnet oppgis nøyaktig slik det står i MRZ",
          "Hvis passet bare oppgir fødselsåret (for eksempel 1999-XX-XX), oppgis 1999-00-00",
        ],
      },
      { h2: "4. Reise med et annet pass" },
      {
        p: "Passet på boardingkortet, passet du reiser inn i Korea med, og passet som er oppgitt i K-ETA-tillatelsen, må være det samme. Hvis du får nytt pass – på grunn av navneendring, tap eller fornyelse – kreves en ny søknad, selv om det fantes en tillatelse for det gamle passet. En ny søknad kreves også hvis statsborgerskap, navn, kjønn, fødselsdato, passnummer, passets utløpsdato, opplysninger om smittsomme sykdommer eller strafferegister endres. Bytte av yrke krever ingen ny søknad.",
      },
      { h2: "5. Ikke oppdatere reiseopplysningene" },
      {
        p: "Hvis formålet med innreisen, oppholdsadressen, kontaktopplysningene, planlagt ankomst- eller avreisedato eller medreisende endres etter at tillatelsen er gitt, skal de ifølge de offisielle anvisningene oppdateres på siden [Update Travel Information] på K-ETA-nettstedet. Ellers risikerer du å bli nektet innreise eller andre ulemper.",
      },
      { h2: "6. Søke for sent" },
      {
        ul: [
          "En søknad som gjøres først etter ombordstigning eller når du allerede er i Korea, kan føre til at K-ETA avslås, eller til innreisebegrensninger",
          "En K-ETA-kunngjøring anbefaler å søke 1 til 2 måneder før planlagt innreisedato",
          `Behandlingen tar normalt opptil ${DECISION} og kan ta lengre tid hvis det kommer inn mange søknader`,
          "Søknadene behandles i den rekkefølgen de kommer inn – det finnes ingen hurtigbehandling",
          "Et søknadsskjema som er lagret som utkast, slettes automatisk hvis det ikke åpnes igjen innen 7 dager",
        ],
      },
      { h2: "7. Søke på nytt flere ganger etter et avslag" },
      {
        p: "Den som sender 3 eller flere søknader innen 6 måneder, kan først sende en ny søknad 6 måneder etter dagen da utfallet av den første ble meddelt. Dette gjelder ikke en ny søknad som sendes fordi personopplysninger – passnummer, navn, fødselsdato, kjønn, statsborgerskap, bilde osv. – var oppgitt feil. Hvis du må reise i sperreperioden, henviser den offisielle kunngjøringen til en visumsøknad ved en koreansk ambassade eller et koreansk konsulat.",
      },
      { h2: "8. Et bilde som ikke oppfyller kravene" },
      {
        ul: [
          "I farger, i JPG-format, høyst 20 MB",
          "Ingen tilbehør som hatt, skjerf eller solbriller",
          "Hele ansiktet, rett forfra, omtrent 75 % av bildet, øynene åpne og rettet rett mot kameraet",
          "Religiøs bekledning er tillatt, men ansiktet skal være tydelig synlig fra pannen til haken",
        ],
      },
      { h2: "9. En e-postadresse som svaret kanskje ikke kommer fram til" },
      {
        p: "En K-ETA-kunngjøring opplyser om forsinkelser i mottak av e-post for Gmail-brukere og ber om at en annen adresse brukes. Der står det i tillegg at amerikanske tjenester som outlook.com og hotmail.com kan ha de samme forsinkelsene.",
      },
      { h2: "10. En betaling som ikke går gjennom" },
      {
        p: "Hvis det vises en 3DS-feil (autentisering av kortinnehaveren), skal du ifølge de ofte stilte spørsmålene kontakte kortutstederen. På gebyrsiden står det at betalingen kan mislykkes hvis kortet er sperret for betalinger i utlandet.",
      },
      { h2: "11. Tro at bostedslandet avgjør hvem som kan søke" },
      {
        p: "Det er statsborgerskapet på passets dataside som teller. Bostedsland, avreisested, et visum til et tredjeland og vaksinasjonsstatus spiller ingen rolle.",
      },
      { h2: "To forhold som ikke er formelle feil" },
      {
        ul: [
          "Uriktige opplysninger: en søknad med uriktige opplysninger kan avslås eller tilbakekalles når som helst, også etter innvilgelse, og du risikerer sanksjoner eller innreisebegrensninger",
          "Å bruke K-ETA til arbeid eller studier: ansettelse, studier og annen lønnet virksomhet krever et visum som utstedes av en koreansk ambassade eller et koreansk konsulat",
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
      { q: "Kan jeg rette K-ETA-en min etter at søknaden er sendt inn?", a: "Nei. Opplysningene kan bare rettes før innsending. Hvis passopplysningene er feil, skal det ifølge de offisielle ofte stilte spørsmålene sendes en ny søknad med korrekte opplysninger." },
      { q: "Trenger jeg ny K-ETA hvis jeg bytter jobb?", a: "Nei. Ifølge de offisielle ofte stilte spørsmålene krever bytte av yrke ingen ny søknad. Et nytt pass, et nytt navn eller et annet statsborgerskap gjør det derimot." },
      { q: "Hvorfor ble K-ETA-en min avslått?", a: "K-ETA Center opplyser ikke den nøyaktige grunnen, fordi kriteriene er taushetsbelagte. Hvis du ønsker å reise inn i Korea, henviser de ofte stilte spørsmålene til en visumsøknad ved en koreansk ambassade eller et koreansk konsulat." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "offisiell-keta-app",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Den offisielle K-ETA-appen: hvor du laster den ned, og hva du kan gjøre i den",
    description:
      "Søknaden gjøres kun på k-eta.go.kr eller i den offisielle K-ETA-appen fra Koreas justisdepartement. Hva appen gjør mulig – og hva den ikke endrer.",
    related: ["offisiell-keta-nettside", "soke-om-keta", "keta-status", "vanlige-feil"],
    blocks: [
      {
        p: "Ifølge det offisielle K-ETA-nettstedet kan søknaden bare gjøres på www.k-eta.go.kr eller i mobilappen K-ETA. Appen er en annen vei inn i det samme systemet, ikke en egen tjeneste.",
      },
      {
        note: `Med norsk pass trengs ingen K-ETA til og med ${EXEMPT_UNTIL}. Hvis du likevel starter en søknad, viser en popup-melding ifølge den offisielle kunngjøringen at du er unntatt, når du skanner passets dataside. En frivillig søknad er fortsatt mulig; da betaler du gebyret.`,
      },
      { h2: "Hvor du laster ned appen" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Søk etter «K-ETA»",
          "På Google Play er utvikleren oppgitt som 법무부 (justisdepartementet), i App Store er leverandøren Ministry of Justice",
          "Beskrivelsen i butikken presenterer den som Republikken Koreas regjerings offisielle app og oppgir www.k-eta.go.kr som offisielt nettsted",
          `Nedlastingen er gratis. K-ETA-gebyret på ${F.fee} per person betales i søknaden`,
        ],
      },
      {
        note: "Kontroller leverandørens navn før installasjon. Den offisielle appen utgis av Koreas justisdepartement.",
      },
      { h2: "Hva appen forenkler" },
      {
        p: "På nettstedet må ansiktsbildet og bildet av passets dataside lastes opp hver for seg i JPG-format under 20 MB. Ifølge de offisielle ofte stilte spørsmålene tilpasses filens dimensjoner og størrelse automatisk i appen.",
      },
      { h2: "Hva du ellers kan gjøre i appen" },
      {
        ul: [
          "Se svaret under [K-ETA Application Results]",
          "Endre reiseopplysningene under [Update Travel Information] i fanen [Application Results]",
          "Kontrollere saksstatusen – ifølge de ofte stilte spørsmålene på nettstedet eller i appen",
        ],
      },
      { h2: "Hvis noe ikke fungerer" },
      {
        ul: [
          "Betalingsfeil i nettleseren på datamaskinen: en offisiell kunngjøring anbefaler å prøve på nytt med K-ETA-appen eller mobilversjonen av nettstedet på en mobil enhet",
          "Feil i appen: ifølge en offisiell kunngjøring skal K-ETA-appen avinstalleres og installeres på nytt",
          "En 3DS-feil (autentisering av kortinnehaveren): ifølge de ofte stilte spørsmålene skal du kontakte kortutstederen",
        ],
      },
      { h2: "Hva appen ikke endrer" },
      {
        ul: [
          `Søknadsgebyret er ${F.fee} per person (${USD_APPROX}); et gebyr for betalingen på nett kan komme i tillegg, normalt rundt 3 %. De offisielle sidene oppgir ingen annen pris for appen`,
          `Behandlingen tar normalt opptil ${DECISION}, og det finnes ingen hurtigbehandling for noen søknad`,
          `En utstedt K-ETA gjelder i ${F.validYears} år – uavhengig av hvilken kanal søknaden ble gjort i`,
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
      { q: "Er K-ETA-appen gratis?", a: `Nedlastingen er gratis. Søknadsgebyret for K-ETA på ${F.fee} per person betales når søknaden sendes.` },
      { q: "Går det raskere med appen enn på nettstedet?", a: "Det står ikke på de offisielle sidene. Søknadene behandles i den rekkefølgen de kommer inn, og det finnes ingen hurtigbehandling." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "offisiell-keta-nettside",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Det offisielle K-ETA-nettstedet – og hvordan du kjenner det igjen",
    description: `Søk kun på www.k-eta.go.kr eller i den offisielle K-ETA-appen. Korea har ikke engasjert noen formidler. Gebyret: ${F.fee} per person.`,
    related: ["offisiell-keta-app", "keta-pris", "soke-om-keta", "ankomstkort-og-e-gates"],
    blocks: [
      {
        p: "Det finnes to offisielle kanaler for søknad: nettstedet www.k-eta.go.kr og mobilappen K-ETA. Det offisielle nettstedet advarer mot formidlere som ser like ut, og mot phishing-nettsteder som tar høye gebyrer under påskudd av en K-ETA-søknad eller hurtigbehandling.",
      },
      { h2: "Det finnes ingen autoriserte formidlere" },
      {
        p: "Ifølge en K-ETA-kunngjøring har Republikken Koreas regjering ikke overlatt K-ETA-søknadstjenesten til noen formidler, og det er oppdaget uoffisielle nettsteder som tar et høyere gebyr. Korea Immigration Service gjentok advarselen i august 2025: ingen formidler er engasjert, og søknader skal sendes via det offisielle nettstedet eller K-ETA-appen.",
      },
      { h2: "Hva det offisielle nettstedet tar betalt" },
      {
        ul: [
          `${F.fee} per person (${USD_APPROX})`,
          "Et gebyr for betalingen på nett kan komme i tillegg – normalt rundt 3 %",
          "Når gebyret først er betalt, refunderes det ikke, uansett utfall",
          "Godkjente kort: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay og Alipay+",
          "For søknader sendt etter kl. 9.00 (koreansk tid) 3. juli 2023 sendes en kvittering automatisk til søkerens e-postadresse",
        ],
      },
      { h2: "Hvor lang tid det tar" },
      {
        p: `Ifølge det offisielle nettstedet tar behandlingen normalt opptil ${DECISION} og kan ta lengre tid hvis det kommer inn et uventet stort antall søknader. Søknadene behandles i den rekkefølgen de kommer inn; det finnes ingen hurtigbehandling.`,
      },
      { h2: "Hvem som driver nettstedet, og hvordan du kontakter det" },
      {
        ul: [
          "Nettstedet drives av Korea Electronic Travel Authorization (K-ETA) Center under Republikken Koreas justisdepartement",
          "K-ETA Center tilbyr i prinsippet ingen service per telefon eller ved personlig oppmøte. Spørsmål sendes via [Ask Us], på koreansk, engelsk, thai eller russisk",
          "Søknadsskjemaet og de viktigste kunngjøringene finnes på 10 språk, men feltene i søknaden godtar bare engelsk",
          "På nettstedet kan ikke-registrerte brukere ta med opptil 9 andre personer i en søknad, registrerte opptil 1 000",
        ],
      },
      { h2: "e-Arrival card har sitt eget offisielle nettsted" },
      {
        p: "Korea Immigration Service advarer mot falske nettsteder for e-Arrival card. Det eneste offisielle nettstedet er www.e-arrivalcard.go.kr; ethvert nettsted som ber om betalingsopplysninger for dette formålet, er ikke en offisiell tjeneste. For deg som reiser med norsk pass, er dette for øyeblikket den viktigste adressen: så lenge du er unntatt fra K-ETA og ikke har søkt om den, fyller du ut et ankomstkort – på nett på dette nettstedet eller på papir.",
      },
      {
        note: `Denne veiledningen er uavhengig og er ikke et offisielt nettsted. Vi tar ikke imot søknader eller betalinger. Søk kun på ${F.officialHost} eller i K-ETA-appen.`,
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
      { q: "Finnes det en offisielt autorisert K-ETA-formidler?", a: "Nei. Den koreanske regjeringen opplyser at den ikke har engasjert noen formidler for K-ETA-søknader." },
      { q: "Kan jeg ringe K-ETA Center?", a: "K-ETA Center tilbyr i prinsippet ingen service per telefon eller ved personlig oppmøte. Bruk [Ask Us] på det offisielle nettstedet." },
    ],
  },

  /* ── news ── */
  {
    slug: "keta-nyheter",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPT,
    title: `Nyheter om K-ETA: unntaket forlenget til og med ${EXEMPT_UNTIL} og tidligere endringer`,
    description: `23. november 2026 ble det midlertidige unntaket fra K-ETA forlenget til og med ${EXEMPT_UNTIL}. De offisielle endringene siden 2021.`,
    related: ["keta-unntak-2027", "keta-sporsmal", "ankomstkort-og-e-gates"],
    blocks: [
      {
        p: "Denne siden viser endringene i K-ETA som er publisert på den koreanske regjeringens offisielle nettsteder, hver med datoen som er oppgitt på den offisielle siden. Vi oppdaterer den når vi kontrollerer disse sidene; datoen for siste kontroll står øverst.",
      },
      { h2: `23. november 2026 – unntaket forlenget til og med ${EXEMPT_UNTIL}` },
      {
        ul: [
          `Det midlertidige unntaket er forlenget med ytterligere ett år. Den forlengede perioden løper fra 1. januar 2027 til og med ${EXEMPT_UNTIL} (koreansk tid)`,
          "Forlengelsen gjelder de landene og regionene som for øyeblikket er unntatt. Kunngjøringen nevner dem ikke; unntatte reisende får en popup-melding når de skanner passets dataside i søknaden",
          "Unntatte reisende som ønsker å benytte seg av fordelene ved en K-ETA, for eksempel å slippe å fylle ut ankomstkortet, kan likevel søke; i så fall betaler de gebyret",
          "Den som allerede har en K-ETA, kan bruke den fram til utløpsdatoen. Det betalte gebyret refunderes ikke",
        ],
      },
      {
        note: `For deg som reiser med norsk pass, betyr det: til og med ${EXEMPT_UNTIL} trengs ingen K-ETA. Norge står på listen over unntatte land som Republikken Koreas ambassade har publisert.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23. desember 2025 – unntaket forlenget for hele 2026" },
      {
        ul: [
          "Justisdepartementet hadde forlenget det midlertidige unntaket med ett år for å støtte turismen, fra 1. januar 2026 til slutten av samme år (koreansk tid)",
          "Heller ikke den kunngjøringen nevnte de unntatte landene, men henviste til popup-meldingen i søknaden",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Etter ${EXEMPT_UNTIL}` },
      {
        p: "Hvis unntaket ikke forlenges igjen, ventes K-ETA å bli obligatorisk også for norske pass fra 1. januar 2028. Noen ytterligere forlengelse var ikke varslet ved vår siste kontroll. Hvis du reiser fra og med 1. januar 2028, bør du kontrollere K-ETA-kunngjøringene kort tid før avreise.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Tidligere endringer" },
      {
        ul: [
          "1. september 2021 – K-ETA innføres",
          "1. september 2022 – reisende fra de 112 landene som da var omfattet av K-ETA, må skaffe den før de går om bord på et fly eller skip til Jeju fra utlandet",
          "9. januar 2023 – innehavere av diplomat- og tjenestepass unntas fra K-ETA",
          `3. juli 2023 – visumfrie reisende som er ${F.ketaChildMaxAge} år eller yngre og ${F.ketaSeniorMinAge} år eller eldre, unntas, og gyldighetstiden forlenges fra 2 til ${F.validYears} år. For søknader sendt fra kl. 9.00 (koreansk tid) denne dagen sendes kvitteringen automatisk per e-post`,
          "18. mars 2024 – innreiseformålet «Tour (Incentive Travel)» legges til, for reiser og møter med 10 eller flere personer som bekostes av en bedrift",
          "31. august 2025 – Korea Immigration Service åpner på Incheon lufthavn en egen innreiseskranke for utenlandske forretningsreisende, i drift til desember",
          "2026 (kunngjøring 11. mars 2026) – K-ETA Center opplyser om forsinkelser i mottak av e-post for Gmail-brukere og ber om at en annen adresse brukes",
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
        note: "Startdatoen for det midlertidige unntaket og datoene for forlengelser før 2025 er ikke oppgitt. De eldre kunngjøringene finnes ikke lenger på k-eta.go.kr, og vi har ikke kunnet bekrefte disse datoene på noen offisiell side.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "visum-c3-korttidsopphold",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Koreas visum for korttidsopphold (C-3): når du trenger visum i stedet for K-ETA",
    description:
      "Avslått K-ETA, sperre for søknader, arbeid eller studier: i disse tilfellene går veien via et visum. Kategoriene i visumet for korttidsopphold C-3 i korte trekk.",
    related: ["keta-avslag", "oppholdets-lengde-korea", "vanlige-feil"],
    blocks: [
      {
        p: "K-ETA finnes bare for reisende som kan reise inn i Korea uten visum. I flere situasjoner henviser de offisielle K-ETA-sidene i stedet til et visum, som søkes via en koreansk ambassade eller et koreansk konsulat.",
      },
      { h2: "Når det i stedet kreves visum" },
      {
        ul: [
          "K-ETA er avslått – ifølge de ofte stilte spørsmålene søker du da visum ved nærmeste koreanske ambassade eller konsulat",
          "Du er omfattet av sperren for søknader (3 eller flere søknader innen 6 måneder) og må reise i denne perioden",
          "Du planlegger ansettelse, studier eller annen lønnet virksomhet",
          "Statsborgerskapet ditt er ikke unntatt fra visumplikten – hvem som kan søke K-ETA, avhenger av statsborgerskapet på passets dataside. For norske pass er det ikke tilfellet",
        ],
      },
      { h2: "Hvis du allerede har visum" },
      {
        p: "Den som har et gyldig koreansk visum, trenger ingen K-ETA. Ifølge de offisielle anvisningene avgjøres status og oppholdets lengde med et gyldig visum av dette visumet, uansett om du også har en K-ETA.",
      },
      { h2: "Kategoriene i visumet for korttidsopphold C-3" },
      {
        p: "I Korea Visa Portal gjelder «Short Term Visit» opphold på 90 dager eller kortere og er delt inn i følgende kategorier:",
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
        p: "Visa Navigator beskriver Short-Term General (C-3-1) som kategorien for besøk hos slektninger, vennskapelige idrettsarrangementer, deltakelse i eller besøk på arrangementer og møter, kultur og kunst, allmenn opplæring, kurs, religiøse seremonier, innsamling av vitenskapelig materiale og lignende formål. Lønnet virksomhet og ansettelse er ikke tillatt.",
      },
      {
        p: "Innehavere av et APEC Business Travel Card får ved innreise statusen Short-Term Business (C-3-4) og kan oppholde seg i opptil 90 dager.",
      },
      { h2: "Slik søker du" },
      {
        p: "Visa Navigator oppgir tre veier: søknad ved en koreansk utenriksstasjon, søknad om elektronisk visum og søknad om bekreftelse på visumutstedelse (Confirmation of Visa Issuance). Hvilken vei som er tilgjengelig, hvilke dokumenter som kreves, hva det koster og hvor lang tid det tar, avhenger av statsborgerskapet og av den ansvarlige ambassaden eller det ansvarlige konsulatet. Undersøk dette hos dem eller i Visa Navigator før du søker.",
      },
      {
        note: "Immigration Contact Center nås på nummer +82-1345. Norsk er ikke blant tjenestens språk; vi anbefaler at du bruker engelsk.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Trenger jeg K-ETA hvis jeg har koreansk visum?", a: "Nei. Ifølge de offisielle ofte stilte spørsmålene trenger innehavere av et gyldig koreansk visum ingen K-ETA." },
      { q: "Hvilke dokumenter kreves for et C-3-visum?", a: "Det avhenger av statsborgerskapet og av den ansvarlige koreanske ambassaden eller det ansvarlige konsulatet. Undersøk dette hos dem eller i Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-avslag",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA avslått – hva gjør jeg nå?",
    description:
      "Et avslag betyr ikke automatisk at du ikke kan reise, men veien via nettet er stengt. Hvilket neste steg som faktisk gjelder.",
    related: ["visum-c3-korttidsopphold", "vanlige-feil"],
    blocks: [
      {
        p: `De fleste søknader avgjøres innen ${DECISION}. Hvis svaret er et avslag, kan du i praksis ikke reise inn uten visum og må i stedet søke visum.`,
      },
      {
        note: `Med norsk pass er du unntatt fra K-ETA til og med ${EXEMPT_UNTIL}. Denne siden er relevant for deg hvis du har søkt frivillig eller søker med tanke på en reise fra 2028.`,
      },
      { h2: "Å søke på nytt hjelper sjelden" },
      {
        p: "Den som sender inn de samme opplysningene igjen, får normalt det samme utfallet. Hvis noe var oppgitt feil – et passnummer, en fødselsdato, et navn stavet annerledes enn i passet – er det verdt å rette det. Ellers går veien via en visumsøknad ved en koreansk utenriksstasjon.",
      },
      { h2: "Ikke reis for å prøve" },
      {
        p: "Flyselskapene kontrollerer statusen før ombordstigning. Den som kommer til flyplassen med et avslag i systemet, blir avvist allerede ved innsjekkingen, ikke først ved grensen.",
      },
      {
        note: "Et avslag er en avgjørelse om akkurat den søknaden, ikke et permanent forbud. En visumsøknad vurderes separat, ut fra egne dokumenter.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "transitt-via-korea",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Transitt via Korea: trengs K-ETA?",
    description:
      "Om K-ETA trengs ved en mellomlanding, avhenger av om du passerer innreisekontrollen eller ikke. Å bli i transittområdet og å reise inn i landet er to forskjellige ting.",
    related: ["ankomst-til-korea", "vasker-og-powerbanker", "flyplasser-korea"],
    blocks: [
      {
        p: "En mellomlanding på Incheon er en av de vanligste grunnene til dette spørsmålet, og svaret avhenger av én eneste ting: forlater du det internasjonale transittområdet?",
      },
      { h2: "Hvis du blir i transittområdet" },
      {
        p: "Den som blir i det internasjonale transittområdet og tar et videregående fly, reiser ikke inn i Korea. Derfor trengs ingen innreisetillatelse, fordi det ikke skjer noen innreise.",
      },
      { h2: "Hvis du forlater flyplassen" },
      {
        p: "Den som passerer innreisekontrollen – for å hente innsjekket bagasje, overnatte utenfor flyplassen eller besøke byen mellom to fly – reiser inn i landet. Da er det K-ETA eller et gjeldende unntak som teller, akkurat som ved en feriereise.",
      },
      { h2: "Ved lange mellomlandinger blir det mer komplisert" },
      {
        ul: [
          "Bagasje som ikke er sjekket inn til endelig bestemmelsessted, tvinger deg til å reise inn i landet",
          "En mellomlanding med overnatting på et hotell utenfor flyplassen er en innreise",
          "Et terminalbytte som krever at du passerer innreisekontrollen igjen, er en innreise",
        ],
      },
      {
        note: `Avklar dette før bestilling, ikke ved transittskranken. Med norsk pass trengs ingen K-ETA for en innreise til og med ${EXEMPT_UNTIL}. For senere reiser: hvis det er mulig at du forlater flyplassen, bør du søke i god tid og ha tillatelsen klar – den gjelder i ${F.validYears} år, så den er ikke bortkastet.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "grensekontroll-ved-ankomst",
    enSlug: "border-questions",
    added: ADDED,
    title: "Hva som skjer ved ankomst til Korea",
    description:
      "Innreisekontroll, karantene og toll er tre separate kontroller. Den som vet hva hver av dem spør etter, kommer gjennom på ti minutter i stedet for én time.",
    related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "medisiner-pa-reisen"],
    blocks: [
      {
        p: "Ankommende passasjerer passerer tre kontroller som tre forskjellige myndigheter har ansvaret for. De spør etter forskjellige ting, og skjemaene er separate.",
      },
      { h2: "1. Innreisekontroll" },
      {
        ul: [
          "Hvor lenge og hvor du skal oppholde deg",
          "Om du har billett for videre- eller returreise",
          "Formålet med besøket",
          "Fingeravtrykk og et ansiktsbilde for de fleste ankommende reisende",
        ],
      },
      {
        p: "Her fastsettes hvor lenge du kan bli. En gyldig K-ETA – eller et gjeldende unntak, som for øyeblikket for norske pass – bringer deg fram til denne skranken; den avgjør ikke utfallet.",
      },
      { h2: "2. Karantene" },
      {
        p: `Korea kontrollerer ankommende reisende for produkter av animalsk og vegetabilsk opprinnelse. Det er ingen formalitet: den som ikke deklarerer, risikerer etter ${QUARANTINE_LAW} en sanksjon på opptil ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Toll" },
      {
        p: `Alle reisende leverer en erklæring om sine personlige eiendeler. Varer over den tollfrie grensen på ${F.customsGoodsAllowance} skal deklareres.`,
      },
      { h2: "Hva du bør ha klart før landing" },
      {
        ul: [
          "Den fullstendige adressen til overnattingsstedet ditt i Korea",
          "Opplysningene om flyet for videre reise",
          "Et ærlig svar på spørsmålet om matvarer og planter i bagasjen",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Hvis du er usikker på om noe skal deklareres, deklarer det. Den som deklarerer noe som viser seg å være tillatt, risikerer ingen sanksjon.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "karantene-matvarer",
    enSlug: "quarantine",
    added: ADDED,
    title: "Karantene i Korea: kjøtt, planter og sanksjonen for manglende deklarering",
    description: `Den som ikke deklarerer produkter av animalsk eller vegetabilsk opprinnelse ved ankomst til Korea, risikerer en sanksjon på opptil ${QUARANTINE_MAX_FINE}.`,
    related: ["ankomst-til-korea", "medisiner-pa-reisen", "tollfrie-kvoter-korea"],
    blocks: [
      {
        p: "Korea har skjerpet grensekarantenen betydelig på grunn av afrikansk svinepest og andre dyresykdommer. Kjøttprodukter i bagasjen er en av måtene disse sykdommene spres på, og reglene håndheves ved ankomst.",
      },
      { h2: "Sanksjonen" },
      {
        p: `Den som ikke leverer erklæringen til karantenekontrollen, kan etter ${QUARANTINE_LAW} få en sanksjon på opptil ${QUARANTINE_MAX_FINE}. Sanksjonen gjelder den manglende deklareringen, ikke bare varer som viser seg å være forbudt.`,
      },
      { h2: "Hva som skal deklareres" },
      {
        ul: [
          "Kjøtt og kjøttprodukter av alle slag – også saltede, tørkede eller hermetiserte",
          "Meieriprodukter og egg",
          "Fersk frukt, grønnsaker, frø og nøtter",
          "Planter, jord og gjenstander det sitter jord på",
          "Levende dyr og alt som har vært brukt sammen med dyr",
        ],
      },
      { h2: "Hva reisende tror er ufarlig – men ikke er det" },
      {
        ul: [
          "Spekemat eller tørket kjøtt kjøpt på avreiseflyplassen",
          "Hjemmelaget mat som familien har pakket ned",
          "Tørket kjøtt i pakker med nudler",
          "Frukt tatt med fra flyet",
        ],
      },
      { h2: "Regelen som holder deg på den sikre siden" },
      {
        p: "Å deklarere koster ingenting. Hvis varen er tillatt, får du beholde den; hvis ikke, tas den hånd om, og saken er avsluttet. Sanksjonen gjelder den manglende deklareringen – å tie er altså aldri det beste valget.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "tollfrie-kvoter-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Tollfrie kvoter ved innreise til Korea",
    description: `Den generelle tollfrie grensen er ${F.customsGoodsAllowance}, med egne grenser for alkohol, tobakk og parfyme. Under ${F.customsAgeMin} år gjelder ingen tollfrie kvoter for alkohol og tobakk.`,
    related: ["ankomst-til-korea", "penger-og-tips", "momsrefusjon-korea", "royking-vape-alkohol"],
    blocks: [
      {
        p: "Toll og karantene er forskjellige ting. Karantenekontrollen spør om en vare utgjør en helserisiko; tollen spør om det skal betales toll. Begge deklareres ved ankomst, og den som har passert den ene kontrollen, er ikke ferdig med den andre.",
      },
      { h2: "De tollfrie kvotene" },
      {
        ul: [
          `Varer generelt: samlet ${F.customsGoodsAllowance} i verdi for avgiftspliktige varer`,
          `Alkohol: opptil ${F.customsAlcoholLitres} liter samlet og ${F.customsAlcoholValue}, beregnet separat fra den generelle grensen`,
          `Tobakk: ${F.customsCigarettes} sigaretter`,
          `Parfyme: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Aldersgrense" },
      {
        p: `Reisende under ${F.customsAgeMin} år – beregnet ut fra fødselsåret, ikke fødselsdagen – omfattes ikke av de tollfrie kvotene for alkohol og tobakk. Det er her familier gjør feil når de regner med å kunne bruke også en tenårings tollfrie kvote.`,
      },
      { h2: "Hvis du overskrider grensen" },
      {
        p: "Deklarer det. Toll og avgifter beregnes av overskuddet. Å ikke deklarere varer over den tollfrie grensen er et eget problem, uavhengig av tollen – og dyrere.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Også taxfree-kjøp gjort under reisen til Korea regnes med i den tollfrie kvoten. At kjøpet gjøres i flyplassens sikkerhetsområde, unntar dem ikke.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "utreise-og-gjeninnreise",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Forlate Korea og reise inn igjen – med samme K-ETA",
    description: `En K-ETA gjelder i ${F.validYears} år for flere innreiser; du trenger ikke å søke på nytt før hver reise. Ved hver innreise fastsettes oppholdets lengde likevel på nytt.`,
    related: ["ankomst-til-korea", "momsrefusjon-korea", "vasker-og-powerbanker"],
    blocks: [
      {
        p: `En K-ETA gjelder i ${F.validYears} år og for flere innreiser. Korte turer ut av Korea og tilbake krever altså ingen ny søknad. Hver innreise vurderes likevel for seg, og grensemyndigheten fastsetter hver gang på nytt hvor lenge du kan bli.`,
      },
      {
        note: `Med norsk pass trengs overhodet ingen K-ETA for slike reiser til og med ${EXEMPT_UNTIL}. Kontroller situasjonen din før du betaler noe.`,
      },
      { h2: "Hva som ikke nullstilles" },
      {
        ul: [
          "Selve visumfriheten – en ordning på 30 dager blir ikke til et varig opphold gjennom gjentatte innreiser",
          "K-ETA-ens gyldighet – den opphører uansett på den opprinnelige datoen",
          "Registreringen av hvordan du har brukt den hittil",
        ],
      },
      { h2: "Gjentatte besøk blir lagt merke til" },
      {
        p: "Som de fleste land ser Korea på visumfri innreise som innreise i besøksøyemed. Den som reiser ut noen dager og kommer tilbake hver gang oppholdstiden holder på å løpe ut, er synlig i systemet, og grensemyndigheten kan nekte innreise selv med en gyldig K-ETA.",
      },
      { h2: "Hva du bør ha klart ved gjeninnreise" },
      {
        ul: [
          "En billett for videre- eller returreise",
          "Adressen til overnattingsstedet ditt i Korea",
          "Noe som viser at du kommer til å reise hjem: arbeid, studier, familie",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "reisetillatelser-sammenlignet",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Hvilken reisetillatelse trengs? NZeTA, eVisitor, K-ETA, ESTA og de andre sammenlignet",
    description:
      "Lignende navn, svært ulike regler. Hvilken ordning som gjelder for hvilket reisemål, hva den koster, og hvilke feil forvekslingen fører til.",
    related: ["keta-pris", "oppholdets-lengde-korea", "offisiell-keta-nettside"],
    blocks: [
      {
        p: "Elektroniske reisetillatelser ser ut til å være utbyttbare. Det er de ikke. Hvert land har sin egen ordning, med sin egen liste over land som kan søke, sin egen pris og sitt eget syn på hva dokumentet er – noen er visum, andre uttrykkelig ikke.",
      },
      {
        p: `Denne siden rydder opp i hva som er hva. For Sør-Korea gjelder K-ETA, som koster ${F.fee}.`,
      },
      {
        note: "Én regel gjelder overalt: søknaden gjøres på den aktuelle regjeringens nettsted, og ingen formidler kan framskynde en avgjørelse. Nettsteder som tar et mangedobbelt av det offisielle gebyret, fyller ut det samme skjemaet for deg.",
      },
      { h2: "Sør-Korea – K-ETA" },
      {
        p: `Koster ${F.fee} og gjelder i ${F.validYears} år. Mange statsborgerskap er midlertidig unntatt til og med ${EXEMPT_UNTIL} – for øyeblikket blant annet Norge. Kontroller derfor før en søknad om den virkelig er nødvendig. Oppholdets lengde bestemmes av avtalen om visumfrihet for ditt statsborgerskap, ikke av K-ETA selv – vanligvis ${STAY_RANGE}; for norske pass ${STAY_NORWAY}.`,
      },
      { h2: "New Zealand – NZeTA" },
      {
        p: "En forhåndstillatelse for visumfrie pass, ikke et visum. Kostnaden består av to deler: et søknadsgebyr og en separat avgift til naturvern og turisme. Derfor varierer totalbeløpene avhengig av kilde.",
      },
      { h2: "Australia – eVisitor eller ETA" },
      {
        p: "Australia bruker to ordninger avhengig av pass. eVisitor (subclass 651) er et visum og er gratis. ETA (subclass 601) er det gebyrbelagte alternativet og søkes i den offisielle appen.",
      },
      { h2: "Storbritannia – ETA" },
      {
        p: "Gjelder for besøk på opptil 6 måneder i Storbritannia, på Jersey, Guernsey og Isle of Man. GOV.UK oppgir en kostnad på 20 £. Søknaden gjøres via den offisielle tjenesten.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "USA – ESTA, og Canada – eTA" },
      {
        p: "Begge har lignende ordninger for visumfrie reisende. Vi oppgir ikke gebyrene deres her, fordi vi da siden ble skrevet, ikke kunne bekrefte de gjeldende beløpene i offisielle kilder – en utdatert pris er verre enn ingen pris. Kontroller direkte på de offisielle nettstedene, og bare der.",
      },
      {
        ul: [
          "USA: esta.cbp.dhs.gov",
          "Canada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Feilene som virkelig koster penger" },
      {
        ul: [
          "Å tro at én tillatelse dekker en reise til flere land. Hvert reisemål må vurderes for seg, også en mellomlanding der du forlater flyplassen.",
          "Å tro at det er et visum. Noen er det, andre ikke – og forskjellen avgjør hva du kan gjøre på stedet.",
          "Å tro at prisen er det eneste som gjelder. Flere ordninger tar et tilleggsgebyr eller krever ulike beløp avhengig av søknadskanal.",
          "Å søke via en gebyrbelagt formidler i den tro at det går raskere. Det er det samme skjemaet og den samme avgjørelsen.",
        ],
      },
      { h2: "Kontroller passet ditt, ikke et sammendrag" },
      {
        p: "Listene over land som kan søke, endres, og den som har to pass, får ofte to forskjellige svar. Hver av de nevnte ordningene tilbyr en offisiell kontroll. Bruk den for det passet du faktisk reiser med.",
      },
    ],
  },
];
