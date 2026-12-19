import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Norsk (bokmål) – praktiske sider etter ankomst (oversettelse av data/pages-practical.ts etter modellen de-practical.ts, 2026-12-19).
 * Lesere: innehavere av norsk pass. Tiltale: du (som på norske offentlige nettsider).
 * Norge er unntatt fra K-ETA til EXEMPT_UNTIL (K-ETA-kunngjøring 2026-11-23) → ankomstkort kreves;
 * Norge står på listen over de 42 e-gate-landene.
 * ⚠️ Tall kun via F. Ikke endre fakta – bare språket.
 * ⚠️ Ingen påstander om norsk førerkort, trygdeavtale Norge–Korea eller UDs reiseråd.
 * ⚠️ 1345 og 1330: norsk er ikke blant språkene → anbefal engelsk.
 * Fakta og kilder: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Lokaliserte skrivemåter. ⚠️ Verdiene tilsvarer FACTS (ikke legg inn andre opplysninger). */
const EXEMPT_UNTIL = "31. desember 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16. mars 2026"; // = F.egateSince
const POWERBANK_SINCE = "20. april 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 liter"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12. oktober 2026";
/** Side lagt til 2026-11-15 (flyplasser-korea), kontrollert mot offisielle kilder den datoen */
const CHECKED_NEW = "15. november 2026";
/** Side som oppgir sluttdatoen for unntaket, kontrollert 2026-12-19 */
const CHECKED_EXEMPT = "19. desember 2026";
const ADDED = "2026-12-19";

export const norPractical: PracticalPack = {
  ui: { faq: "Ofte stilte spørsmål", source: "Kilde", related: "Flere temaer" },
  articles: [
    {
      slug: "ankomst-til-korea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Ankomst til Korea: praktisk veiledning for K-ETA-innehavere og unntatte reisende",
      description:
        "K-ETA gir deg rett til å gå om bord. Det som kommer etterpå – ankomstkort, e-gates, penger, momsrefusjon, transport, helse, nødsituasjoner – kontrollert mot offisielle kilder.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["ankomstkort-og-e-gates", "keta-unntak-2027", "oppholdets-lengde-korea"],
      blocks: [
        {
          p: `En K-ETA – eller det midlertidige unntaket, som til og med ${EXEMPT_UNTIL} gjelder for mange statsborgerskap, deriblant Norge – avgjør bare én ting: om du får gå om bord på et fly til Korea uten visum. Med norsk pass trenger du altså ingen K-ETA frem til denne datoen; dersom unntaket ikke forlenges på nytt, ventes K-ETA å bli påkrevd fra og med 1. januar 2028. Verken K-ETA eller unntaket sier noe om hva som skjer på flyplassen, hva du får ta med deg, hvordan du betaler, hvordan du kommer deg rundt eller hva du gjør hvis noe går galt. Det er dette disse sidene handler om. Hver side er kontrollert mot den ansvarlige koreanske myndigheten og viser til den.`,
        },
        { h2: "Ved grensen" },
        { links: ["ankomstkort-og-e-gates", "grensekontroll-ved-ankomst", "karantene-matvarer", "tollfrie-kvoter-korea", "keta-unntak-2027", "medisiner-pa-reisen", "reise-med-barn", "pass-og-opplysninger"] },
        { h2: "Penger" },
        { links: ["penger-og-tips", "momsrefusjon-korea"] },
        { h2: "Transport og tilkobling" },
        { links: ["flyplasser-korea", "kollektivtransport-t-money", "bilkjoring-i-korea", "mobil-og-simkort", "stikkontakter-og-spenning", "helligdager-korea"] },
        { h2: "Helse og sikkerhet" },
        { links: ["helsehjelp-korea", "nodnumre-korea", "royking-vape-alkohol"] },
        { h2: "Hjemreisen" },
        { links: ["vasker-og-powerbanker", "utreise-og-gjeninnreise", "oppholdets-lengde-korea"] },
        {
          note: "Et tema vi ikke har laget en egen side om: passets gyldighet. Etter koreansk lov kreves et gyldig pass; vi har ikke funnet noen offisiell minste gjenværende gyldighetstid for den som reiser inn uten visum. Flyselskaper og transittland kan ha egne regler, så kontroller med dem.",
        },
      ],
    },
    {
      slug: "flyplasser-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Koreas viktigste internasjonale flyplasser: Incheon, Gimpo, Gimhae og Jeju",
      description:
        "Kontroller terminalen i Incheon på e-billetten, beregn 1–2 timer til innreisen før du bestiller videre transport, og bruk bare de offisielle taxiholdeplassene.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "transitt-via-korea", "kollektivtransport-t-money"],
      blocks: [
        {
          p: "De fleste internasjonale besøkende ankommer Incheon International Airport, som drives av Incheon International Airport Corporation. Gimpo, Gimhae (Busan) og Jeju drives av Korea Airports Corporation.",
        },
        { h2: "Incheon: to terminaler" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "For Terminal 2 oppgis blant andre Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan og Delta Air Lines",
            "For Terminal 1 oppgis blant andre Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines og andre utenlandske flyselskaper",
            "Informasjon: 1577-2600 (kl. 7–22, alle dager hele året)",
          ],
        },
        {
          note: "Ifølge Incheon flyplass kan den faktiske terminalen avvike på grunn av codeshare-flyvninger og andre avtaler mellom flyselskaper. Kontroller terminalen på e-billetten.",
        },
        { h2: "Ankomst til Incheon" },
        {
          ul: [
            "Den som ankommer Concourse (satellittbygningen), tar pendeltoget til terminalen (går hele døgnet)",
            "Deretter følger grensekontrollen. Ifølge Incheon flyplass fyller bare uregistrerte utlendinger ut ankomstkortet; K-ETA-veiledningen oppgir at innehavere av en K-ETA ikke trenger å levere noe. Reiser du med norsk pass og uten K-ETA, skal du altså fylle ut ankomstkortet",
            "Etter grensekontrollen tar du rulletrappen ned til første etasje og bagasjeutleveringen",
          ],
        },
        { h2: "Fra Incheon inn til byen" },
        {
          ul: [
            "Incheon flyplass anbefaler å beregne 1–2 timer etter landing til innreiseformalitetene når du bestiller kollektivtransport",
            "Stasjonene for Airport Railroad (AREX) ligger i Transportation Center i etasje B1 i hver terminal. Ifølge linjekartet tar reisen fra Terminal 1 til Gimpo flyplass omtrent 44 minutter; på Gimpo kan du bytte til T-banelinje 5 og 9, Gimpo Goldline og Seohae Line",
            "AREX forbinder også de to terminalene: omtrent 6 minutter, 1 050 won – turen koster penger",
            "Bussbilletter kjøpes i Terminal 1 innendørs ved utgang 4 og 9 og utendørs ved utgang 4, 6, 7, 8, 11 og 13",
            "Taxi: Incheon flyplass advarer om at ulovlig kundefiske og overpriser fra call-van-kjøretøy som utgir seg for å være taxi er vanlig, og anbefaler de offisielle taxiholdeplassene",
            "Bagasjelevering (T-Luggage): skranke overfor innsjekkingsskrankene B i 3. etasje i Terminal 1 og overfor innsjekkingsskrankene H i 3. etasje i Terminal 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seoul)" },
        {
          p: "Gimpo International Airport ligger i 112 Haneul-gil, Gangseo-gu, Seoul, og har egne terminaler for innenlands- og utenlandsflyvninger. Stasjonen Gimpo Airport forbinder Airport Railroad med T-banelinje 5 og 9, Gimpo Goldline og Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Gimhae International Airport ligger i Gangseo-gu, Busan. En ny internasjonal terminal ble åpnet i oktober 2007 og utvidet i juli 2017. Limousinbussen til Seomyeon og Bujeon går fra begge terminalene, den internasjonale og innenlandsterminalen, fra holdeplass 3 i første etasje.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport ligger i 2 Gonghang-ro, Jeju-si, Jeju-do. Limousinbuss 600 stopper utenfor utgang 5",
            `Siden 1. september 2022 må reisende fra land som omfattes av K-ETA ha en K-ETA før de går om bord på et fly eller skip til Jeju fra utlandet, med mindre et unntak gjelder for dem – akkurat som i resten av Korea. For norske pass gjelder et slikt unntak for tiden til og med ${EXEMPT_UNTIL}`,
            "I tillegg finnes det for Jeju en egen visumfrihet for turisme og transitt med direkte internasjonalt fly eller skip, med et opphold på 30 dager som er begrenset til øya. Enkelte statsborgerskap er unntatt fra denne ordningen; listen publiseres på Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Registrering for e-gates på ankomstdagen – som også er mulig for den som reiser med norsk pass – er beskrevet på siden om ankomstkort og e-gates.",
        },
      ],
      faq: [
        { q: "Hvilken terminal i Incheon ankommer jeg?", a: "Det avhenger av flyselskapet og kan avvike ved codeshare-flyvninger. Ifølge Incheon flyplass skal du kontrollere terminalen på e-billetten." },
        { q: "Hvordan kommer jeg meg mellom Terminal 1 og Terminal 2 i Incheon?", a: "Med Airport Railroad. Incheon flyplass oppgir omtrent 6 minutter og en pris på 1 050 won; turen koster penger." },
      ],
    },
    {
      slug: "ankomstkort-og-e-gates",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Ankomstkort og e-gates i Korea: hvem fyller ut hva, hvem kommer raskere gjennom",
      description: `Uten K-ETA fyller du ut ankomstkortet (på nett fra ${F.earrivalDaysBefore} dager før). Siden ${EGATE_SINCE} kan reisende fra ${F.egateMinAge} år fra ${F.egateCountries} land bruke e-gates.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "reise-med-barn", "keta-unntak-2027"],
      blocks: [
        {
          p: "To forhold avgjør hvordan ankomsten til Korea forløper, og ingen av dem er K-ETA i seg selv: om du må levere et ankomstkort, og om du kan bruke de automatiske slusene i stedet for de betjente skrankene.",
        },
        { h2: "Hvem som må levere ankomstkort" },
        {
          p: "I prinsippet leverer alle utenlandske statsborgere et ankomstkort ved innreise til Korea. Det viktigste unntaket for besøkende er en gyldig K-ETA: den som har en slik og reiser inn uten visum, trenger ikke fylle ut kortet. Alle andre må gjøre det – også de som ikke trenger K-ETA. For deg som reiser med norsk pass betyr det for tiden: fyll ut ankomstkortet.",
        },
        {
          ul: [
            `Statsborgere i land med midlertidig unntak fra K-ETA (til og med ${EXEMPT_UNTIL}, deriblant Norge) – kort kreves`,
            `Barn til og med ${F.ketaChildMaxAge} år og voksne fra ${F.ketaSeniorMinAge} år, som er unntatt fra K-ETA på grunn av alder – kort kreves`,
            "Innehavere av visum – kort kreves (selv om de også har en K-ETA, men reiser inn på visumet)",
            "Innehavere av en gyldig K-ETA som reiser inn uten visum – ikke noe kort",
          ],
        },
        {
          note: "Dette er den eneste praktiske fordelen ved å søke om K-ETA selv om man er unntatt: ifølge koreanske myndigheter kan unntatte reisende likevel søke, betale gebyret og dermed slippe ankomstkortet. Om det er verdt kostnaden, må den enkelte vurdere – selve kortet er gratis og fylles ut på noen minutter.",
        },
        { h2: "e-Arrival card (elektronisk ankomstkort)" },
        {
          ul: [
            `Fylles ut på e-arrivalcard.go.kr fra ${F.earrivalDaysBefore} dager før ankomst, regnet etter koreansk tid og medregnet ankomstdagen (ankomst den 31.: innlevering den 29., 30. eller 31.)`,
            "Det er gratis. Det offisielle nettstedet fungerer i nettleseren på PC og mobil; det finnes ingen app",
            "Det har samme gyldighet som papirkortet, som fortsatt finnes for den som foretrekker det",
            `Det slutter å gjelde ${F.earrivalValidHours} timer etter innlevering og ved grensekontrollen: for hver innreise fyller du ut et nytt`,
            "Det kan fylles ut også etter landing, så lenge du ennå ikke har kommet frem til skranken i grensekontrollen",
            "Det er et annet system enn K-ETA. Nettsteder som tilbyr begge deler mot betaling, er ikke offisielle",
          ],
        },
        { source: { label: "Koreas justisdepartement — veiledning for e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Koreas justisdepartement — hvem som skal fylle ut e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Fingeravtrykk og foto" },
        {
          p: `Av utenlandske statsborgere fra ${F.biometricsMinAge} år tas det ved innreise avtrykk av begge pekefingrene og et ansiktsfoto. Barn under ${F.biometricsMinAge} år er unntatt.`,
        },
        { source: { label: "Korea Immigration Service — kontroll av utenlandske statsborgeres fingeravtrykk", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "E-gates ved ankomst for besøkende" },
        {
          p: `Siden ${EGATE_SINCE} kan besøkende fra ${F.egateMinAge} år som reiser inn uten visum fra ${F.egateCountries} land og regioner, registrere seg ved ankomst og deretter bruke de automatiske innreiseslusene. Norge er et av dem: listen omfatter EU- og Schengen-landene og i tillegg blant andre Storbritannia, Canada, Japan, Taiwan, Hongkong, Macao, Singapore, De forente arabiske emirater, Mexico, Australia og New Zealand. USA er ikke med.`,
        },
        {
          ul: [
            "Registreringsskrankene finnes i ankomsthallene på flyplassene i Incheon (Terminal 1 og 2) og Jeju",
            "Fremgangsmåten: passet skannes, fingeravtrykk registreres, ansiktet registreres – deretter passerer du slusen",
            "Når du først er registrert, kan du bruke slusene også ved senere reiser, også på andre flyplasser",
          ],
        },
        { h2: "E-gates ved utreise" },
        {
          p: `Ved utreise er det enklere: korttidsbesøkende fra ${F.egateMinAge} år kan bruke utreise-e-gates uten forhåndsregistrering.`,
        },
        { source: { label: `Pressemelding fra Koreas justisdepartement, 16. mars 2026 — e-gates ved ankomst åpnes for ${F.egateCountries} land (på koreansk, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Å bruke en e-gate endrer ikke oppholdet ditt. Hvor lenge du får bli, avgjøres fortsatt av visumfriheten som gjelder for landet ditt, og det er ikke K-ETA som gir tilgang til slusene.",
        },
      ],
      faq: [
        {
          q: "Trenger jeg ankomstkort selv om Norge er unntatt fra K-ETA?",
          a: "Ja. Reisende med midlertidig unntak, samt barn og eldre som er unntatt på grunn av alder, må levere ankomstkort – på nett (e-Arrival card) eller på papir. Bare innehavere av en gyldig K-ETA som reiser inn uten visum, slipper det.",
        },
        {
          q: "Kan norske statsborgere bruke e-gates ved ankomst til Korea?",
          a: `Ja. Norge er ett av de ${F.egateCountries} landene og regionene der statsborgere fra ${F.egateMinAge} år som reiser inn uten visum, siden ${EGATE_SINCE} kan registrere seg ved ankomst i Incheon eller Jeju og deretter bruke slusene. USA står ikke på listen.`,
        },
        {
          q: "Er e-Arrival card det samme som K-ETA?",
          a: `Nei. e-Arrival card er en gratis innreiseerklæring som gjelder for én enkelt innreise; K-ETA er en reisetillatelse mot gebyr som gjelder i opptil ${F.validYears} år. Det offisielle nettstedet påpeker dette uttrykkelig.`,
        },
      ],
    },
    {
      slug: "vasker-og-powerbanker",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Hjemreise fra Korea: ${LIQUID_ML}-regelen og høyst ${F.powerBankMax} powerbanker`,
      description: `Håndbagasje: væsker i beholdere på høyst ${LIQUID_ML} i en pose på ${LIQUID_BAG}. Siden ${POWERBANK_SINCE} høyst ${F.powerBankMax} powerbanker per person, ingen lading om bord.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "momsrefusjon-korea", "medisiner-pa-reisen"],
      blocks: [
        {
          p: "Reglene for væsker ved sikkerhetskontrollen på koreanske flyplasser er de velkjente internasjonale. Nyheten i 2026 gjelder powerbanker: Korea praktiserer nå en av de strengeste reglene, og den er tatt inn som internasjonal standard.",
        },
        { h2: "Væsker i håndbagasjen (utenlandsflyvninger)" },
        {
          ul: [
            `Hver beholder høyst ${LIQUID_ML} – det er beholderens volum som teller, ikke hvor mye som er igjen i den`,
            `Alle beholdere i en gjennomsiktig, gjenlukkbar plastpose på høyst ${LIQUID_BAG} per person`,
            "Hit regnes også flytende eller geléaktige matvarer – også gochujang og kimchi",
            "På innenlandsflyvninger i Korea er det ingen begrensning for væsker",
          ],
        },
        { h2: "Unntak" },
        {
          ul: [
            `Artikler for spedbarn og barn til og med ${F.babyItemsMaxAge} år – melk, vann, juice, barnemat, våtservietter – i den mengden som trengs under flyvningen`,
            `Flytende legemidler over ${LIQUID_ML} (for eksempel insulin) med legeerklæring eller resept på koreansk eller engelsk, i den mengden som trengs om bord; resten legges i den innsjekkede bagasjen`,
            "Væsker kjøpt i taxfreebutikken i valgfri mengde, men bare i taxfreebutikkens forseglede pose, som ikke må åpnes før du har gått om bord på flyet til endelig reisemål",
          ],
        },
        {
          note: "Ved mellomlanding på en annen flyplass gjelder den flyplassens regler, og væsker kan bli tatt fra deg der selv om de ble godkjent i Incheon. Kontroller med flyselskapet før du handler i taxfreebutikken før en videreforbindelse.",
        },
        { source: { label: "Incheon International Airport — forbudte og begrensede gjenstander (på koreansk)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — ofte stilte spørsmål om begrensede gjenstander (på koreansk)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Powerbanker fra og med ${POWERBANK_SINCE}` },
        {
          ul: [
            `Høyst ${F.powerBankMax} powerbanker per person, hver på høyst ${F.powerBankWh}`,
            "Powerbanker på mellom 100 og 160 Wh krever flyselskapets godkjenning; over 160 Wh er de ikke tillatt",
            "Bare i håndbagasjen – i innsjekket bagasje er powerbanker ikke tillatt",
            "Om bord får powerbanken verken lades eller brukes til å lade telefonen eller andre enheter",
          ],
        },
        {
          p: "Korea innførte regelen etter en brann i en powerbank om bord på et fly fra Air Busan i januar 2025. Den internasjonale organisasjonen for sivil luftfart (ICAO) tok 27. mars 2026 regelen inn i sine bestemmelser om farlig gods. Enkelte land praktiserer allerede strengere regler, så kontroller flyselskapets grenser også for hjemreisen.",
        },
        { source: { label: "Koreas departement for areal, infrastruktur og transport — regler for powerbanker, 8. april 2026 (på koreansk)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Av og til leser man at koreanske flyplasser skal ha lempet på væskegrensen takket være nye skannere. Vi har ikke funnet noen bekreftelse på dette på nettsidene til transportdepartementet eller Incheon flyplass: der oppgis fortsatt ${LIQUID_ML}-regelen, og det er den du bør legge til grunn.`,
        },
      ],
      faq: [
        {
          q: "Får jeg ta med kimchi i håndbagasjen?",
          a: `Bare i beholdere på høyst ${LIQUID_ML} i posen på ${LIQUID_BAG} – Incheon flyplass regner det som en flytende matvare. Større mengder skal legges i den innsjekkede bagasjen.`,
        },
        {
          q: "Hvor mange powerbanker får jeg ta med på et fly fra Korea?",
          a: `Siden ${POWERBANK_SINCE}: opptil ${F.powerBankMax} per person, hver på høyst ${F.powerBankWh}, bare i håndbagasjen, og under flyvningen får de verken lades eller brukes.`,
        },
      ],
    },
    {
      slug: "penger-og-tips",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Penger i Korea: won, kort, tips og kontanter over ${F.cashDeclareOver}`,
      description: `Kort tas imot nesten overalt, på markeder kreves ofte kontanter, og tips er ikke vanlig. Kontanter og sjekker over ${F.cashDeclareOver} skal deklareres ved innreise.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "momsrefusjon-korea", "kollektivtransport-t-money"],
      blocks: [
        { p: "Koreas valuta er won (KRW, ₩). Det finnes sedler på 1 000, 5 000, 10 000 og 50 000 won og mynter på 10, 50, 100 og 500 won." },
        { h2: "Kort og kontanter" },
        {
          ul: [
            "Ifølge Korea Tourism Organization tas Visa, Mastercard, American Express, JCB og UnionPay imot i de fleste butikker, hoteller og varehus",
            "På tradisjonelle markeder og ved gateboder tas ofte bare kontanter imot – ha derfor kontanter med deg",
            "Oppladbare forhåndsbetalte reisekort som T-money fungerer også som betalingsmiddel hos tilknyttede utsalgssteder som viser kortets logo",
            "Veksle penger i en bank eller hos et autorisert vekslingskontor; bankene har normalt åpent hverdager kl. 9–16",
          ],
        },
        { source: { label: "Korea Tourism Organization — valuta og veksling", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Tips" },
        {
          p: "Korea Tourism Organization er tydelig: i Korea er tips verken nødvendig eller forventet. Ekstra vann og påfyll av sideretter på restaurant er gratis.",
        },
        { source: { label: "Korea Tourism Organization — koreansk mat", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Mer enn ${F.cashDeclareOver} med deg` },
        {
          p: `Dersom utenlandsk valuta, wonsedler og sjekker – også bankremisser i won – som du har med deg, til sammen overstiger ${F.cashDeclareOver}, må du deklarere dette i tollen ved innreise. Du krysser av for punkt 3 i tolldeklarasjonen og oppgir beløpet; tollen utsteder en deklarasjonsbekreftelse. Bekreftelsen kan ikke utstedes etter at du har forlatt innreiseområdet, så deklarasjonen må gjøres ved ankomst.`,
        },
        {
          ul: [
            "Det er en deklarasjonsplikt, ikke en grense – du får ta med mer, så lenge du deklarerer det",
            `Hvis du ikke deklarerer, risikerer du et administrativt overtredelsesgebyr på opptil ${F.cashAdminFineMax}`,
            `Hvis det udeklarerte beløpet overstiger ${F.cashCriminalOver}, er det en straffbar handling (opptil ett års fengsel eller bot)`,
            "Ved utreise kan besøkende uten ny deklarasjon ta med seg ut opptil det beløpet som ble deklarert ved innreise",
          ],
        },
        { source: { label: "Korea Customs Service — deklarasjon av utenlandsk valuta", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Loven om valutatransaksjoner (Foreign Exchange Transactions Act) (på koreansk)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Gir man tips på restauranter i Korea?", a: "Nei. Ifølge Korea Tourism Organization er tips i Korea verken nødvendig eller forventet." },
        {
          q: "Hvor mye kontanter får jeg ta med til Korea?",
          a: `Det finnes ingen øvre grense. Dersom utenlandsk valuta, wonsedler og sjekker til sammen overstiger ${F.cashDeclareOver}, skal beløpet likevel deklareres i tollen ved innreise.`,
        },
      ],
    },
    {
      slug: "momsrefusjon-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Momsrefusjon i Korea: fra ${F.taxRefundMin} – også direkte i butikken`,
      description: `Besøkende får tilbake momsen fra ${F.taxRefundMin} per kjøp. Direkte i butikken: under ${F.immediateRefundPerPurchase} per kjøp, ${F.immediateRefundTotal} per reise.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "penger-og-tips", "vasker-og-powerbanker"],
      blocks: [
        {
          p: "I Korea er momsen inkludert i prisene. Utenlandske besøkende kan få den tilbake for varer de tar med seg hjem, forutsatt at de handler i en tilknyttet taxfree-butikk og at varene forlater Korea innen fastsatt frist.",
        },
        { h2: "Hvem som har rett til refusjon" },
        {
          ul: [
            "Personer som ikke er bosatt i Korea – Korea Tourism Organization beskriver dem som utenlandske statsborgere som oppholder seg i Korea kortere enn seks måneder",
            "Personer bosatt i Korea, foretak samt diplomatisk og militært personell stasjonert i Korea har ikke rett til refusjon",
          ],
        },
        { h2: "Reglene" },
        {
          ul: [
            `Minst ${F.taxRefundMin} per kjøp (inkludert avgift) i en butikk som tilbyr taxfree-handel`,
            `Varene må forlate Korea innen ${F.taxRefundExportMonths} måneder fra kjøpet`,
            "Unntatt er tobakksvarer, avhengighetsskapende legemidler og varer som omfattes av import- eller eksportforbud",
          ],
        },
        { h2: "Direkte refusjon i butikken" },
        {
          p: `Mange butikker trekker fra avgiften direkte i kassen. Det er bare mulig dersom hvert enkelt kjøp er under ${F.immediateRefundPerPurchase} og kjøpene med direkte refusjon til sammen ikke overstiger ${F.immediateRefundTotal} i løpet av reisen. Over disse grensene må refusjonen kreves i etterkant.`,
        },
        { h2: "Refusjon på flyplassen eller i byen" },
        {
          ul: [
            "Ha pass, kvitteringer og varer (uåpnede og ubrukte) klare når du forlater Korea – tollen kan be om å få se dem",
            "På flyplasser med tollkiosker legger du inn passopplysninger og kvitteringer i kiosken; til tollskranken går du bare hvis du blir plukket ut til kontroll",
            `Refusjonsskranker i byen tar imot kvitteringer på opptil ${F.downtownRefundCap} hver; på flyplasser og fergeterminaler er det ingen grense`,
          ],
        },
        { source: { label: "Korea Customs Service — avgiftsrefusjon", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — taxfree og avgiftsrefusjon", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Særlige momsregler for utenlandske turister – presidentdekret (på koreansk)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Spør i butikken hvor stor refusjonen blir, ikke i en veiledning: beløpet avhenger av kjøpet og av refusjonsoperatøren, og vi har ikke funnet noen offisiell tabell å gjengi.",
        },
      ],
      faq: [
        { q: "Fra hvilket beløp har jeg rett til momsrefusjon i Korea?", a: `Fra ${F.taxRefundMin} per kjøp, inkludert avgift, i en tilknyttet taxfree-butikk.` },
        {
          q: "Kan jeg få refusjonen direkte i butikken?",
          a: `Ja, i butikker som tilbyr tjenesten – dersom kjøpet er under ${F.immediateRefundPerPurchase} og de direkte refusjonene i løpet av reisen til sammen ikke overstiger ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "medisiner-pa-reisen",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Ta med legemidler til Korea: hva som må godkjennes før reisen",
      description: `Vanlige legemidler: opptil ${F.medsBottles} pakninger eller ${F.medsMonths} måneders behandling. ADHD-medisiner, kodein, sovemidler og andre narkotikaklassifiserte stoffer bare med tillatelse.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "helsehjelp-korea", "vasker-og-powerbanker"],
      blocks: [
        {
          p: "De fleste reisende har med seg noen pakninger vanlige legemidler og trenger ikke bekymre seg. Et mindretall har imidlertid med seg noe som etter koreansk lov er narkotikaklassifisert – ofte et helt vanlig legemiddel i hjemlandet – og for dette kreves en tillatelse før reisen, ikke en deklarasjon på flyplassen.",
        },
        { h2: "Vanlige legemidler til eget bruk" },
        {
          ul: [
            `Opptil ${F.medsBottles} pakninger eller opptil ${F.medsMonths} måneders behandling etter foreskrevet dosering`,
            `De regnes inn i den tollfrie grensen på ${F.customsGoodsAllowance} – de kommer ikke i tillegg til den`,
            "Enkelte legemidler som tollen anser å ha risiko for misbruk (for eksempel visse legemidler mot erektil dysfunksjon), er begrenset til resept fra en koreansk lege",
          ],
        },
        { source: { label: "Tollen i Incheon — legemidler ved innreise (på koreansk)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Legemidler med narkotiske eller psykotrope stoffer" },
        {
          p: "Dersom et legemiddel inneholder et narkotisk eller psykotropt stoff, behandles det som et slikt stoff etter koreansk lov – også om det er reseptfritt eller foreskrevet av lege i hjemlandet. Den som fører det inn uten forhåndstillatelse fra departementet for mat- og legemiddelsikkerhet (MFDS), kan bli straffeforfulgt.",
        },
        {
          p: "Den koreanske tollen nevner blant annet følgende stoffer:",
        },
        {
          ul: [
            "Kodein, morfin, oksykodon, tapentadol, metadon",
            "Metylfenidat og amfetaminer – vanlige ADHD-medisiner",
            "Zolpidem, alprazolam, diazepam, lorazepam, klonazepam – sovemidler og angstdempende legemidler",
            "Dekstrometorfan – finnes i enkelte legemidler mot hoste og forkjølelse",
          ],
        },
        { h2: "Slik får du tillatelse" },
        {
          ul: [
            "Tillatelsen må søkes før reisen, på nett hos MFDS via portalen nedrug.mfds.go.kr (søknad om import av narkotika til personlig medisinsk bruk)",
            "Du trenger en kopi av reisedokumentene, et dokument med legemiddelet, mengden, oppholdets lengde og formålet, samt en legediagnose (fra en koreansk eller utenlandsk helseinstitusjon) – eller en eksporttillatelse utstedt av avreiselandets myndigheter",
            "Regelen gjelder likt for koreanere og utenlandske statsborgere",
          ],
        },
        { source: { label: "Korea Customs Service — legemidler med narkotiske stoffer (på koreansk)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Departementet for mat- og legemiddelsikkerhet (MFDS) — import av narkotika til personlig medisinsk bruk", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Cannabis og CBD" },
        {
          p: "Å føre inn ethvert cannabisprodukt til Korea – også CBD-olje og patroner til e-sigaretter – er straffbart. Det gjelder også om slike produkter er lovlige i hjemlandet.",
        },
        {
          note: "Vi vet ikke hvor lang tid MFDS bruker på sin avgjørelse: myndigheten publiserer ingen saksbehandlingstider. Søk så tidlig som mulig, og spør MFDS før avreise hvis du er usikker på om et stoff er narkotikaklassifisert.",
        },
      ],
      faq: [
        {
          q: "Får jeg ta med ADHD-medisiner til Korea?",
          a: "Metylfenidat og amfetaminer er narkotikaklassifisert i Korea. Før reisen kreves tillatelse fra departementet for mat- og legemiddelsikkerhet, som søkes på nett sammen med en legediagnose.",
        },
        {
          q: "Er CBD-olje tillatt i Korea?",
          a: "Nei. Ifølge den koreanske tollen er det straffbart å føre inn ethvert cannabisprodukt, også CBD-olje og patroner til e-sigaretter.",
        },
      ],
    },
    {
      slug: "royking-vape-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Røyking, e-sigaretter og alkohol i Korea: fra ${F.customsAgeMin} år etter fødselsår, ${F.smokingFine} i bot`,
      description: `Alkohol og tobakk kan kjøpes fra det året man fyller ${F.customsAgeMin}. Å røyke eller vape der det er forbudt, koster ${F.smokingFine}. Promillegrense: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "bilkjoring-i-korea", "penger-og-tips"],
      blocks: [
        { h2: "Aldersgrensen" },
        {
          p: `Det er forbudt å selge alkohol og tobakk til personer under ${F.customsAgeMin} år. I Korea regnes alderen etter fødselsår: fra 1. januar det året man fyller ${F.customsAgeMin}, regnes man som voksen i denne sammenhengen. Selgere skal kontrollere alder og identitet, så ha passet med deg.`,
        },
        { source: { label: "Loven om beskyttelse av ungdom (Juvenile Protection Act) (på koreansk)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Hvor det er forbudt å røyke" },
        {
          p: "Store deler av det offentlige rom er røykfritt ved lov. Loven om fremme av folkehelse (National Health Promotion Act) erklærer hele bygninger røykfrie, blant annet:",
        },
        {
          ul: [
            "Venteområder og plattformer på flyplasser, jernbane- og busstasjoner, gangtunneler og større transportmidler",
            "Hoteller og andre overnattingssteder for turister",
            "Restauranter, kafeer og bakerier over en viss størrelse",
            "Sykehus, skoler og offentlige toaletter",
            "Andre steder som kommunene fastsetter i lokale forskrifter – ofte parker, bussholdeplasser og gater",
          ],
        },
        {
          p: `Den som røyker på et røykfritt sted, må betale et gebyr på ${F.smokingFine} (i områder fastsatt av kommunene opptil dette beløpet).`,
        },
        { h2: "Også e-sigaretter" },
        {
          p: "Siden 24. april 2026 regner koreansk lov også produkter med naturlig eller syntetisk nikotin som tobakk. Helsedepartementet bekrefter at e-sigaretter med syntetisk nikotin omfattes av det samme forbudet som sigaretter.",
        },
        { source: { label: "Koreas departement for helse og velferd — e-sigaretter med syntetisk nikotin, 23. juni 2026 (på koreansk)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Loven om fremme av folkehelse (National Health Promotion Act) (på koreansk)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkohol på offentlig sted" },
        {
          p: "Det finnes ikke noe nasjonalt forbud mot å drikke alkohol på offentlig sted. Kommunene kan gjennom lokale forskrifter opprette alkoholfrie soner med bøter på opptil 100 000 won, så vær oppmerksom på skiltingen i parker og lignende steder.",
        },
        { h2: "Alkohol og trafikk" },
        {
          p: `Grensen er en alkoholkonsentrasjon i blodet på ${BAC} og gjelder for sykkel like mye som for bil.`,
        },
        { source: { label: "Koreas veitrafikklov (Road Traffic Act) (på koreansk)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `For innførsel av sigaretter og alkohol til Korea gjelder de tollfrie kvotene (${F.customsCigarettes} sigaretter; alkohol opptil ${F.customsAlcoholLitres} liter og ${F.customsAlcoholValue}); reisende under ${F.customsAgeMin} år har ingen tollfri kvote for noen av delene.`,
        },
      ],
      faq: [
        { q: "Fra hvilken alder kan man drikke alkohol i Korea?", a: `Fra ${F.customsAgeMin} år, regnet etter fødselsår: fra 1. januar det året man fyller ${F.customsAgeMin}, kan man kjøpe alkohol og tobakk.` },
        { q: "Kan man vape der det er forbudt å røyke?", a: "Nei. E-sigaretter, også væsker med syntetisk nikotin, regnes som tobakk og kan ikke brukes på røykfrie steder." },
      ],
    },
    {
      slug: "reise-med-barn",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Til Korea med barn: til og med ${F.ketaChildMaxAge} år ingen K-ETA, men et ankomstkort`,
      description: `Barn som på innreisedagen er høyst ${F.ketaChildMaxAge} år, trenger ingen K-ETA, men et ankomstkort. Hva som gjelder for familier ved grensen og under flyvningen.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "vasker-og-powerbanker", "keta-unntak-2027"],
      blocks: [
        { h2: "K-ETA: unntak på grunn av alder" },
        {
          p: `Siden 3. juli 2023 er reisende som på innreisedagen til Korea er ${F.ketaChildMaxAge} år eller yngre – eller ${F.ketaSeniorMinAge} år eller eldre – unntatt fra kravet om K-ETA. Det er alderen på innreisedagen som teller: den som fyller 18 før ankomst, trenger en egen K-ETA, med mindre statsborgerskapet omfattes av det midlertidige unntaket til og med ${EXEMPT_UNTIL}, som for tiden gjelder norske pass.`,
        },
        { source: { label: "K-ETA — kunngjøring om unntak på grunn av alder (på koreansk)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Ankomstkortet kreves fortsatt" },
        {
          p: "Ettersom unntatte barn ikke har K-ETA, må de levere ankomstkort – på nett via e-Arrival card eller på papir. Barn under 14 år kan ikke være hovedsøker, så en av foreldrene fyller ut kortet for familien; gruppeinnleveringer for mer enn 9 personer kan bare gjøres fra PC.",
        },
        {
          p: "Ifølge den offisielle K-ETA-kunngjøringen kan reisende som er unntatt på grunn av alder, likevel søke om K-ETA (og betale gebyret) hvis de ønsker fordelene, for eksempel å slippe ankomstkortet.",
        },
        { source: { label: "Koreas justisdepartement — hvem som skal fylle ut e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Ved grensekontrollen" },
        {
          ul: [
            `Barn under ${F.biometricsMinAge} år avgir verken fingeravtrykk eller ansiktsfoto ved innreise`,
            `E-gates ved ankomst er forbeholdt besøkende fra ${F.egateMinAge} år – familier deler seg ofte: de voksne går gjennom slusen, barna til den betjente skranken`,
          ],
        },
        { h2: "På hjemreisen" },
        {
          p: `Artikler for barn til og med ${F.babyItemsMaxAge} år – melk, vann, juice, barnemat, våtservietter – kan tas med i kabinen utover ${LIQUID_ML}-grensen, i den mengden som trengs under flyvningen.`,
        },
        {
          note: "Vi har ikke funnet noe offisielt koreansk krav om samtykke fra foreldre når et barn reiser alene eller med bare én av foreldrene. Flyselskaper eller myndighetene i avreiselandet kan likevel kreve det, så kontroller med dem.",
        },
      ],
      faq: [
        { q: "Trenger barnet mitt K-ETA til Korea?", a: `Nei, dersom barnet på innreisedagen er ${F.ketaChildMaxAge} år eller yngre. Den som har fylt 18 på innreisedagen, trenger en egen – med mindre statsborgerskapet er midlertidig unntatt, slik norske pass er til og med ${EXEMPT_UNTIL}.` },
        { q: "Trenger barnet mitt ankomstkort?", a: "Ja. Barn uten K-ETA leverer ankomstkort; en av foreldrene kan fylle det ut for dem på nettstedet for e-Arrival card." },
      ],
    },
    {
      slug: "kollektivtransport-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Reise i Korea: T-money, kontantfrie busser og Seouls Climate Card",
      description: "Ett forhåndsbetalt kort gjelder nesten overalt. Mange busser tar ikke imot kontanter, og fra og med 1. oktober 2026 gjelder Seouls Climate Card bare innenfor Seoul.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "penger-og-tips", "mobil-og-simkort"],
      blocks: [
        {
          p: "Korea er et av få land der du med ett enkelt forhåndsbetalt kort kan reise nesten overalt med buss, T-bane og taxi. For besøkende er det mest praktiske å kjøpe et allerede den første dagen.",
        },
        { h2: "T-money- og EZL-kort" },
        {
          ul: [
            "Ifølge Korea Tourism Organization fungerer T-money- og EZL-kortene i praksis i all kollektivtransport i Korea: T-bane, bybusser, ekspress- og regionbusser, taxi og tog",
            "De kjøpes i nærbutikker i hele landet og ved informasjonsskrankene i Seouls T-bane (linje 1–8); selve kortet koster 3 000–5 000 won",
            "De lades opp i billettautomatene i T-banen eller i nærbutikker",
            "Den som betaler med kortet, får rabatt ved overgang mellom buss og T-bane; den som betaler kontant, får det ikke",
          ],
        },
        { source: { label: "Korea Tourism Organization — reisekort", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Mange busser tar ikke imot kontanter" },
        {
          p: "Koreanske byer går over til kontantfri busstrafikk. Seoul oppgir 183 kontantfrie linjer (januar 2026), mens andre busser i Seoul fortsatt tar imot kontanter. Ifølge Korea Tourism Organization er alle bybusser i Incheon, Daegu og Gwangju kontantfrie. Reglene for gratis overgang varierer også mellom byene: Seoul tillater opptil fire gratis overganger, Busan to.",
        },
        { source: { label: "Seoul by — kontantfrie busslinjer, januar 2026 (på koreansk)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — bybusser", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Korttidsbilletter med Seouls Climate Card" },
        {
          ul: [
            "Billetter med ubegrenset antall reiser for 1, 2, 3, 5 eller 7 dager, til priser fra 5 000 til 20 000 won, på et fysisk kort som koster 3 000 won",
            "Billetten gjelder fra opplading – den kan ikke lades på forhånd for en senere dato",
            "Fra og med 1. oktober 2026 gjelder den for T-banen innenfor Seoul, for by- og områdebusser registrert i Seoul (også nattbusser og sirkulasjonslinjer) samt for avstigning ved Terminal 1 og 2 på Incheon flyplass",
            "Områder utenfor Seoul som tidligere var inkludert – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju med flere – er ikke lenger med",
            "Siden 17. mars 2026 tar de nye billettautomatene på linje 1–8 i Seouls T-bane imot utenlandske Visa- og Mastercard-kort for kjøp og opplading av billetten, med et gjennomsnittlig gebyr på 3,7 %",
          ],
        },
        { source: { label: "Seoul by — Climate Card-billettenes gyldighetsområde fra og med 1. oktober 2026 (på koreansk)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Seoul by — utenlandske kort i billettautomater fra og med 17. mars 2026 (på koreansk)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Enkelte engelskspråklige sider, også offisielle, beskriver fortsatt Climate Cards gamle gyldighetsområde og oppgir at utenlandske kort ikke kan brukes. Oppdatert informasjon finnes i Seoul bys kunngjøringer fra oktober 2026 som er nevnt ovenfor.",
        },
      ],
      faq: [
        { q: "Fungerer T-money også utenfor Seoul?", a: "Ja. Ifølge Korea Tourism Organization fungerer T-money- og EZL-kortene i praksis i all kollektivtransport i landet, også i taxi og på tog." },
        { q: "Kan man betale bussen kontant i Korea?", a: "Ikke alltid. Mange bybusser er kontantfrie – 183 linjer i Seoul og, ifølge Korea Tourism Organization, alle bybusser i Incheon, Daegu og Gwangju. Skaff deg derfor et reisekort på forhånd." },
      ],
    },
    {
      slug: "mobil-og-simkort",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM-kort eller eSIM i Korea: husk passet",
      description: "Koreanske mobiloperatører må kontrollere identiteten – for besøkende med passet. Hvor du finner forhåndsbetalte SIM-kort og eSIM, og hva som endres i 2026.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "kollektivtransport-t-money", "nodnumre-korea"],
      blocks: [
        { h2: "Hvor du kjøper det" },
        {
          ul: [
            "De koreanske mobiloperatørenes roamingsentre på de største internasjonale flyplassene – Incheon, Gimpo, Gimhae og Jeju – selger forhåndsbetalte SIM-kort (USIM) og utleverer SIM-kort som er bestilt på nett",
            "I Terminal 1 i Incheon har alle de tre operatørene roamingsentre som har åpent hele døgnet i ankomstetasjen",
            "Også de store nærbutikkjedene selger fysiske USIM-kort, men utvalget varierer fra butikk til butikk",
            "eSIM kjøpes på nett og aktiveres med en QR-kode – kontroller først at telefonen din støtter eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — strøm og kommunikasjon", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — telekommunikasjonstjenester", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Identitetskontroll er lovpålagt" },
        {
          p: "Koreansk lov pålegger mobiloperatørene å kontrollere identiteten til alle som tegner abonnement – også via forhandlere og butikker – og tillater dem å avslå avtale dersom kunden nekter. For utenlandske statsborgere er passet et av de godkjente dokumentene. Ta det derfor med når du kjøper SIM-kort.",
        },
        { source: { label: "Gjennomføringsforskriften til telekommunikasjonsloven, artikkel 37-7 (på koreansk)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Hva som er endret i 2026" },
        {
          ul: [
            "Korea skjerper aktiveringen av mobilabonnementer for å motvirke svindel. Siden 6. juli 2026 innføres det trinnvis en ansiktskontroll ved aktivering med koreansk ID-kort eller førerkort",
            "Ifølge departementet for vitenskap og IKT er antallet abonnementer en utenlandsk statsborger kan aktivere med et pass, redusert fra to til ett",
            "Fotokontrollen ventes utvidet til ID-dokumenter for utenlandske statsborgere i andre halvår 2026 og til pass i 2027",
          ],
        },
        { source: { label: "Koreas departement for vitenskap og IKT — tiltak mot ulovlig bruk av mobilabonnementer, 30. juni 2026 (på koreansk)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Vi oppgir ingen priser og anbefaler ingen operatører. Om en bestemt eSIM med bare data krever pass, avhenger av produktet; den lovpålagte identitetskontrollen gjelder avtaler med koreanske mobiloperatører.",
        },
      ],
      faq: [
        { q: "Trenger jeg pass for å kjøpe SIM-kort i Korea?", a: "Ja. Koreansk lov pålegger mobiloperatørene å kontrollere kundenes identitet, og for utenlandske statsborgere er passet et godkjent dokument." },
        { q: "Kan jeg kjøpe SIM-kort på Incheon flyplass?", a: "Ja. Operatørenes roamingsentre i Incheon selger forhåndsbetalte SIM-kort; i Terminal 1 har alle de tre operatørene sentre som har åpent hele døgnet i ankomstetasjen." },
      ],
    },
    {
      slug: "stikkontakter-og-spenning",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Stikkontakter og spenning i Korea: 220 V, 60 Hz, to runde pinner",
      description: "Koreas stikkontakter: to runde pinner, 220 volt, 60 hertz. Norske støpsler passer som regel uten adapter – dette bør du kontrollere på laderen.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "mobil-og-simkort"],
      blocks: [
        {
          p: "Standardspenningen i Korea er 220 volt ved 60 hertz, og veggkontaktene i boliger har to runde hull. En turistside fra byen Gangneung oppgir disse kontaktene som type C og F – de samme typene som i store deler av det kontinentale Europa, for eksempel i Tyskland, Frankrike, Østerrike, Spania og Hellas.",
        },
        { h2: "Hva det betyr for apparatene dine" },
        {
          ul: [
            "Støpsler fra det kontinentale Europa, altså også fra Norge, passer som regel uten adapter",
            "Støpsler med flate pinner – som i Storbritannia, USA, Fastlands-Kina, Taiwan og mange andre land – krever adapter",
            "Se på etiketten på laderen: står det INPUT 100–240V, fungerer den med 220 V. Står det bare 110 V eller 120 V, er den ikke beregnet for koreansk spenning",
            "Hoteller låner noen ganger ut eller selger adaptere; de finnes også på flyplasser, i større butikker og i nærbutikker",
          ],
        },
        { source: { label: "Korea Tourism Organization — strøm og kommunikasjon", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Gjennomføringsbestemmelser til elektrisitetsloven, vedlegg 3 – standardspenning og frekvens (på koreansk, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Hvilke stikkontakter finnes i Korea?", a: "Kontakter for støpsler med to runde pinner (type C og F) – som i de fleste land i det kontinentale Europa, også i Norge. Spenningen er 220 V ved 60 Hz." },
        { q: "Trenger jeg adapter i Korea for norske støpsler?", a: "Som regel ikke – støpsler fra det kontinentale Europa passer oftest uten adapter. Kontroller likevel INPUT-opplysningen på laderens etikett: med 100–240 V fungerer den med 220 V." },
      ],
    },
    {
      slug: "helligdager-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Helligdager i Korea: resten av 2026 og året 2027",
      description: "Koreas offisielle helligdager for slutten av 2026 og hele 2027, med Seollal, Chuseok og erstatningsfridager – og to helligdager som ble innført i 2026.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "kollektivtransport-t-money", "oppholdets-lengde-korea"],
      blocks: [
        {
          p: "De koreanske helligdagene er fastsatt ved lov, og de som følger månekalenderen, faller på ulike datoer hvert år. Regjeringen publiserer den offisielle kalenderen for hvert år i det offisielle kunngjøringsbladet. To endringer fra 2026 er viktige: arbeidernes dag (1. mai) er blitt helligdag, og det samme gjelder alle nasjonale merkedager – dermed er også grunnlovsdagen (17. juli) igjen helligdag.",
        },
        { h2: "Resten av 2026" },
        { ul: ["Fredag 25. desember — juledag"] },
        { h2: "2027 (offisiell kalender)" },
        {
          ul: [
            "1. januar (fre) — nyttårsdag",
            "6.–8. februar (lør–man) — Seollal (månenyttår), med erstatningsfridag 9. februar (tir)",
            "1. mars (man) — selvstendighetsbevegelsens dag",
            "1. mai (lør) — arbeidernes dag, erstatningsfridag 3. mai (man)",
            "5. mai (ons) — barnas dag",
            "13. mai (tor) — Buddhas fødselsdag",
            "6. juni (søn) — minnedagen for de falne (ingen erstatningsfridag)",
            "17. juli (lør) — grunnlovsdagen, erstatningsfridag 19. juli (man)",
            "15. august (søn) — frigjøringsdagen, erstatningsfridag 16. august (man)",
            "14.–16. september (tir–tor) — Chuseok",
            "3. oktober (søn) — nasjonens grunnleggelsesdag, erstatningsfridag 4. oktober (man)",
            "9. oktober (lør) — hangeuldagen, erstatningsfridag 11. oktober (man)",
            "25. desember (lør) — juledag, erstatningsfridag 27. desember (man)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — offisiell kalender 2027, kunngjøring i det offisielle kunngjøringsbladet 2026-0078 (på koreansk)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Forskriften om helligdager for offentlige myndigheter (på koreansk)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Hva du kan forvente rundt Seollal og Chuseok" },
        {
          p: "De to store høytidene etter månekalenderen varer tre dager hver, og mange reiser da hjem til hjemstedene sine. Hvis reisen din faller i denne perioden, bør du bestille transport og overnatting i god tid. Loven fastsetter de offentlige myndighetenes helligdager og overlater private virksomheters arbeidsdager til arbeidsretten: om en bestemt butikk eller restaurant har åpent, avgjøres altså av virksomheten selv. Kontroller gjerne på forhånd.",
        },
        {
          note: "Regjeringen kan ved regjeringsvedtak innføre ytterligere midlertidige helligdager, noen ganger på kort varsel. Dersom en slik blir kunngjort for 2027, oppdaterer vi denne siden.",
        },
      ],
      faq: [
        { q: "Når er Chuseok i 2027?", a: "14.–16. september 2027 (tirsdag til torsdag), ifølge den offisielle kalenderen som er publisert i det offisielle kunngjøringsbladet." },
        { q: "Når er Seollal (månenyttår) i 2027?", a: "6.–8. februar 2027, med en erstatningsfridag tirsdag 9. februar, fordi en av dagene faller på en søndag." },
      ],
    },
    {
      slug: "bilkjoring-i-korea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Bilkjøring i Korea: med internasjonalt førerkort, i ett år",
      description: `Det nasjonale førerkortet er ikke nok alene: besøkende kjører med internasjonalt førerkort, i ett år fra innreise. Høyrekjøring, promillegrense ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "royking-vape-alkohol", "nodnumre-korea"],
      blocks: [
        {
          p: "Regelen som overrasker mange: i Korea får du ikke kjøre bil med bare ditt nasjonale førerkort. Den koreanske trafikksikkerhetsmyndigheten (Road Traffic Authority) sier dette uttrykkelig.",
        },
        { h2: "Hva som kreves" },
        {
          ul: [
            "Et internasjonalt førerkort (IDP) utstedt etter Genève-konvensjonen av 1949 eller Wien-konvensjonen av 1968 om veitrafikk, eller",
            "Et IDP eller førerkort som anerkjennes etter en bilateral avtale mellom Korea og utstedelseslandet",
            "Det gjelder i ett år fra dagen for innreise til Korea og bare for de kjøretøyklassene som er angitt",
            "Det gir rett til å leie bil, men ikke til å kjøre et yrkeskjøretøy som en taxi eller en leid lastebil",
          ],
        },
        {
          note: "Myndighetene i hjemlandet ditt kan ha mer spesifikke opplysninger om anerkjennelsen av førerkortet ditt. Les også ditt eget utenriksdepartements reiseinformasjon, og kontroller med bilutleiefirmaet eller Road Traffic Authority før avreise.",
        },
        { source: { label: "Koreas veitrafikklov, artikkel 96 (på koreansk)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — utenlandske førerkort (på koreansk)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Leie bil" },
        {
          p: "Ifølge Korea Tourism Organization krever bilutleiefirmaene et IDP, pass og et kredittkort i førerens navn, og førerne må være over 21 år. Enkelte vil også se det nasjonale førerkortet, så ha det med deg. Dette er firmaenes vilkår, ikke lovkrav; kontroller dem med firmaet du bestiller hos.",
        },
        { source: { label: "Korea Tourism Organization — bilkjøring i Korea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Trafikkregler" },
        {
          ul: [
            "Det er høyrekjøring",
            "Alle i kjøretøyet må bruke bilbelte, på alle plasser; små barn trenger bilsete",
            `Promillegrensen er en alkoholkonsentrasjon i blodet på ${BAC} og gjelder også for sykkel. Det er plikt til å avlegge utåndingsprøve når politiet ber om det`,
            "Fører og passasjer på motorsykkel må bruke hjelm",
            "Avstander oppgis i kilometer, hastigheter i km/t",
          ],
        },
      ],
      faq: [
        { q: "Kan jeg kjøre bil i Korea med mitt nasjonale førerkort?", a: "Ikke alene. Ifølge Road Traffic Authority er et førerkort utstedt i utlandet ikke tilstrekkelig i seg selv. Besøkende trenger et internasjonalt førerkort etter Genève- eller Wien-konvensjonen, eller et som anerkjennes etter en bilateral avtale." },
        { q: "Hvor lenge gjelder et internasjonalt førerkort i Korea?", a: "Ett år fra dagen for innreise til Korea (Koreas veitrafikklov, artikkel 96)." },
      ],
    },
    {
      slug: "helsehjelp-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Helsehjelp i Korea: du betaler selv – derfor trengs en forsikring",
      description: "Turister omfattes ikke av Koreas nasjonale helseforsikring. Sykehus med tolker, riktig nummer å ringe og hvorfor en reiseforsikring er viktig.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "nodnumre-korea", "medisiner-pa-reisen"],
      blocks: [
        { h2: "Ingen offentlig dekning for turister" },
        {
          p: "Koreas nasjonale helseforsikring (National Health Insurance) omfatter utenlandske statsborgere først etter registrering som bosatt (registrering av utlendinger) og en viss tids opphold i Korea, eller dersom de arbeider for en koreansk arbeidsgiver. Den som reiser inn uten visum eller med K-ETA, er ikke forsikret og betaler behandlingen selv.",
        },
        {
          p: "Vi har ikke funnet noen avtale som gir turister gratis eller subsidiert helsehjelp i Korea. En reiseforsikring som også dekker hjemtransport, anbefales derfor sterkt. For anbefalinger til reisende fra ditt land, les ditt eget utenriksdepartements reiseinformasjon.",
        },
        { source: { label: "Loven om nasjonal helseforsikring, artikkel 109 (på koreansk)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Sykehus med tolker" },
        {
          p: "Mange store koreanske sykehus har et International Health Care Center med personale som snakker engelsk og andre språk og hjelper med timebestilling og behandling. Korea Tourism Organization publiserer en oversikt, blant annet Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital og Seoul St. Mary's. De har åpent i kontortiden på hverdager – om natten og i helgene henvender du deg til en akuttmottakelse.",
        },
        { source: { label: "Korea Tourism Organization — nødsituasjoner og internasjonale klinikker", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Hvilket nummer du skal ringe" },
        {
          ul: [
            "119 — ambulanse (og redningstjeneste)",
            "1339 — Koreas smittevernmyndighet (KDCA), som har åpent hele døgnet for spørsmål om sykdommer og ved mistanke om smittsom sykdom. Det er ikke et ambulansenummer. Utenlandske statsborgere får hjelp via en trepartssamtale med 1330 eller 1345",
            "1330 — Korea Travel Helpline, for tolking og turistinformasjon (+82-2-1330 fra utlandet)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — kundesenter 1339 (på koreansk)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Legemidler du har med deg, er et eget spørsmål: for enkelte vanlige reseptbelagte legemidler kreves tillatelse før reisen. Se siden om å ta med legemidler.",
        },
      ],
      faq: [
        { q: "Er helsehjelp gratis for turister i Korea?", a: "Nei. Korttidsbesøkende omfattes ikke av Koreas nasjonale helseforsikring og betaler behandlingen selv; en reiseforsikring anbefales derfor sterkt." },
        { q: "Er 1339 et nødnummer?", a: "Ikke for ambulanse. 1339 er smittevernmyndighetens linje for spørsmål om sykdommer og ved mistanke om smitte. For ambulanse ringer du 119." },
      ],
    },
    {
      slug: "nodnumre-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Nødnumre i Korea: 112, 119 og hjelp på engelsk",
      description: "112 for politiet, 119 for redningstjeneste og ambulanse. Hvilke linjer som tilbyr tolking (norsk finnes ikke), appen Emergency Ready og varsler på telefonen.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "helsehjelp-korea", "mobil-og-simkort"],
      blocks: [
        { h2: "Numrene" },
        {
          ul: [
            "112 — politiet",
            "119 — redningstjeneste og ambulanse",
            "1339 — spørsmål om smittsomme sykdommer (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: turistinformasjon, tolking og klager, per telefon eller chat (+82-2-1330 fra utlandet)",
            "1345 — Immigration Contact Center ved Koreas justisdepartement (+82-2-1345 fra utlandet)",
          ],
        },
        { source: { label: "Korea Tourism Organization — nødsituasjoner", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Hjelp på ditt eget språk" },
        {
          ul: [
            "1345: koreansk, kinesisk og engelsk kl. 9–22; vietnamesisk, thai, japansk, mongolsk, indonesisk/malayisk, fransk, bengali, urdu, russisk, nepali, khmer, burmesisk, tysk, spansk, filippinsk, arabisk og singalesisk kl. 9–18. Norsk er ikke blant språkene: vi anbefaler at du bruker engelsk. Samtalene er ikke gratis",
            "112: siden mars 2024 tilbyr politiets linje tolking på engelsk og kinesisk hele døgnet via trepartssamtale",
            "1330: Korea Tourism Organization oppgir engelsk, japansk, kinesisk, russisk, vietnamesisk, thai, malayisk og indonesisk – ikke norsk",
            "119 tar også imot meldinger via SMS, med foto eller video – nyttig når det er vanskelig å snakke",
          ],
        },
        { source: { label: "Korean Culture and Information Service — tolking hele døgnet for 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (på koreansk)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Appen Emergency Ready og varsler på telefonen" },
        {
          p: "Den koreanske regjeringens app Emergency Ready viser katastrofevarsler, tilfluktsrom, nærmeste akuttmottak og politistasjoner samt instruksjoner for førstehjelp. Korea Tourism Organization oppgir at den finnes på 22 språk, blant annet engelsk, kinesisk, tysk og fransk. Uavhengig av dette oppgir de mest presserende nødmeldingene via SMS, som sendes til alle telefoner i et område, siden februar 2024 type katastrofe og et jordskjelvs styrke også på engelsk, ikke bare på koreansk.",
        },
        { source: { label: "Korea Tourism Organization — nyttige apper og tjenester", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Koreas innenriks- og sikkerhetsdepartement — engelsk i nødvarsler, 28. februar 2024 (på koreansk)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Sivilforsvarsøvelser" },
        {
          p: "I Korea holdes det jevnlig sivilforsvarsøvelser: sirener lyder, trafikken stanser og folk henvises til tilfluktsrom, ofte på T-banestasjoner eller i underjordiske parkeringsanlegg. For anbefalinger til reisende, les ditt eget utenriksdepartements reiseinformasjon.",
        },
        {
          note: "Har du mistet noe? Politiet driver en portal for hittegods, lost112.go.kr, på koreansk, engelsk, japansk og kinesisk.",
        },
      ],
      faq: [
        { q: "Hva er nødnummeret i Korea?", a: "112 for politiet, 119 for redningstjeneste og ambulanse." },
        { q: "Finnes det en hjelpelinje på norsk i Korea?", a: "Nei. Verken Immigration Contact Center 1345 eller Korea Travel Helpline 1330 tilbyr norsk; vi anbefaler at du bruker engelsk. Politiets linje 112 tilbyr tolking hele døgnet på engelsk og kinesisk." },
      ],
    },
  ],
};
