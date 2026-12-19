import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * Svensk version av tilläggsämnena (struktur = de-guides.ts, källa = data/pages.ts per enSlug).
 * ⚠️ Siffror kommer från F (data/facts.ts). Skriv dem inte direkt i texten.
 * ⚠️ Läsare = svenskt pass = UNDANTAGET från K-ETA till och med den 31 december 2027
 *    (officiellt K-ETA-meddelande den 23 november 2026, F.exemptionExtensionNoticeUrl).
 *    Skriv inte om till ”ansök nu”. En ansökan under undantaget är frivillig
 *    (avgiften betalas; fördelen enligt meddelandet = inget ankomstkort).
 *    Sverige finns på listan över undantagna länder som Koreas ambassad har publicerat (F.exemptionListUrl);
 *    den slutliga kontrollen är fortfarande popup-meddelandet när passet skannas på k-eta.go.kr.
 */

/** Lokaliserade skrivningar. ⚠️ Värdena motsvarar FACTS (lägg inte till andra uppgifter). */
const EXEMPT_UNTIL = "31 december 2027"; // = F.exemptionUntilExtended
const DECISION = "72 timmar"; // = F.decisionTypical
const USD_APPROX = "cirka 7–8 amerikanska dollar"; // = F.feeUsdApprox
const STAY_RANGE = "30 till 90 dagar"; // = F.stayRange
const STAY_SWEDEN = "90 dagar"; // = F.stayByCountry.sweden
const QUARANTINE_MAX_FINE = "5 miljoner won (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `lagen om förebyggande av smittsamma djursjukdomar (${F.quarantineLaw})`;

/** Datum för kontroll mot officiella webbplatser (= NEW_CHECKED på de engelska sidorna) */
const CHECKED = "15 november 2026";
/** Sidor som anger datumet för det förlängda undantaget */
const CHECKED_EXEMPT = "19 december 2026";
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

export const svGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "vad-ar-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    title: "Vad är K-ETA? Koreas resetillstånd kort förklarat",
    description:
      "K-ETA är Sydkoreas elektroniska resetillstånd för viseringsfria resenärer: vad det är, vem det gäller och varför svenska medborgare inte behöver det i dag.",
    related: ["ankomst-till-korea", "behover-jag-keta", "vistelsens-langd-korea"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) är ett tillstånd på nätet som viseringsfria resenärer normalt skaffar före flygningen till Sydkorea. Det kostar ${F.fee} (${USD_APPROX}) och gäller i ${F.validYears} år.`,
      },
      { h2: "Kontrollera undantaget innan du ansöker" },
      {
        p: `Det är här de flesta guider går fel. Sydkorea har tillfälligt upphävt kravet på K-ETA för ett antal länder och regioner till och med den ${EXEMPT_UNTIL}, och Sverige är ett av dem. Om ditt medborgarskap är undantaget behöver du ingen K-ETA. Det går ändå att ansöka frivilligt – det officiella meddelandet anger som fördel att du då inte behöver fylla i något ankomstkort – men i så fall betalar du avgiften.`,
      },
      {
        note: `Det officiella meddelandet om förlängningen räknar inte upp de undantagna länderna; listan har publicerats av Republiken Koreas ambassad och omfattar Sverige. Den avgörande kontrollen är fortfarande det popup-meddelande som undantagna resenärer får när de skannar passets datasida i ansökan på ${F.officialHost}. Kontrollera ditt pass på det sättet innan du gör något annat.`,
      },
      { h2: "Det är inte en visering" },
      {
        p: "K-ETA ger ingen rätt till inresa. Det bekräftar att du får gå ombord. Vid ankomsten är det fortfarande gränsmyndigheten som beslutar om inresan, och den kan neka den.",
      },
      { h2: "Det avgör inte hur länge du får stanna" },
      {
        p: `Hur länge du får stanna följer av avtalet om viseringsfrihet mellan Korea och ditt land – vanligen ${STAY_RANGE}; för svenska pass anger den officiella webbplatsen ${STAY_SWEDEN}. Två resenärer på samma flyg med samma K-ETA kan få olika lång tillåten vistelse.`,
      },
      { source: { label: "K-ETA — Eligible countries and allowed period of stay", url: F.stayByCountryUrl } },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "behover-jag-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    title: "Behöver jag K-ETA? Så kontrollerar du om du är undantagen",
    description:
      "Många länder är tillfälligt undantagna från K-ETA till och med den 31 december 2027, däribland Sverige. Så kontrollerar du ditt pass och vad som gäller för den som inte är undantagen.",
    related: ["ankomstkort-och-e-gates", "resa-med-barn", "keta-undantag-2027"],
    blocks: [
      {
        p: `Innan du lägger ut pengar behöver en fråga vara utredd: är ditt pass undantaget just nu? Undantaget gäller till och med den ${EXEMPT_UNTIL} och beror på medborgarskapet – inte på var du bor eller vilket flygbolag du reser med. För svenska pass gäller det för närvarande: från den 1 januari 2028 väntas K-ETA bli obligatoriskt igen, om undantaget inte förlängs ytterligare.`,
      },
      { h2: "Så kontrollerar du det" },
      {
        ul: [
          `Påbörja ansökan på den officiella webbplatsen (${F.officialHost}) eller i K-ETA-appen. Enligt det officiella meddelandet får undantagna resenärer ett popup-meddelande när de skannar passets datasida.`,
          "Det är passet du faktiskt reser med som räknas – inte ett eventuellt annat medborgarskap.",
          "Den som är undantagen behöver varken ansöka eller betala. Det går ändå att ansöka för att slippa ankomstkortet; då betalar du avgiften.",
          "Den som inte är undantagen måste slutföra ansökan före avresan.",
        ],
      },
      { h2: "Listan över undantagna länder" },
      {
        p: "Undantaget har förlängts och ändrats mer än en gång, och antalet länder anges olika i olika medier. Meddelandet om förlängningen den 23 november 2026 räknar inte upp länderna: det gäller de länder som för närvarande är undantagna. Listan har publicerats av Republiken Koreas ambassad, och Sverige finns med på den. Siffran 67, som förekommer i vissa artiklar, är enligt de officiella vanliga frågorna antalet viseringsfria länder och regioner som K-ETA gäller för, inte antalet undantagna länder. En lista som har kopierats in i en guide kan bli inaktuell utan att någon märker det: den slutliga kontrollen är popup-meddelandet i den officiella ansökan.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "Undantagen betyder inte att du inte behöver förbereda något" },
      {
        p: "Även utan K-ETA behöver du ett giltigt pass för resan, en biljett för vidare- eller återresa och en adress i Korea för ankomstkortet. Vissa resenärer ombeds dessutom att lämna en inresedeklaration.",
      },
      {
        note: "Den som reser med visering (arbete, studier, längre vistelse) berörs inte av K-ETA. Det finns bara för viseringsfri inresa.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "pass-och-uppgifter",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "K-ETA är knutet till ett pass",
    description:
      "K-ETA är kopplat till det pass som ansökan gjordes med. Ett nytt pass gör att det upphör i förtid, och uppgifter som inte stämmer stoppar dig vid incheckningen.",
    related: ["ankomst-till-korea", "ankomstkort-och-e-gates", "vanliga-misstag"],
    blocks: [
      {
        p: `Ett K-ETA gäller i ${F.validYears} år, men med ett villkor som många förbiser: det är knutet till det pass som ansökan gjordes med. Om passet byts ut kan tillståndet inte längre användas, även om de ${F.validYears} åren ännu inte har gått.`,
      },
      { h2: "När en ny ansökan behövs" },
      {
        ul: [
          "Passet har förnyats eller bytts ut",
          "Passet har utfärdats på nytt efter förlust eller skada",
          "Du reser med ett annat medborgarskap",
        ],
      },
      { h2: "Fyll i uppgifterna exakt som de står tryckta" },
      {
        ul: [
          "Namnet som i den maskinläsbara zonen, inte som du brukar skriva det",
          "Passnumret tecken för tecken – 0 och O, 1 och I",
          "Det medborgarskap som anges i passet, inte bosättningslandet",
          "Ett foto som uppfyller kraven",
        ],
      },
      { h2: "Bara en officiell kanal" },
      {
        p: `Ansökan görs endast på ${F.officialHost}. Avgiften är ${F.fee}. Webbplatser som tar mer betalt är tredje parter som lägger på en egen avgift – och att lämna ut ditt passnummer någon annanstans är en risk du inte behöver ta.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Kontrollera före varje ansökan om ditt medborgarskap för närvarande är undantaget: för svenska pass gäller undantaget till och med den ${EXEMPT_UNTIL}. En ansökan under undantaget är frivillig: avgiften ska betalas och återbetalas inte, och fördelen enligt det officiella meddelandet är att du inte behöver fylla i något ankomstkort.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-undantagen-vad-gora",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    title: `Undantagen från K-ETA till och med den ${EXEMPT_UNTIL}: vad det innebär`,
    description:
      "Många medborgarskap, däribland det svenska, behöver i dag inget K-ETA. En ansökan är frivillig och kostar avgiften. Detta gäller ändå.",
    related: ["ankomst-till-korea", "ankomstkort-och-e-gates", "keta-undantag-2027"],
    blocks: [
      {
        p: `Ett stort antal länder är tillfälligt undantagna från kravet på K-ETA till och med den ${EXEMPT_UNTIL}, och Sverige är ett av dem. Om ditt medborgarskap är undantaget behöver du inte ansöka. Du kan ändå göra det: enligt det officiella meddelandet kan undantagna resenärer som vill ta del av fördelarna med ett K-ETA – till exempel att slippa fylla i ankomstkortet – ansöka; i så fall betalar de avgiften.`,
      },
      { h2: "Kontrollera först, betala sedan" },
      {
        p: "Det officiella meddelandet om förlängningen den 23 november 2026 räknar inte upp de undantagna länderna och regionerna: förlängningen gäller dem som för närvarande är undantagna, och undantagna resenärer får ett popup-meddelande när de skannar passets datasida i ansökan. Listan har publicerats av Republiken Koreas ambassad och omfattar Sverige. Medierna har angett olika antal undantagna länder. Siffran 67, som förekommer i vissa artiklar, är enligt de officiella vanliga frågorna antalet viseringsfria länder och regioner som K-ETA gäller för – inte antalet undantagna länder. Lita inte på en siffra i en artikel, utan kontrollera ditt pass i den officiella ansökan.",
      },
      { h2: "Om du är undantagen och ändå ansöker" },
      {
        ul: [
          `Du betalar ${F.fee} för något som inte behövs`,
          "Ingen återbetalning görs",
          "Fördelen enligt det officiella meddelandet: du behöver inte fylla i något ankomstkort",
          "Ett redan utfärdat K-ETA gäller fram till sitt utgångsdatum",
        ],
      },
      { h2: "Detta gäller ändå under undantaget" },
      {
        ul: [
          `Den vistelsetid som ditt lands avtal om viseringsfrihet medger (för svenska pass ${STAY_SWEDEN})`,
          "Deklarationen till karantänkontrollen och de tillhörande sanktionerna",
          "De tullfria mängderna",
          "Gränsmyndighetens kontroll vid ankomsten",
        ],
      },
      {
        p: "Undantaget besparar dig alltså ett steg före avresan. Det ändrar ingenting av det som sker efter landningen.",
      },
      { h2: "När undantaget upphör" },
      {
        p: `Undantaget gäller för närvarande till och med den ${EXEMPT_UNTIL}. Om det inte förlängs igen behöver resenärer från dessa länder ett K-ETA igen från den 1 januari 2028. Kontrollera den officiella portalen strax före resdatumet i stället för att utgå från hur det var vid din senaste resa.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_FAQ },
      {
        note: "Mest pengar förlorar man på K-ETA inte genom avgiften, utan genom att betala en förmedlande webbplats för en ansökan som inte ens hade behövts.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "nar-undantaget-upphor",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    title: `Vad händer när undantaget upphör den ${EXEMPT_UNTIL}?`,
    description: `Många medborgarskap, även det svenska, är undantagna från K-ETA till och med den ${EXEMPT_UNTIL}. Vad det innebär för resor runt det datumet.`,
    related: ["keta-nyheter", "keta-undantagen-vad-gora", "keta-undantag-2027"],
    blocks: [
      {
        p: `Det nuvarande undantaget är tillfälligt: genom meddelandet den 23 november 2026 förlängdes det med ytterligare ett år, och det aviserade slutdatumet är den ${EXEMPT_UNTIL}. Sverige finns bland de undantagna länderna. Om din resa infaller nära det datumet bör du planera utifrån att kravet återinförs från den 1 januari 2028, inte utifrån att undantaget förlängs igen.`,
      },
      { h2: "Vilket datum som räknas" },
      {
        p: "Det är dagen då du anländer till Korea som räknas – inte bokningsdagen eller dagen då du reser från Sverige. Ett flyg som landar efter att undantaget har upphört kräver tillstånd, även om det lyfte före.",
      },
      { h2: "Om resan sträcker sig över slutdatumet" },
      {
        ul: [
          `Om ankomsten ligger nära slutdatumet bör du ansöka ändå. K-ETA gäller i ${F.validYears} år, så en onödig ansökan är ingen förlust. Vid ankomst i god tid före slutdatumet behövs det inte med svenskt pass.`,
          "Räkna inte med att flygbolaget informerar dig. Kontrollen görs på avresedagen – för sent för att rätta till något.",
          "Kontrollera den officiella portalen strax före resan: förlängningar och ändringar meddelas där först.",
        ],
      },
      {
        note: "Undantaget har ändrats flera gånger. Meddelandet om förlängningen räknar inte upp länderna; listan som Republiken Koreas ambassad har publicerat omfattar Sverige, men den avgörande kontrollen är popup-meddelandet som visas när passets datasida skannas i den officiella ansökan. Se varje lista du läser någon annanstans – även sammanfattningar som denna – som en hänvisning till den officiella sidan, inte som en ersättning för den.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "vanliga-misstag",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Vanliga misstag i K-ETA-ansökan – och vad de officiella vanliga frågorna säger",
    description:
      "Inga rättelser efter inskickad ansökan, nytt pass innebär nytt K-ETA, ändrade reseuppgifter ska uppdateras: de misstag som de officiella K-ETA-sidorna varnar för.",
    related: ["ansoka-om-keta", "keta-giltighet", "keta-avslag", "keta-dokument"],
    blocks: [
      {
        p: "Den officiella K-ETA-webbplatsen publicerar ingen lista över de vanligaste misstagen, och K-ETA Center meddelar inte sökande det exakta skälet till ett avslag, eftersom kriterierna är sekretessbelagda. Däremot publiceras utförliga vanliga frågor och ett antal meddelanden. För var och en av punkterna nedan varnar dessa officiella sidor uttryckligen.",
      },
      {
        note: `Med svenskt pass behövs inget K-ETA till och med den ${EXEMPT_UNTIL}. Den här sidan riktar sig till den som ansöker frivilligt (till exempel för att slippa ankomstkortet) eller planerar en resa från den 1 januari 2028, om undantaget inte förlängs.`,
      },
      { h2: "1. Räkna med att kunna rätta uppgifter efter inskickad ansökan" },
      {
        p: "Före inskickandet kan alla uppgifter rättas. Efteråt går det inte. Enligt de officiella vanliga frågorna kan passuppgifterna (personuppgifterna) inte ändras efter inskickandet, oavsett utfall; en ny ansökan med korrekta uppgifter måste göras. Den avgift som redan har betalats återbetalas inte, oavsett utfall.",
      },
      { h2: "2. Tro att ett tillstånd med felaktiga uppgifter är giltigt" },
      {
        p: "Om uppgifterna i ett utfärdat K-ETA inte stämmer med passet – passnummer, medborgarskap, födelsedatum osv. – kan det hända att du inte får gå ombord på flyget eller fartyget till Korea, eller att du nekas inresa. Den officiella rekommendationen: kontrollera att allt är korrekt före betalningen.",
      },
      { h2: "3. Skriva namnet som du brukar skriva det" },
      {
        ul: [
          "Namn ska anges med latinska (engelska) bokstäver; specialtecken som bindestreck (-) kan inte anges",
          "Enligt de vanliga frågorna används den första raden i den maskinläsbara zonen (MRZ) längst ned på passets datasida",
          "Om passet inte skiljer mellan efternamn och förnamn får det fullständiga namnet anges exakt som det står i MRZ",
          "Om passet bara anger födelseåret (till exempel 1999-XX-XX) anges 1999-00-00",
        ],
      },
      { h2: "4. Resa med ett annat pass" },
      {
        p: "Passet på boardingkortet, passet du reser in i Korea med och passet som anges i K-ETA-tillståndet måste vara samma. Om du får ett nytt pass – på grund av namnbyte, förlust eller förnyelse – behövs en ny ansökan, även om det fanns ett tillstånd för det gamla passet. En ny ansökan behövs också om medborgarskap, namn, kön, födelsedatum, passnummer, passets utgångsdatum, uppgifter om smittsamma sjukdomar eller brottsregister ändras. Ett byte av yrke kräver ingen ny ansökan.",
      },
      { h2: "5. Inte uppdatera reseuppgifterna" },
      {
        p: "Om syftet med inresan, vistelseadressen, kontaktuppgifterna, planerat ankomst- eller avresedatum eller medresenärerna ändras efter att tillståndet har beviljats ska de enligt de officiella anvisningarna uppdateras på sidan [Update Travel Information] på K-ETA-webbplatsen. Annars riskerar du att nekas inresa eller andra nackdelar.",
      },
      { h2: "6. Ansöka för sent" },
      {
        ul: [
          "En ansökan som görs först efter ombordstigningen eller när du redan är i Korea kan leda till att K-ETA avslås eller till inreseinskränkningar",
          "Ett K-ETA-meddelande rekommenderar att ansöka 1 till 2 månader före planerat inresedatum",
          `Handläggningen tar normalt upp till ${DECISION} och kan ta längre tid om många ansökningar kommer in`,
          "Ansökningarna behandlas i den ordning de kommer in – det finns inget snabbförfarande",
          "Ett ansökningsformulär som har sparats som utkast raderas automatiskt om det inte öppnas igen inom 7 dagar",
        ],
      },
      { h2: "7. Ansöka på nytt flera gånger efter ett avslag" },
      {
        p: "Den som gör 3 eller fler ansökningar inom 6 månader kan göra en ny ansökan först 6 månader efter den dag då utfallet av den första meddelades. Detta gäller inte en ny ansökan som görs för att personuppgifter – passnummer, namn, födelsedatum, kön, medborgarskap, foto osv. – hade angetts felaktigt. Om du måste resa under spärrtiden hänvisar det officiella meddelandet till en viseringsansökan hos en koreansk ambassad eller ett koreanskt konsulat.",
      },
      { h2: "8. Ett foto som inte uppfyller kraven" },
      {
        ul: [
          "I färg, i JPG-format, högst 20 MB",
          "Inga accessoarer som hatt, halsduk eller solglasögon",
          "Hela ansiktet, rakt framifrån, cirka 75 % av bilden, ögonen öppna och riktade rakt mot kameran",
          "Religiös klädsel är tillåten, men ansiktet ska synas tydligt från pannan till hakan",
        ],
      },
      { h2: "9. En e-postadress dit beskedet kanske inte kommer fram" },
      {
        p: "Ett K-ETA-meddelande upplyser om förseningar i mottagandet av e-post för Gmail-användare och ber om att en annan adress används. Där tillkommer att amerikanska tjänster som outlook.com och hotmail.com kan ha samma förseningar.",
      },
      { h2: "10. En betalning som inte går igenom" },
      {
        p: "Om ett 3DS-fel (autentisering av kortinnehavaren) visas ska du enligt de vanliga frågorna vända dig till kortutgivaren. På avgiftssidan anges att betalningen kan misslyckas om kortet är spärrat för betalningar utomlands.",
      },
      { h2: "11. Tro att bosättningslandet avgör behörigheten" },
      {
        p: "Det är medborgarskapet på passets datasida som räknas. Bosättningsland, avreseort, en visering till ett tredje land och vaccinationsstatus spelar ingen roll.",
      },
      { h2: "Två saker som inte är formella misstag" },
      {
        ul: [
          "Oriktiga uppgifter: en ansökan med oriktiga uppgifter kan avslås eller återkallas när som helst, även efter beviljandet, och du riskerar sanktioner eller inreseinskränkningar",
          "Att använda K-ETA för arbete eller studier: anställning, studier och annan avlönad verksamhet kräver en visering som utfärdas av en koreansk ambassad eller ett koreanskt konsulat",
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
      { q: "Kan jag rätta mitt K-ETA efter att ansökan har skickats in?", a: "Nej. Uppgifterna kan bara rättas före inskickandet. Om passuppgifterna är felaktiga ska en ny ansökan med korrekta uppgifter göras enligt de officiella vanliga frågorna." },
      { q: "Behöver jag ett nytt K-ETA om jag byter arbete?", a: "Nej. Enligt de officiella vanliga frågorna kräver ett byte av yrke ingen ny ansökan. Ett nytt pass, ett nytt namn eller ett annat medborgarskap gör det däremot." },
      { q: "Varför avslogs mitt K-ETA?", a: "K-ETA Center meddelar inte det exakta skälet, eftersom kriterierna är sekretessbelagda. Om du vill resa in i Korea hänvisar de vanliga frågorna till en viseringsansökan hos en koreansk ambassad eller ett koreanskt konsulat." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "officiella-keta-appen",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Den officiella K-ETA-appen: var du laddar ned den och vad du kan göra i den",
    description:
      "Ansökan görs endast på k-eta.go.kr eller i den officiella K-ETA-appen från Koreas justitieministerium. Vad appen gör det möjligt att göra – och vad den inte ändrar.",
    related: ["officiella-keta-webbplatsen", "ansoka-om-keta", "keta-status", "vanliga-misstag"],
    blocks: [
      {
        p: "Enligt den officiella K-ETA-webbplatsen kan ansökan bara göras på www.k-eta.go.kr eller i mobilappen K-ETA. Appen är en andra väg in i samma system, inte en separat tjänst.",
      },
      {
        note: `Med svenskt pass behövs inget K-ETA till och med den ${EXEMPT_UNTIL}. Om du ändå påbörjar en ansökan visar ett popup-meddelande enligt det officiella meddelandet att du är undantagen när du skannar passets datasida. En frivillig ansökan är fortfarande möjlig; då betalar du avgiften.`,
      },
      { h2: "Var du laddar ned appen" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Sök efter ”K-ETA”",
          "På Google Play anges utvecklaren som 법무부 (justitieministeriet), i App Store är leverantören Ministry of Justice",
          "Beskrivningen i butiken presenterar den som Republiken Koreas regerings officiella app och anger www.k-eta.go.kr som officiell webbplats",
          `Nedladdningen är gratis. K-ETA-avgiften på ${F.fee} per person betalas i ansökan`,
        ],
      },
      {
        note: "Kontrollera leverantörens namn före installationen. Den officiella appen ges ut av Koreas justitieministerium.",
      },
      { h2: "Vad appen förenklar" },
      {
        p: "På webbplatsen måste ansiktsfotot och bilden av passets datasida laddas upp var för sig i JPG-format under 20 MB. Enligt de officiella vanliga frågorna anpassas filens mått och storlek automatiskt i appen.",
      },
      { h2: "Vad du mer kan göra i appen" },
      {
        ul: [
          "Se beskedet under [K-ETA Application Results]",
          "Ändra reseuppgifterna under [Update Travel Information] på fliken [Application Results]",
          "Kontrollera ärendets status – enligt de vanliga frågorna på webbplatsen eller i appen",
        ],
      },
      { h2: "Om något inte fungerar" },
      {
        ul: [
          "Betalningsfel i datorns webbläsare: ett officiellt meddelande rekommenderar att försöka igen med K-ETA-appen eller den mobila webbplatsen på en mobil enhet",
          "Fel i appen: enligt ett officiellt meddelande ska K-ETA-appen avinstalleras och installeras på nytt",
          "Ett 3DS-fel (autentisering av kortinnehavaren): enligt de vanliga frågorna ska du vända dig till kortutgivaren",
        ],
      },
      { h2: "Vad appen inte ändrar" },
      {
        ul: [
          `Ansökningsavgiften är ${F.fee} per person (${USD_APPROX}); en avgift för betalningen på nätet kan tillkomma, normalt omkring 3 %. De officiella sidorna anger inget annat pris för appen`,
          `Handläggningen tar normalt upp till ${DECISION}, och det finns inget snabbförfarande för någon ansökan`,
          `Ett utfärdat K-ETA gäller i ${F.validYears} år – oberoende av vilken kanal ansökan gjordes i`,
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
      { q: "Är K-ETA-appen gratis?", a: `Nedladdningen är gratis. Ansökningsavgiften för K-ETA på ${F.fee} per person betalas när ansökan görs.` },
      { q: "Går det snabbare med appen än på webbplatsen?", a: "Det anges inte på de officiella sidorna. Ansökningarna behandlas i den ordning de kommer in, och det finns inget snabbförfarande." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "officiella-keta-webbplatsen",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Den officiella K-ETA-webbplatsen – och hur du känner igen den",
    description: `Ansök endast på www.k-eta.go.kr eller i den officiella K-ETA-appen. Korea har inte anlitat någon förmedlare. Avgiften: ${F.fee} per person.`,
    related: ["officiella-keta-appen", "keta-kostnad", "ansoka-om-keta", "ankomstkort-och-e-gates"],
    blocks: [
      {
        p: "Det finns två officiella kanaler för ansökan: webbplatsen www.k-eta.go.kr och mobilappen K-ETA. Den officiella webbplatsen varnar för förmedlare som ser likadana ut och för nätfiskewebbplatser som tar ut höga avgifter under förevändning av en K-ETA-ansökan eller ett snabbförfarande.",
      },
      { h2: "Det finns inga auktoriserade förmedlare" },
      {
        p: "Enligt ett K-ETA-meddelande har Republiken Koreas regering inte överlåtit K-ETA-ansökningstjänsten till någon förmedlare, och inofficiella webbplatser som tar ut en högre avgift har upptäckts. Korea Immigration Service upprepade varningen i augusti 2025: ingen förmedlare har anlitats, och ansökningar ska göras via den officiella webbplatsen eller K-ETA-appen.",
      },
      { h2: "Vad den officiella webbplatsen tar betalt" },
      {
        ul: [
          `${F.fee} per person (${USD_APPROX})`,
          "En avgift för betalningen på nätet kan tillkomma – normalt omkring 3 %",
          "När avgiften väl är betald återbetalas den inte, oavsett utfall",
          "Godkända kort: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay och Alipay+",
          "För ansökningar som gjorts efter kl. 9.00 (koreansk tid) den 3 juli 2023 skickas ett kvitto automatiskt till den sökandes e-postadress",
        ],
      },
      { h2: "Hur lång tid det tar" },
      {
        p: `Enligt den officiella webbplatsen tar handläggningen normalt upp till ${DECISION} och kan ta längre tid om ett oväntat stort antal ansökningar kommer in. Ansökningarna behandlas i den ordning de kommer in; det finns inget snabbförfarande.`,
      },
      { h2: "Vem som driver webbplatsen och hur du kontaktar den" },
      {
        ul: [
          "Webbplatsen drivs av Korea Electronic Travel Authorization (K-ETA) Center vid Republiken Koreas justitieministerium",
          "K-ETA Center erbjuder i princip ingen service per telefon eller vid personligt besök. Frågor skickas via [Ask Us], på koreanska, engelska, thailändska eller ryska",
          "Ansökningsformuläret och de viktigaste meddelandena finns på 10 språk, men fälten i ansökan accepterar bara engelska",
          "På webbplatsen kan icke-registrerade användare ta med upp till 9 andra personer i en ansökan, registrerade upp till 1 000",
        ],
      },
      { h2: "e-Arrival card har en egen officiell webbplats" },
      {
        p: "Korea Immigration Service varnar för falska webbplatser för e-Arrival card. Den enda officiella webbplatsen är www.e-arrivalcard.go.kr; varje webbplats som begär betalningsuppgifter för detta ändamål är inte en officiell tjänst. För dig som reser med svenskt pass är det för närvarande den viktigaste adressen: så länge du är undantagen från K-ETA och inte har ansökt om det fyller du i ett ankomstkort – på nätet på den här webbplatsen eller på papper.",
      },
      {
        note: `Den här guiden är oberoende och är inte en officiell webbplats. Vi tar inte emot ansökningar eller betalningar. Ansök endast på ${F.officialHost} eller i K-ETA-appen.`,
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
      { q: "Finns det en officiellt auktoriserad K-ETA-förmedlare?", a: "Nej. Den koreanska regeringen uppger att den inte har anlitat någon förmedlare för K-ETA-ansökningar." },
      { q: "Kan jag ringa K-ETA Center?", a: "K-ETA Center erbjuder i princip ingen service per telefon eller vid personligt besök. Använd [Ask Us] på den officiella webbplatsen." },
    ],
  },

  /* ── news ── */
  {
    slug: "keta-nyheter",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPT,
    title: `Nyheter om K-ETA: undantaget förlängt till och med den ${EXEMPT_UNTIL} och tidigare ändringar`,
    description: `Den 23 november 2026 förlängdes det tillfälliga undantaget från K-ETA till och med den ${EXEMPT_UNTIL}. De officiella ändringarna sedan 2021.`,
    related: ["keta-undantag-2027", "keta-fragor", "ankomstkort-och-e-gates"],
    blocks: [
      {
        p: "Den här sidan förtecknar de ändringar av K-ETA som har publicerats på den koreanska regeringens officiella webbplatser, var och en med det datum som anges på den officiella sidan. Vi uppdaterar den när vi kontrollerar dessa sidor; datumet för den senaste kontrollen anges högst upp.",
      },
      { h2: `23 november 2026 – undantaget förlängt till och med den ${EXEMPT_UNTIL}` },
      {
        ul: [
          `Det tillfälliga undantaget har förlängts med ytterligare ett år. Den förlängda perioden löper från den 1 januari 2027 till och med den ${EXEMPT_UNTIL} (koreansk tid)`,
          "Förlängningen gäller de länder och regioner som för närvarande är undantagna. Meddelandet räknar inte upp dem; undantagna resenärer får ett popup-meddelande när de skannar passets datasida i ansökan",
          "Undantagna resenärer som vill ta del av fördelarna med ett K-ETA, till exempel att slippa fylla i ankomstkortet, kan ändå ansöka; i så fall betalar de avgiften",
          "Den som redan har ett K-ETA kan använda det fram till dess utgångsdatum. Den betalda avgiften återbetalas inte",
        ],
      },
      {
        note: `För dig som reser med svenskt pass innebär det: till och med den ${EXEMPT_UNTIL} behövs inget K-ETA. Sverige finns på listan över undantagna länder som Republiken Koreas ambassad har publicerat.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23 december 2025 – undantaget förlängt för hela 2026" },
      {
        ul: [
          "Justitieministeriet hade förlängt det tillfälliga undantaget med ett år för att stödja turismen, från den 1 januari 2026 till slutet av samma år (koreansk tid)",
          "Inte heller det meddelandet räknade upp de undantagna länderna utan hänvisade till popup-meddelandet i ansökan",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Efter den ${EXEMPT_UNTIL}` },
      {
        p: "Om undantaget inte förlängs igen väntas K-ETA bli obligatoriskt även för svenska pass från den 1 januari 2028. Någon ytterligare förlängning hade inte aviserats vid vår senaste kontroll. Om du reser från och med den 1 januari 2028 bör du kontrollera K-ETA-meddelandena strax före avresan.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Tidigare ändringar" },
      {
        ul: [
          "1 september 2021 – K-ETA införs",
          "1 september 2022 – resenärer från de 112 länder som då omfattades av K-ETA måste skaffa det innan de går ombord på ett flyg eller fartyg till Jeju från utlandet",
          "9 januari 2023 – innehavare av diplomat- och tjänstepass undantas från K-ETA",
          `3 juli 2023 – viseringsfria resenärer som är ${F.ketaChildMaxAge} år eller yngre och ${F.ketaSeniorMinAge} år eller äldre undantas, och giltighetstiden förlängs från 2 till ${F.validYears} år. För ansökningar som görs från kl. 9.00 (koreansk tid) den dagen skickas kvittot automatiskt per e-post`,
          "18 mars 2024 – inresesyftet ”Tour (Incentive Travel)” läggs till, för resor och möten med 10 eller fler personer som bekostas av ett företag",
          "31 augusti 2025 – Korea Immigration Service öppnar på Incheons flygplats en särskild inresedisk för utländska affärsresenärer, i drift till december",
          "2026 (meddelande den 11 mars 2026) – K-ETA Center upplyser om förseningar i mottagandet av e-post för Gmail-användare och ber om att en annan adress används",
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
        note: "Startdatumet för det tillfälliga undantaget och datumen för förlängningar före 2025 anges inte. De äldre meddelandena finns inte längre på k-eta.go.kr, och vi har inte kunnat bekräfta dessa datum på någon officiell sida.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "visum-c3-kortvistelse",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Koreas visering för kortare vistelser (C-3): när du behöver visering i stället för K-ETA",
    description:
      "Avslaget K-ETA, spärr för ansökningar, arbete eller studier: i dessa fall går vägen via en visering. Kategorierna i viseringen för kortare vistelser C-3 i korthet.",
    related: ["keta-avslag", "vistelsens-langd-korea", "vanliga-misstag"],
    blocks: [
      {
        p: "K-ETA finns bara för resenärer som får resa in i Korea utan visering. I flera situationer hänvisar de officiella K-ETA-sidorna i stället till en visering, som söks via en koreansk ambassad eller ett koreanskt konsulat.",
      },
      { h2: "När det i stället behövs en visering" },
      {
        ul: [
          "K-ETA har avslagits – enligt de vanliga frågorna söker du då visering hos närmaste koreanska ambassad eller konsulat",
          "Du omfattas av spärren för ansökningar (3 eller fler ansökningar inom 6 månader) och måste resa under den perioden",
          "Du planerar anställning, studier eller annan avlönad verksamhet",
          "Ditt medborgarskap är inte undantaget från viseringskravet – behörigheten för K-ETA beror på medborgarskapet på passets datasida. För svenska pass är så inte fallet",
        ],
      },
      { h2: "Om du redan har en visering" },
      {
        p: "Den som har en giltig koreansk visering behöver inget K-ETA. Enligt de officiella anvisningarna avgörs status och vistelsens längd med en giltig visering av den viseringen, oavsett om du också har ett K-ETA.",
      },
      { h2: "Kategorierna i viseringen för kortare vistelser C-3" },
      {
        p: "I Korea Visa Portal avser ”Short Term Visit” vistelser på 90 dagar eller kortare och delas in i följande kategorier:",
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
        p: "Visa Navigator beskriver Short-Term General (C-3-1) som kategorin för besök hos släktingar, vänskapliga idrottsevenemang, deltagande i eller besök på evenemang och möten, kultur och konst, allmän utbildning, kurser, religiösa ceremonier, insamling av vetenskapligt material och liknande ändamål. Avlönad verksamhet och anställning är inte tillåtna.",
      },
      {
        p: "Innehavare av ett APEC Business Travel Card får vid inresan statusen Short-Term Business (C-3-4) och kan stanna i upp till 90 dagar.",
      },
      { h2: "Hur du ansöker" },
      {
        p: "Visa Navigator anger tre vägar: ansökan hos en koreansk beskickning utomlands, ansökan om elektronisk visering och ansökan om bekräftelse av viseringsutfärdande (Confirmation of Visa Issuance). Vilken väg som är tillgänglig, vilka handlingar som behövs, vad det kostar och hur lång tid det tar beror på medborgarskapet och på den ansvariga ambassaden eller det ansvariga konsulatet. Ta reda på det hos dem eller i Visa Navigator innan du ansöker.",
      },
      {
        note: "Immigration Contact Center nås på nummer +82-1345. Svenska finns inte bland tjänstens språk; vi rekommenderar att du använder engelska.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Behöver jag K-ETA om jag har en koreansk visering?", a: "Nej. Enligt de officiella vanliga frågorna behöver innehavare av en giltig koreansk visering inget K-ETA." },
      { q: "Vilka handlingar behövs för en C-3-visering?", a: "Det beror på medborgarskapet och på den ansvariga koreanska ambassaden eller det ansvariga konsulatet. Ta reda på det hos dem eller i Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-avslag",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA avslaget – vad gör jag nu?",
    description:
      "Ett avslag betyder inte automatiskt att du inte kan resa, men vägen via nätet är stängd. Vilket nästa steg som faktiskt gäller.",
    related: ["visum-c3-kortvistelse", "vanliga-misstag"],
    blocks: [
      {
        p: `De flesta ansökningar avgörs inom ${DECISION}. Om beskedet är ett avslag kan du i praktiken inte resa in utan visering och behöver i stället söka visering.`,
      },
      {
        note: `Med svenskt pass är du undantagen från K-ETA till och med den ${EXEMPT_UNTIL}. Den här sidan berör dig om du har ansökt frivilligt eller ansöker inför en resa från 2028.`,
      },
      { h2: "Att ansöka igen hjälper sällan" },
      {
        p: "Den som skickar in samma uppgifter igen får normalt samma utfall. Om något hade angetts felaktigt – ett passnummer, ett födelsedatum, ett namn som stavats annorlunda än i passet – är det värt att rätta det. Annars går vägen via en viseringsansökan hos en koreansk beskickning utomlands.",
      },
      { h2: "Res inte iväg för att försöka" },
      {
        p: "Flygbolagen kontrollerar statusen före ombordstigningen. Den som kommer till flygplatsen med ett avslag i systemet avvisas redan vid incheckningen, inte först vid gränsen.",
      },
      {
        note: "Ett avslag är ett beslut om just den ansökan, inte ett permanent förbud. En viseringsansökan prövas separat, utifrån egna handlingar.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "transit-via-korea",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Transit via Korea: behövs K-ETA?",
    description:
      "Om K-ETA behövs vid en mellanlandning beror på om du passerar inresekontrollen eller inte. Att stanna i transitområdet och att resa in i landet är två olika saker.",
    related: ["ankomst-till-korea", "vatskor-och-powerbanks", "flygplatser-korea"],
    blocks: [
      {
        p: "En mellanlandning på Incheon är en av de vanligaste anledningarna till den här frågan, och svaret beror på en enda sak: lämnar du det internationella transitområdet?",
      },
      { h2: "Om du stannar i transitområdet" },
      {
        p: "Den som stannar i det internationella transitområdet och tar ett anslutande flyg reser inte in i Korea. Därför behövs inget inresetillstånd, eftersom det inte sker någon inresa.",
      },
      { h2: "Om du lämnar flygplatsen" },
      {
        p: "Den som passerar inresekontrollen – för att hämta incheckat bagage, övernatta utanför flygplatsen eller besöka staden mellan två flyg – reser in i landet. Då är det K-ETA eller ett gällande undantag som räknas, precis som vid en semesterresa.",
      },
      { h2: "Vid långa mellanlandningar blir det mer komplicerat" },
      {
        ul: [
          "Bagage som inte är incheckat till slutdestinationen tvingar dig att resa in i landet",
          "En mellanlandning med övernattning på ett hotell utanför flygplatsen är en inresa",
          "Ett terminalbyte som kräver att du passerar inresekontrollen igen är en inresa",
        ],
      },
      {
        note: `Klargör detta före bokningen, inte vid transitdisken. Med svenskt pass behövs inget K-ETA för en inresa till och med den ${EXEMPT_UNTIL}. För senare resor: om det är möjligt att du lämnar flygplatsen bör du ansöka i god tid och ha tillståndet klart – det gäller i ${F.validYears} år, så det är inte bortkastat.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "grankontroll-vid-ankomst",
    enSlug: "border-questions",
    added: ADDED,
    title: "Vad som händer vid ankomsten till Korea",
    description:
      "Inresekontroll, karantän och tull är tre separata kontroller. Den som vet vad var och en frågar efter tar sig igenom på tio minuter i stället för en timme.",
    related: ["ankomst-till-korea", "ankomstkort-och-e-gates", "mediciner-pa-resan"],
    blocks: [
      {
        p: "Ankommande passagerare passerar tre kontroller som tre olika myndigheter ansvarar för. De frågar efter olika saker, och blanketterna är separata.",
      },
      { h2: "1. Inresekontroll" },
      {
        ul: [
          "Hur länge och var du ska vistas",
          "Om du har en biljett för vidare- eller återresa",
          "Syftet med besöket",
          "Fingeravtryck och ett ansiktsfoto för de flesta ankommande resenärer",
        ],
      },
      {
        p: "Här fastställs hur länge du får stanna. Ett giltigt K-ETA – eller ett gällande undantag, som för närvarande för svenska pass – tar dig fram till denna disk; det avgör inte utfallet.",
      },
      { h2: "2. Karantän" },
      {
        p: `Korea kontrollerar ankommande resenärer för produkter av animaliskt och vegetabiliskt ursprung. Det är ingen formalitet: den som inte deklarerar riskerar enligt ${QUARANTINE_LAW} en sanktion på upp till ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Tull" },
      {
        p: `Alla resenärer lämnar en deklaration om sina personliga tillhörigheter. Varor över den tullfria gränsen på ${F.customsGoodsAllowance} ska deklareras.`,
      },
      { h2: "Vad du bör ha redo före landningen" },
      {
        ul: [
          "Den fullständiga adressen till ditt boende i Korea",
          "Uppgifterna om flyget för vidareresan",
          "Ett ärligt svar på frågan om livsmedel och växter i bagaget",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Om du är osäker på om något ska deklareras, deklarera det. Den som deklarerar något som visar sig vara tillåtet riskerar ingen sanktion.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "karantan-livsmedel",
    enSlug: "quarantine",
    added: ADDED,
    title: "Karantän i Korea: kött, växter och sanktionen för utebliven deklaration",
    description: `Den som inte deklarerar produkter av animaliskt eller vegetabiliskt ursprung vid ankomsten till Korea riskerar en sanktion på upp till ${QUARANTINE_MAX_FINE}.`,
    related: ["ankomst-till-korea", "mediciner-pa-resan", "tullfria-mangder-korea"],
    blocks: [
      {
        p: "Korea har skärpt gränskarantänen avsevärt på grund av afrikansk svinpest och andra djursjukdomar. Köttprodukter i bagaget är ett av de sätt som dessa sjukdomar sprids på, och reglerna tillämpas vid ankomsten.",
      },
      { h2: "Sanktionen" },
      {
        p: `Den som inte lämnar deklarationen till karantänkontrollen kan enligt ${QUARANTINE_LAW} få en sanktion på upp till ${QUARANTINE_MAX_FINE}. Sanktionen gäller den uteblivna deklarationen, inte bara varor som visar sig vara förbjudna.`,
      },
      { h2: "Vad som ska deklareras" },
      {
        ul: [
          "Kött och köttprodukter av alla slag – även saltade, torkade eller konserverade",
          "Mejeriprodukter och ägg",
          "Färsk frukt, grönsaker, frön och nötter",
          "Växter, jord och föremål som det sitter jord på",
          "Levande djur och allt som har använts tillsammans med djur",
        ],
      },
      { h2: "Vad resenärer tror är ofarligt – men inte är det" },
      {
        ul: [
          "Charkuterier eller torkat kött som köpts på avreseflygplatsen",
          "Hemlagad mat som familjen har packat ned",
          "Torkat kött i förpackningar med snabbnudlar",
          "Frukt som tagits med från flyget",
        ],
      },
      { h2: "Regeln som håller dig på den säkra sidan" },
      {
        p: "Att deklarera kostar ingenting. Om varan är tillåten får du behålla den; om den inte är det tas den om hand och saken är utagerad. Sanktionen gäller den uteblivna deklarationen – att tiga är alltså aldrig det bästa valet.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "tullfria-mangder-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Tullfria mängder vid inresa till Korea",
    description: `Den allmänna tullfria gränsen är ${F.customsGoodsAllowance}, med separata gränser för alkohol, tobak och parfym. Under ${F.customsAgeMin} år finns inga tullfria mängder för alkohol och tobak.`,
    related: ["ankomst-till-korea", "pengar-och-dricks", "momsaterbaring-korea", "rokning-vejp-alkohol"],
    blocks: [
      {
        p: "Tull och karantän är olika saker. Karantänkontrollen frågar om en vara innebär en hälsorisk; tullen frågar om tull ska betalas. Båda deklareras vid ankomsten, och den som har passerat den ena kontrollen är inte klar med den andra.",
      },
      { h2: "De tullfria mängderna" },
      {
        ul: [
          `Varor i allmänhet: sammanlagt ${F.customsGoodsAllowance} i värde för skattepliktiga varor`,
          `Alkohol: upp till ${F.customsAlcoholLitres} liter sammanlagt och ${F.customsAlcoholValue}, beräknat separat från den allmänna gränsen`,
          `Tobak: ${F.customsCigarettes} cigaretter`,
          `Parfym: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Åldersgräns" },
      {
        p: `Resenärer under ${F.customsAgeMin} år – beräknat utifrån födelseåret, inte födelsedagen – omfattas inte av de tullfria mängderna för alkohol och tobak. Det är här familjer gör fel när de räknar med att också kunna använda en tonårings tullfria mängd.`,
      },
      { h2: "Om du överskrider gränsen" },
      {
        p: "Deklarera det. Tull och skatt beräknas på överskottet. Att inte deklarera varor över den tullfria gränsen är ett separat problem, oberoende av tullen – och dyrare.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Även taxfree-inköp som görs under resan till Korea räknas in i den tullfria mängden. Att köpet görs i flygplatsens säkerhetsområde undantar dem inte.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "utresa-och-aterresa",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Lämna Korea och resa in igen – med samma K-ETA",
    description: `Ett K-ETA gäller i ${F.validYears} år för flera inresor; du behöver inte ansöka på nytt inför varje resa. Vid varje inresa fastställs dock vistelsens längd på nytt.`,
    related: ["ankomst-till-korea", "momsaterbaring-korea", "vatskor-och-powerbanks"],
    blocks: [
      {
        p: `Ett K-ETA gäller i ${F.validYears} år och för flera inresor. Korta resor ut ur Korea och tillbaka kräver alltså ingen ny ansökan. Varje inresa prövas dock för sig, och gränsmyndigheten fastställer varje gång på nytt hur länge du får stanna.`,
      },
      {
        note: `Med svenskt pass behövs över huvud taget inget K-ETA för sådana resor till och med den ${EXEMPT_UNTIL}. Kontrollera din situation innan du betalar något.`,
      },
      { h2: "Vad som inte nollställs" },
      {
        ul: [
          "Själva viseringsfriheten – en ordning på 30 dagar blir inte en permanent vistelse genom upprepade inresor",
          "K-ETA:s giltighet – den upphör ändå på det ursprungliga datumet",
          "Registreringen av hur du har använt det hittills",
        ],
      },
      { h2: "Upprepade besök märks" },
      {
        p: "Liksom de flesta länder ser Korea viseringsfri inresa som en inresa i besöksyfte. Den som reser ut några dagar och kommer tillbaka varje gång vistelsetiden håller på att löpa ut syns i systemet, och gränsmyndigheten kan neka inresa även med ett giltigt K-ETA.",
      },
      { h2: "Vad du bör ha redo vid återinresan" },
      {
        ul: [
          "En biljett för vidare- eller återresa",
          "Adressen till ditt boende i Korea",
          "Något som visar att du kommer att resa hem: arbete, studier, familj",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "resetillstand-jamforda",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Vilket resetillstånd behövs? NZeTA, eVisitor, K-ETA, ESTA och de andra jämförda",
    description:
      "Liknande namn, mycket olika regler. Vilket system som gäller för vilket resmål, vad det kostar och vilka misstag förväxlingen leder till.",
    related: ["keta-kostnad", "vistelsens-langd-korea", "officiella-keta-webbplatsen"],
    blocks: [
      {
        p: "Elektroniska resetillstånd ser ut att vara utbytbara. Det är de inte. Varje land har ett eget system, med en egen lista över behöriga länder, ett eget pris och en egen syn på vad dokumentet är – vissa är viseringar, andra uttryckligen inte.",
      },
      {
        p: `Den här sidan reder ut vad som är vad. För Sydkorea gäller K-ETA, som kostar ${F.fee}.`,
      },
      {
        note: "En regel gäller överallt: ansökan görs på den berörda regeringens webbplats, och ingen förmedlare kan påskynda ett beslut. Webbplatser som tar ut en mångfald av den officiella avgiften fyller i samma formulär åt dig.",
      },
      { h2: "Sydkorea – K-ETA" },
      {
        p: `Kostar ${F.fee} och gäller i ${F.validYears} år. Många medborgarskap är tillfälligt undantagna till och med den ${EXEMPT_UNTIL} – för närvarande bland annat Sverige. Kontrollera därför före en ansökan om den verkligen behövs. Vistelsens längd bestäms av avtalet om viseringsfrihet för ditt medborgarskap, inte av K-ETA självt – vanligen ${STAY_RANGE}; för svenska pass ${STAY_SWEDEN}.`,
      },
      { h2: "Nya Zeeland – NZeTA" },
      {
        p: "Ett förhandstillstånd för viseringsfria pass, inte en visering. Kostnaden består av två delar: en ansökningsavgift och en separat avgift för naturskydd och turism. Därför varierar totalbeloppen beroende på källa.",
      },
      { h2: "Australien – eVisitor eller ETA" },
      {
        p: "Australien använder två system beroende på pass. eVisitor (subclass 651) är en visering och är kostnadsfri. ETA (subclass 601) är det avgiftsbelagda alternativet och söks i den officiella appen.",
      },
      { h2: "Storbritannien – ETA" },
      {
        p: "Gäller för besök på upp till 6 månader i Storbritannien, på Jersey, Guernsey och Isle of Man. GOV.UK anger en kostnad på 20 £. Ansökan görs via den officiella tjänsten.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "USA – ESTA, och Kanada – eTA" },
      {
        p: "Båda har liknande system för viseringsfria resenärer. Vi anger inte deras avgifter här, eftersom vi när sidan skrevs inte kunde bekräfta de aktuella beloppen i officiella källor – ett inaktuellt pris är sämre än inget pris. Kontrollera direkt på de officiella webbplatserna, och bara där.",
      },
      {
        ul: [
          "USA: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Misstagen som verkligen kostar pengar" },
      {
        ul: [
          "Att tro att ett tillstånd täcker en resa till flera länder. Varje resmål måste bedömas för sig, även en mellanlandning där du lämnar flygplatsen.",
          "Att tro att det är en visering. Vissa är det, andra inte – och skillnaden avgör vad du får göra på plats.",
          "Att tro att priset är det enda som gäller. Flera system tar ut en tilläggsavgift eller begär olika belopp beroende på ansökningskanal.",
          "Att ansöka via en avgiftsbelagd förmedlare i tron att det går snabbare. Det är samma formulär och samma beslut.",
        ],
      },
      { h2: "Kontrollera ditt pass, inte en sammanfattning" },
      {
        p: "Listorna över behöriga länder ändras, och den som har två pass får ofta två olika svar. Vart och ett av de nämnda systemen erbjuder en officiell kontroll. Använd den för det pass du faktiskt reser med.",
      },
    ],
  },
];
