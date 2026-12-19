import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Dansk – praktiske sider efter ankomsten (oversættelse af data/pages-practical.ts efter modellen de-practical.ts, 2026-12-19).
 * Læsere: indehavere af dansk pas. Tiltale: du (som på danske myndigheders hjemmesider).
 * Danmark er fritaget for K-ETA til EXEMPT_UNTIL (K-ETA-meddelelse 2026-11-23) → indrejsekort er nødvendigt;
 * Danmark er på listen over de 42 e-gate-lande.
 * ⚠️ Tal kun via F. Ændr ikke fakta – kun sproget.
 * ⚠️ Ingen påstande om dansk kørekort, sygesikringsaftaler Danmark–Korea eller Udenrigsministeriets rejsevejledning.
 * ⚠️ 1345 og 1330: dansk er ikke blandt sprogene → anbefal engelsk.
 * Fakta og kilder: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Lokaliserede skrivemåder. ⚠️ Værdierne svarer til FACTS (indfør ikke andre oplysninger). */
const EXEMPT_UNTIL = "31. december 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16. marts 2026"; // = F.egateSince
const POWERBANK_SINCE = "20. april 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 liter"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12. oktober 2026";
/** Side tilføjet 2026-11-15 (lufthavne-korea), kontrolleret mod officielle kilder på den dato */
const CHECKED_NEW = "15. november 2026";
/** Side, der angiver slutdatoen for fritagelsen, kontrolleret 2026-12-19 */
const CHECKED_EXEMPT = "19. december 2026";
const ADDED = "2026-12-19";

export const daPractical: PracticalPack = {
  ui: { faq: "Ofte stillede spørgsmål", source: "Kilde", related: "Flere emner" },
  articles: [
    {
      slug: "ankomst-til-korea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Ankomst til Korea: praktisk vejledning for K-ETA-indehavere og fritagne rejsende",
      description:
        "K-ETA giver dig ret til at gå om bord. Det, der kommer bagefter – indrejsekort, e-gates, penge, momsrefusion, transport, sundhed, nødsituationer – kontrolleret mod officielle kilder.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["ankomstkort-og-e-gates", "keta-fritagelse-2027", "opholdets-laengde-korea"],
      blocks: [
        {
          p: `En K-ETA – eller den midlertidige fritagelse, som til og med ${EXEMPT_UNTIL} gælder for mange statsborgerskaber, herunder Danmark – afgør kun én ting: om du må gå om bord på et fly til Korea uden visum. Med dansk pas har du altså ikke brug for en K-ETA frem til denne dato; hvis fritagelsen ikke forlænges igen, forventes K-ETA at blive obligatorisk fra den 1. januar 2028. Hverken K-ETA eller fritagelsen siger noget om, hvad der sker i lufthavnen, hvad du må have med, hvordan du betaler, hvordan du kommer rundt, eller hvad du gør, hvis noget går galt. Det er emnet for disse sider. Hver side er kontrolleret mod den ansvarlige koreanske myndighed og henviser til den.`,
        },
        { h2: "Ved grænsen" },
        { links: ["ankomstkort-og-e-gates", "graensekontrol-ved-ankomst", "karantaene-foedevarer", "toldfri-graenser-korea", "keta-fritagelse-2027", "medicin-paa-rejsen", "rejse-med-boern", "pas-og-oplysninger"] },
        { h2: "Penge" },
        { links: ["penge-og-drikkepenge", "momsrefusion-korea"] },
        { h2: "Transport og forbindelse" },
        { links: ["lufthavne-korea", "offentlig-transport-t-money", "bilkoersel-i-korea", "mobil-og-simkort", "stikkontakter-og-spaending", "helligdage-korea"] },
        { h2: "Sundhed og sikkerhed" },
        { links: ["sundhedspleje-korea", "noedopkald-korea", "rygning-vape-alkohol"] },
        { h2: "Hjemrejsen" },
        { links: ["vaesker-og-powerbanks", "udrejse-og-genindrejse", "opholdets-laengde-korea"] },
        {
          note: "Et emne, som vi ikke har skrevet en selvstændig side om: passets gyldighed. Efter koreansk lov kræves et gyldigt pas; vi har ikke fundet nogen officiel minimumsgyldighed for den, der rejser ind uden visum. Flyselskaber og transitlande kan have deres egne regler, så kontrollér hos dem.",
        },
      ],
    },
    {
      slug: "lufthavne-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Koreas vigtigste internationale lufthavne: Incheon, Gimpo, Gimhae og Jeju",
      description:
        "Kontrollér terminalen i Incheon på din e-billet, regn med 1–2 timer til indrejsen, før du bestiller videre transport, og brug kun de officielle taxapladser.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "transit-gennem-korea", "offentlig-transport-t-money"],
      blocks: [
        {
          p: "De fleste internationale besøgende ankommer til Incheon International Airport, som drives af Incheon International Airport Corporation. Gimpo, Gimhae (Busan) og Jeju drives af Korea Airports Corporation.",
        },
        { h2: "Incheon: to terminaler" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "For Terminal 2 nævnes bl.a. Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan og Delta Air Lines",
            "For Terminal 1 nævnes bl.a. Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines og andre udenlandske flyselskaber",
            "Information: 1577-2600 (kl. 7–22, alle årets dage)",
          ],
        },
        {
          note: "Ifølge Incheon Lufthavn kan den faktiske terminal afvige på grund af codeshare-fly og andre aftaler mellem flyselskaber. Kontrollér terminalen på din e-billet.",
        },
        { h2: "Ankomst til Incheon" },
        {
          ul: [
            "Ankommer du til Concourse (satellitbygningen), kommer du til terminalen med pendultoget (kører døgnet rundt)",
            "Derefter følger grænsekontrollen. Ifølge Incheon Lufthavn udfylder kun ikke-registrerede udlændinge indrejsekortet; K-ETA-vejledningen oplyser, at indehavere af en K-ETA ikke skal indsende noget. Rejser du med dansk pas og uden K-ETA, skal du altså udfylde indrejsekortet",
            "Efter grænsekontrollen tager du rulletrappen ned til stueetagen og bagageudleveringen",
          ],
        },
        { h2: "Fra Incheon ind til byen" },
        {
          ul: [
            "Incheon Lufthavn anbefaler, at du regner med 1–2 timer efter landing til indrejseformaliteterne, når du bestiller offentlig transport",
            "Stationerne for Airport Railroad (AREX) ligger i Transportation Center på etage B1 i hver terminal. Ifølge linjekortet tager turen fra Terminal 1 til Gimpo Lufthavn ca. 44 minutter; i Gimpo kan du skifte til metrolinje 5 og 9, Gimpo Goldline og Seohae Line",
            "AREX forbinder også de to terminaler: ca. 6 minutter, 1.050 won – turen er betalingspligtig",
            "Busbilletter købes i Terminal 1 indendørs ved udgang 4 og 9 og udendørs ved udgang 4, 6, 7, 8, 11 og 13",
            "Taxa: Incheon Lufthavn advarer om, at ulovlig kundehvervning og overpriser fra call-van-køretøjer, der udgiver sig for at være taxaer, er almindelige, og anbefaler de officielle taxapladser",
            "Bagagelevering (T-Luggage): skranke over for check-in-skrankerne B på etage 3 i Terminal 1 og over for check-in-skrankerne H på etage 3 i Terminal 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seoul)" },
        {
          p: "Gimpo International Airport ligger på 112 Haneul-gil, Gangseo-gu, Seoul, og har separate terminaler til indenrigs- og udenrigsfly. Stationen Gimpo Airport forbinder Airport Railroad med metrolinje 5 og 9, Gimpo Goldline og Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Gimhae International Airport ligger i Gangseo-gu, Busan. En ny international terminal blev indviet i oktober 2007 og udvidet i juli 2017. Limousinebussen til Seomyeon og Bujeon afgår fra begge terminaler, den internationale og indenrigsterminalen, fra stoppested 3 i stueetagen.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport ligger på 2 Gonghang-ro, Jeju-si, Jeju-do. Limousinebus 600 standser uden for udgang 5",
            `Siden den 1. september 2022 skal rejsende fra lande, der er omfattet af K-ETA, have en K-ETA, før de går om bord på et fly eller skib til Jeju fra udlandet, medmindre en fritagelse gælder for dem – præcis som i resten af Korea. For danske pas gælder en sådan fritagelse i øjeblikket til og med ${EXEMPT_UNTIL}`,
            "Derudover findes der for Jeju en særlig visumfritagelse for turisme og transit med direkte internationalt fly eller skib, med et ophold på 30 dage, som er begrænset til øen. Visse statsborgerskaber er undtaget herfra; listen offentliggøres på Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Registrering til e-gates på ankomstdagen – som også er mulig for den, der rejser med dansk pas – er beskrevet på siden om indrejsekort og e-gates.",
        },
      ],
      faq: [
        { q: "Hvilken terminal i Incheon ankommer jeg til?", a: "Det afhænger af flyselskabet og kan afvige ved codeshare-fly. Ifølge Incheon Lufthavn skal du kontrollere terminalen på din e-billet." },
        { q: "Hvordan kommer jeg mellem Terminal 1 og Terminal 2 i Incheon?", a: "Med Airport Railroad. Incheon Lufthavn angiver ca. 6 minutter og en pris på 1.050 won; turen er betalingspligtig." },
      ],
    },
    {
      slug: "ankomstkort-og-e-gates",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Indrejsekort og e-gates i Korea: hvem udfylder hvad, hvem kommer hurtigere igennem",
      description: `Uden K-ETA udfylder du indrejsekortet (online fra ${F.earrivalDaysBefore} dage før). Siden ${EGATE_SINCE} kan rejsende fra ${F.egateMinAge} år fra ${F.egateCountries} lande bruge e-gates.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "rejse-med-boern", "keta-fritagelse-2027"],
      blocks: [
        {
          p: "To ting afgør, hvordan ankomsten til Korea forløber, og ingen af dem er K-ETA i sig selv: om du skal indsende et indrejsekort, og om du kan bruge de automatiske sluser i stedet for de bemandede skranker.",
        },
        { h2: "Hvem der skal indsende indrejsekort" },
        {
          p: "Som udgangspunkt indsender enhver udenlandsk statsborger et indrejsekort ved indrejse i Korea. Den vigtigste undtagelse for besøgende er en gyldig K-ETA: den, der har en sådan og rejser ind uden visum, behøver ikke udfylde kortet. Alle andre skal – også de, der ikke har brug for en K-ETA. For dig, der rejser med dansk pas, betyder det i øjeblikket: udfyld indrejsekortet.",
        },
        {
          ul: [
            `Statsborgere i lande med midlertidig fritagelse for K-ETA (til og med ${EXEMPT_UNTIL}, herunder Danmark) – kort påkrævet`,
            `Børn op til ${F.ketaChildMaxAge} år og voksne fra ${F.ketaSeniorMinAge} år, som er fritaget for K-ETA på grund af alder – kort påkrævet`,
            "Indehavere af visum – kort påkrævet (også hvis de har en K-ETA, men rejser ind på visummet)",
            "Indehavere af en gyldig K-ETA, der rejser ind uden visum – intet kort",
          ],
        },
        {
          note: "Det er den eneste praktiske fordel ved at søge om K-ETA, selv om man er fritaget: ifølge de koreanske myndigheder kan fritagne rejsende alligevel ansøge, betale gebyret og dermed slippe for indrejsekortet. Om det er udgiften værd, må den enkelte selv vurdere – selve kortet er gratis og udfyldes på få minutter.",
        },
        { h2: "e-Arrival card (elektronisk indrejsekort)" },
        {
          ul: [
            `Udfyldes på e-arrivalcard.go.kr fra ${F.earrivalDaysBefore} dage før ankomsten, regnet efter koreansk tid og inklusive ankomstdagen (ankomst den 31.: indsendelse den 29., 30. eller 31.)`,
            "Det er gratis. Den officielle hjemmeside fungerer i browseren på computer og mobil; der findes ingen app",
            "Det har samme gyldighed som papirkortet, som stadig findes for dem, der foretrækker det",
            `Det udløber ${F.earrivalValidHours} timer efter indsendelsen og ved grænsekontrollen: for hver indrejse udfylder du et nyt`,
            "Det kan også udfyldes efter landing, så længe du endnu ikke er nået frem til grænsekontrollens skranke",
            "Det er et andet system end K-ETA. Hjemmesider, der tilbyder begge mod betaling, er ikke officielle",
          ],
        },
        { source: { label: "Koreas justitsministerium — vejledning til e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Koreas justitsministerium — hvem der skal udfylde e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Fingeraftryk og foto" },
        {
          p: `Af udenlandske statsborgere fra ${F.biometricsMinAge} år tages der ved indrejsen aftryk af begge pegefingre og et ansigtsfoto. Børn under ${F.biometricsMinAge} år er undtaget.`,
        },
        { source: { label: "Korea Immigration Service — kontrol af udenlandske statsborgeres fingeraftryk", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "E-gates ved ankomst for besøgende" },
        {
          p: `Siden ${EGATE_SINCE} kan besøgende fra ${F.egateMinAge} år, der rejser ind uden visum fra ${F.egateCountries} lande og regioner, registrere sig ved ankomsten og derefter bruge de automatiske indrejsesluser. Danmark er et af dem: listen omfatter EU- og Schengenlandene og desuden bl.a. Storbritannien, Canada, Japan, Taiwan, Hongkong, Macao, Singapore, De Forenede Arabiske Emirater, Mexico, Australien og New Zealand. USA er ikke med.`,
        },
        {
          ul: [
            "Registreringsskrankerne findes i ankomsthallerne i lufthavnene i Incheon (Terminal 1 og 2) og Jeju",
            "Fremgangsmåden: passet scannes, fingeraftryk registreres, ansigtet registreres – derefter passerer du slusen",
            "Når du først er registreret, kan du bruge sluserne også ved senere rejser, også i andre lufthavne",
          ],
        },
        { h2: "E-gates ved udrejse" },
        {
          p: `Ved udrejsen er det enklere: korttidsbesøgende fra ${F.egateMinAge} år kan bruge udrejse-e-gates uden forudgående registrering.`,
        },
        { source: { label: `Pressemeddelelse fra Koreas justitsministerium, 16. marts 2026 — e-gates ved ankomst åbnes for ${F.egateCountries} lande (på koreansk, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "At bruge en e-gate ændrer ikke dit ophold. Hvor længe du må blive, afgøres stadig af den visumfritagelse, der gælder for dit land, og det er ikke K-ETA, der giver adgang til sluserne.",
        },
      ],
      faq: [
        {
          q: "Skal jeg udfylde indrejsekort, selv om Danmark er fritaget for K-ETA?",
          a: "Ja. Rejsende med midlertidig fritagelse samt børn og ældre, der er fritaget på grund af alder, skal indsende et indrejsekort – online (e-Arrival card) eller på papir. Kun indehavere af en gyldig K-ETA, der rejser ind uden visum, slipper for det.",
        },
        {
          q: "Kan danske statsborgere bruge e-gates ved ankomsten til Korea?",
          a: `Ja. Danmark er et af de ${F.egateCountries} lande og regioner, hvis statsborgere fra ${F.egateMinAge} år, der rejser ind uden visum, siden ${EGATE_SINCE} kan registrere sig ved ankomsten i Incheon eller Jeju og derefter bruge sluserne. USA er ikke på listen.`,
        },
        {
          q: "Er e-Arrival card det samme som K-ETA?",
          a: `Nej. e-Arrival card er en gratis indrejseerklæring, der gælder for én indrejse; K-ETA er en betalingspligtig rejsetilladelse, der gælder i op til ${F.validYears} år. Den officielle hjemmeside gør udtrykkeligt opmærksom på dette.`,
        },
      ],
    },
    {
      slug: "vaesker-og-powerbanks",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Hjemrejse fra Korea: ${LIQUID_ML}-reglen og højst ${F.powerBankMax} powerbanks`,
      description: `Håndbagage: væsker i beholdere på højst ${LIQUID_ML} i en pose på ${LIQUID_BAG}. Siden ${POWERBANK_SINCE} højst ${F.powerBankMax} powerbanks pr. person, ingen opladning om bord.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "momsrefusion-korea", "medicin-paa-rejsen"],
      blocks: [
        {
          p: "Reglerne for væsker ved sikkerhedskontrollen i koreanske lufthavne er de velkendte internationale. Nyheden i 2026 gælder powerbanks: Korea anvender nu en af de strengeste regler, og den er blevet vedtaget som international standard.",
        },
        { h2: "Væsker i håndbagagen (udenrigsfly)" },
        {
          ul: [
            `Hver beholder højst ${LIQUID_ML} – det er beholderens rumfang, der tæller, ikke hvor meget der er tilbage i den`,
            `Alle beholdere i en gennemsigtig, genlukkelig plastpose på højst ${LIQUID_BAG} pr. person`,
            "Hertil hører også flydende eller geléagtige fødevarer – også gochujang og kimchi",
            "På indenrigsfly i Korea er der ingen begrænsning for væsker",
          ],
        },
        { h2: "Undtagelser" },
        {
          ul: [
            `Artikler til spædbørn og børn op til ${F.babyItemsMaxAge} år – mælk, vand, juice, babymad, vådservietter – i den mængde, der er nødvendig under flyvningen`,
            `Flydende lægemidler over ${LIQUID_ML} (for eksempel insulin) med lægeerklæring eller recept på koreansk eller engelsk, i den mængde, der er nødvendig om bord; resten lægges i den indcheckede bagage`,
            "Væsker købt i taxfree-butikken i en hvilken som helst mængde, men kun i taxfree-butikkens forseglede pose, som ikke må åbnes, før du er gået om bord på flyet til den endelige destination",
          ],
        },
        {
          note: "Ved mellemlanding i en anden lufthavn gælder den lufthavns regler, og væsker kan blive frataget dig dér, selv om de blev godkendt i Incheon. Kontrollér hos flyselskabet, før du handler i taxfree-butikken forud for et tilslutningsfly.",
        },
        { source: { label: "Incheon International Airport — forbudte og begrænsede genstande (på koreansk)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — ofte stillede spørgsmål om begrænsede genstande (på koreansk)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Powerbanks fra og med ${POWERBANK_SINCE}` },
        {
          ul: [
            `Højst ${F.powerBankMax} powerbanks pr. person, hver på højst ${F.powerBankWh}`,
            "Powerbanks på mellem 100 og 160 Wh kræver flyselskabets godkendelse; over 160 Wh er de ikke tilladt",
            "Kun i håndbagagen – i indchecket bagage er powerbanks ikke tilladt",
            "Om bord må powerbanken hverken oplades eller bruges til at oplade telefonen eller andre enheder",
          ],
        },
        {
          p: "Korea indførte reglen efter en brand i en powerbank om bord på et fly fra Air Busan i januar 2025. Organisationen for international civil luftfart (ICAO) optog den 27. marts 2026 reglen i sine bestemmelser om farligt gods. Visse lande anvender allerede strengere regler, så kontrollér også dit flyselskabs grænser for hjemrejsen.",
        },
        { source: { label: "Koreas ministerium for land, infrastruktur og transport — regler for powerbanks, 8. april 2026 (på koreansk)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Man kan sommetider læse, at koreanske lufthavne skulle have lempet væskegrænsen takket være nye scannere. Vi har ikke fundet nogen bekræftelse af det på transportministeriets eller Incheon Lufthavns hjemmesider: dér angives fortsat ${LIQUID_ML}-reglen, og det er den, du bør gå ud fra.`,
        },
      ],
      faq: [
        {
          q: "Må jeg have kimchi med i håndbagagen?",
          a: `Kun i beholdere på højst ${LIQUID_ML} i posen på ${LIQUID_BAG} – Incheon Lufthavn betragter det som en flydende fødevare. Større mængder skal lægges i den indcheckede bagage.`,
        },
        {
          q: "Hvor mange powerbanks må jeg have med på et fly fra Korea?",
          a: `Siden ${POWERBANK_SINCE}: op til ${F.powerBankMax} pr. person, hver på højst ${F.powerBankWh}, kun i håndbagagen, og under flyvningen må de hverken oplades eller bruges.`,
        },
      ],
    },
    {
      slug: "penge-og-drikkepenge",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Penge i Korea: won, kort, drikkepenge og kontanter over ${F.cashDeclareOver}`,
      description: `Kort modtages næsten overalt, på markeder kræves der ofte kontanter, og drikkepenge er ikke kutyme. Kontanter og checks over ${F.cashDeclareOver} skal deklareres ved indrejsen.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "momsrefusion-korea", "offentlig-transport-t-money"],
      blocks: [
        { p: "Koreas valuta er won (KRW, ₩). Der findes sedler på 1.000, 5.000, 10.000 og 50.000 won og mønter på 10, 50, 100 og 500 won." },
        { h2: "Kort og kontanter" },
        {
          ul: [
            "Ifølge Korea Tourism Organization modtages Visa, Mastercard, American Express, JCB og UnionPay i de fleste butikker, hoteller og stormagasiner",
            "På traditionelle markeder og ved gadeboder modtages ofte kun kontanter – hav derfor kontanter med",
            "Genopladelige forudbetalte rejsekort som T-money fungerer også som betalingsmiddel hos tilsluttede forretninger, der viser kortets logo",
            "Veksl penge i en bank eller hos et autoriseret vekselkontor; bankerne har normalt åbent på hverdage kl. 9–16",
          ],
        },
        { source: { label: "Korea Tourism Organization — valuta og veksling", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Drikkepenge" },
        {
          p: "Korea Tourism Organization er klar: i Korea er drikkepenge hverken nødvendige eller forventede. Ekstra vand og genopfyldning af tilbehørsretter på restauranter er gratis.",
        },
        { source: { label: "Korea Tourism Organization — koreansk mad", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Mere end ${F.cashDeclareOver} med dig` },
        {
          p: `Hvis udenlandsk valuta, wonsedler og checks – også bankchecks i won – som du har med, tilsammen overstiger ${F.cashDeclareOver}, skal du deklarere det i tolden ved indrejsen. Du sætter kryds ved punkt 3 i toldangivelsen og angiver beløbet; tolden udsteder en deklarationsattest. Attesten kan ikke udstedes, efter at du har forladt indrejseområdet, så deklarationen skal ske ved ankomsten.`,
        },
        {
          ul: [
            "Det er en deklarationspligt, ikke en grænse – du må gerne have mere med, så længe du deklarerer det",
            `Hvis du ikke deklarerer, risikerer du en administrativ bøde på op til ${F.cashAdminFineMax}`,
            `Hvis det ikke-deklarerede beløb overstiger ${F.cashCriminalOver}, er det en strafbar handling (op til et års fængsel eller bøde)`,
            "Ved udrejsen må besøgende uden ny deklaration udføre op til det beløb, der blev deklareret ved indrejsen",
          ],
        },
        { source: { label: "Korea Customs Service — deklaration af udenlandsk valuta", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Loven om valutatransaktioner (Foreign Exchange Transactions Act) (på koreansk)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Giver man drikkepenge på restauranter i Korea?", a: "Nej. Ifølge Korea Tourism Organization er drikkepenge i Korea hverken nødvendige eller forventede." },
        {
          q: "Hvor mange kontanter må jeg have med til Korea?",
          a: `Der er ingen øvre grænse. Hvis udenlandsk valuta, wonsedler og checks tilsammen overstiger ${F.cashDeclareOver}, skal beløbet dog deklareres i tolden ved indrejsen.`,
        },
      ],
    },
    {
      slug: "momsrefusion-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Momsrefusion i Korea: fra ${F.taxRefundMin} – også direkte i butikken`,
      description: `Besøgende får momsen refunderet fra ${F.taxRefundMin} pr. køb. Direkte i butikken: under ${F.immediateRefundPerPurchase} pr. køb, ${F.immediateRefundTotal} pr. rejse.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "penge-og-drikkepenge", "vaesker-og-powerbanks"],
      blocks: [
        {
          p: "I Korea er momsen inkluderet i priserne. Udenlandske besøgende kan få den refunderet for varer, som de tager med hjem, forudsat at de handler i en tilsluttet taxfree-butik, og at varerne forlader Korea inden for den angivne frist.",
        },
        { h2: "Hvem der har ret til refusion" },
        {
          ul: [
            "Personer, der ikke er bosat i Korea – Korea Tourism Organization beskriver dem som udenlandske statsborgere, der opholder sig i Korea i kortere tid end seks måneder",
            "Personer bosat i Korea, virksomheder samt diplomatisk og militært personale udstationeret i Korea har ikke ret til refusion",
          ],
        },
        { h2: "Reglerne" },
        {
          ul: [
            `Mindst ${F.taxRefundMin} pr. køb (inklusive afgift) i en butik, der tilbyder taxfree-shopping`,
            `Varerne skal forlade Korea inden for ${F.taxRefundExportMonths} måneder fra købet`,
            "Undtaget er tobaksvarer, euforiserende lægemidler og varer, der er omfattet af import- eller eksportforbud",
          ],
        },
        { h2: "Direkte refusion i butikken" },
        {
          p: `Mange butikker trækker afgiften fra direkte ved kassen. Det er kun muligt, hvis hvert enkelt køb er under ${F.immediateRefundPerPurchase}, og hvis købene med direkte refusion tilsammen ikke overstiger ${F.immediateRefundTotal} under rejsen. Over disse grænser skal refusionen søges efterfølgende.`,
        },
        { h2: "Refusion i lufthavnen eller i byen" },
        {
          ul: [
            "Hav pas, kvitteringer og varer (uåbnede og ubrugte) klar, når du forlader Korea – tolden kan bede om at se dem",
            "I lufthavne med toldkiosker indtaster du pasoplysninger og kvitteringer i kiosken; til toldens skranke går du kun, hvis du udtages til kontrol",
            `Refusionsskranker i byen modtager kvitteringer på op til ${F.downtownRefundCap} hver; i lufthavne og færgeterminaler er der ingen grænse`,
          ],
        },
        { source: { label: "Korea Customs Service — afgiftsrefusion", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — taxfree og afgiftsrefusion", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Særlige momsregler for udenlandske turister – præsidentielt dekret (på koreansk)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Spørg i butikken, hvor stor refusionen bliver, ikke i en vejledning: beløbet afhænger af købet og af refusionsoperatøren, og vi har ikke fundet nogen officiel tabel at gengive.",
        },
      ],
      faq: [
        { q: "Fra hvilket beløb har jeg ret til momsrefusion i Korea?", a: `Fra ${F.taxRefundMin} pr. køb, inklusive afgift, i en tilsluttet taxfree-butik.` },
        {
          q: "Kan jeg få refusionen direkte i butikken?",
          a: `Ja, i butikker, der tilbyder ordningen – hvis købet er under ${F.immediateRefundPerPurchase}, og de direkte refusioner under rejsen tilsammen ikke overstiger ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "medicin-paa-rejsen",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Medicin med til Korea: hvad der skal godkendes før rejsen",
      description: `Almindelig medicin: op til ${F.medsBottles} pakninger eller ${F.medsMonths} måneders behandling. ADHD-medicin, kodein, sovemidler og andre narkotikaklassificerede stoffer kun med tilladelse.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "sundhedspleje-korea", "vaesker-og-powerbanks"],
      blocks: [
        {
          p: "De fleste rejsende har nogle pakninger almindelig medicin med og behøver ikke bekymre sig. Et mindretal har dog noget med, som efter koreansk lov er narkotikaklassificeret – ofte et helt almindeligt lægemiddel i hjemlandet – og det kræver en tilladelse før rejsen, ikke en deklaration i lufthavnen.",
        },
        { h2: "Almindelig medicin til eget brug" },
        {
          ul: [
            `Op til ${F.medsBottles} pakninger eller op til ${F.medsMonths} måneders behandling efter ordineret dosering`,
            `Den indgår i den toldfri grænse på ${F.customsGoodsAllowance} – den kommer ikke oven i den`,
            "Visse lægemidler, som tolden vurderer har risiko for misbrug (for eksempel visse lægemidler mod rejsningsproblemer), er begrænset til recept fra en koreansk læge",
          ],
        },
        { source: { label: "Tolden i Incheon — lægemidler ved indrejse (på koreansk)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Lægemidler med narkotiske eller psykotrope stoffer" },
        {
          p: "Hvis et lægemiddel indeholder et narkotisk eller psykotropt stof, behandles det som sådant efter koreansk lov – også hvis det er håndkøbsmedicin eller ordineret af en læge i hjemlandet. Den, der indfører det uden forhåndstilladelse fra ministeriet for fødevare- og lægemiddelsikkerhed (MFDS), kan blive retsforfulgt.",
        },
        {
          p: "Den koreanske told nævner blandt andet følgende stoffer:",
        },
        {
          ul: [
            "Kodein, morfin, oxycodon, tapentadol, metadon",
            "Methylphenidat og amfetaminer – almindelige ADHD-lægemidler",
            "Zolpidem, alprazolam, diazepam, lorazepam, clonazepam – sovemidler og angstdæmpende lægemidler",
            "Dextromethorphan – findes i visse lægemidler mod hoste og forkølelse",
          ],
        },
        { h2: "Sådan får du tilladelse" },
        {
          ul: [
            "Tilladelsen skal søges før rejsen, online hos MFDS via portalen nedrug.mfds.go.kr (ansøgning om indførsel af narkotika til personlig medicinsk brug)",
            "Du skal bruge en kopi af rejsedokumenterne, et dokument med lægemidlet, mængden, opholdets længde og formålet samt en lægelig diagnose (fra en koreansk eller udenlandsk behandlingsinstitution) – eller en eksporttilladelse udstedt af afrejselandets regering",
            "Reglen gælder på samme måde for koreanere og udenlandske statsborgere",
          ],
        },
        { source: { label: "Korea Customs Service — lægemidler med narkotiske stoffer (på koreansk)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministeriet for fødevare- og lægemiddelsikkerhed (MFDS) — indførsel af narkotika til personlig medicinsk brug", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Cannabis og CBD" },
        {
          p: "At indføre et hvilket som helst cannabisprodukt til Korea – også CBD-olie og patroner til e-cigaretter – er strafbart. Det gælder også, selv om sådanne produkter er lovlige i hjemlandet.",
        },
        {
          note: "Vi ved ikke, hvor lang tid MFDS skal bruge til sin afgørelse: myndigheden offentliggør ingen sagsbehandlingstider. Ansøg så tidligt som muligt, og spørg MFDS før afrejse, hvis du er i tvivl om, hvorvidt et stof er narkotikaklassificeret.",
        },
      ],
      faq: [
        {
          q: "Må jeg have ADHD-medicin med til Korea?",
          a: "Methylphenidat og amfetaminer er narkotikaklassificerede i Korea. Før rejsen kræves der tilladelse fra ministeriet for fødevare- og lægemiddelsikkerhed, som søges online sammen med en lægelig diagnose.",
        },
        {
          q: "Er CBD-olie tilladt i Korea?",
          a: "Nej. Ifølge den koreanske told er det strafbart at indføre et hvilket som helst cannabisprodukt, også CBD-olie og patroner til e-cigaretter.",
        },
      ],
    },
    {
      slug: "rygning-vape-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Rygning, e-cigaretter og alkohol i Korea: fra ${F.customsAgeMin} år efter fødselsår, ${F.smokingFine} i bøde`,
      description: `Alkohol og tobak må købes fra det år, man fylder ${F.customsAgeMin}. At ryge eller vape, hvor det er forbudt, koster ${F.smokingFine}. Promillegrænse: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "bilkoersel-i-korea", "penge-og-drikkepenge"],
      blocks: [
        { h2: "Aldersgrænsen" },
        {
          p: `Det er forbudt at sælge alkohol og tobak til personer under ${F.customsAgeMin} år. I Korea regnes alderen efter fødselsår: fra den 1. januar i det år, man fylder ${F.customsAgeMin}, regnes man som voksen i denne henseende. Sælgere skal kontrollere alder og identitet, så hav passet med.`,
        },
        { source: { label: "Loven om beskyttelse af unge (Juvenile Protection Act) (på koreansk)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Hvor man ikke må ryge" },
        {
          p: "Store dele af det offentlige rum er røgfrie ved lov. Loven om fremme af folkesundheden (National Health Promotion Act) erklærer hele bygninger for røgfrie, bl.a.:",
        },
        {
          ul: [
            "Venteområder og perroner i lufthavne, på jernbane- og busstationer, gangtunneler og større transportmidler",
            "Hoteller og andre overnatningssteder for turister",
            "Restauranter, caféer og bagerier over et vist areal",
            "Hospitaler, skoler og offentlige toiletter",
            "Andre steder, som kommunerne fastsætter i lokale forskrifter – ofte parker, busstoppesteder og gader",
          ],
        },
        {
          p: `Den, der ryger på et røgfrit sted, betaler en bøde på ${F.smokingFine} (i områder fastsat af kommunerne op til dette beløb).`,
        },
        { h2: "Også e-cigaretter" },
        {
          p: "Siden den 24. april 2026 regner koreansk lov også produkter med naturligt eller syntetisk nikotin som tobak. Sundhedsministeriet bekræfter, at e-cigaretter med syntetisk nikotin er omfattet af samme forbud som cigaretter.",
        },
        { source: { label: "Koreas ministerium for sundhed og velfærd — e-cigaretter med syntetisk nikotin, 23. juni 2026 (på koreansk)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Loven om fremme af folkesundheden (National Health Promotion Act) (på koreansk)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkohol på offentlige steder" },
        {
          p: "Der er intet landsdækkende forbud mod at drikke alkohol på offentlige steder. Kommunerne kan ved lokale forskrifter indrette alkoholfrie zoner med bøder på op til 100.000 won, så vær opmærksom på skiltningen i parker og lignende steder.",
        },
        { h2: "Alkohol og trafik" },
        {
          p: `Grænsen er en alkoholkoncentration i blodet på ${BAC} og gælder for cykel lige så vel som for bil.`,
        },
        { source: { label: "Koreas færdselslov (Road Traffic Act) (på koreansk)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `For indførsel af cigaretter og alkohol til Korea gælder de toldfri mængder (${F.customsCigarettes} cigaretter; alkohol op til ${F.customsAlcoholLitres} liter og ${F.customsAlcoholValue}); rejsende under ${F.customsAgeMin} år har ingen toldfri mængde for nogen af delene.`,
        },
      ],
      faq: [
        { q: "Fra hvilken alder må man drikke alkohol i Korea?", a: `Fra ${F.customsAgeMin} år, regnet efter fødselsår: fra den 1. januar i det år, man fylder ${F.customsAgeMin}, må man købe alkohol og tobak.` },
        { q: "Må man vape, hvor det er forbudt at ryge?", a: "Nej. E-cigaretter, også væsker med syntetisk nikotin, regnes som tobak og må ikke bruges på røgfrie steder." },
      ],
    },
    {
      slug: "rejse-med-boern",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Til Korea med børn: op til ${F.ketaChildMaxAge} år ingen K-ETA, men et indrejsekort`,
      description: `Børn, der på indrejsedagen er højst ${F.ketaChildMaxAge} år, har ikke brug for en K-ETA, men et indrejsekort. Hvad der gælder for familier ved grænsen og under flyvningen.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "ankomstkort-og-e-gates", "vaesker-og-powerbanks", "keta-fritagelse-2027"],
      blocks: [
        { h2: "K-ETA: fritagelse på grund af alder" },
        {
          p: `Siden den 3. juli 2023 er rejsende, der på indrejsedagen til Korea er ${F.ketaChildMaxAge} år eller yngre – eller ${F.ketaSeniorMinAge} år eller ældre – fritaget for kravet om K-ETA. Det er alderen på indrejsedagen, der tæller: den, der fylder 18 før ankomsten, skal have sin egen K-ETA, medmindre statsborgerskabet er omfattet af den midlertidige fritagelse til og med ${EXEMPT_UNTIL}, som i øjeblikket gælder danske pas.`,
        },
        { source: { label: "K-ETA — meddelelse om fritagelse på grund af alder (på koreansk)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Indrejsekortet er stadig påkrævet" },
        {
          p: "Da fritagne børn ikke har nogen K-ETA, skal de indsende et indrejsekort – online via e-Arrival card eller på papir. Børn under 14 år kan ikke være hovedansøger, så en forælder udfylder kortet for familien; gruppetilmeldinger for flere end 9 personer kan kun foretages fra en computer.",
        },
        {
          p: "Ifølge den officielle K-ETA-meddelelse kan rejsende, der er fritaget på grund af alder, alligevel søge om K-ETA (og betale gebyret), hvis de ønsker at få fordelene, for eksempel at slippe for indrejsekortet.",
        },
        { source: { label: "Koreas justitsministerium — hvem der skal udfylde e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Ved grænsekontrollen" },
        {
          ul: [
            `Børn under ${F.biometricsMinAge} år afgiver hverken fingeraftryk eller ansigtsfoto ved indrejsen`,
            `E-gates ved ankomst er forbeholdt besøgende fra ${F.egateMinAge} år – familier deler sig ofte: de voksne går gennem slusen, børnene til den bemandede skranke`,
          ],
        },
        { h2: "På hjemrejsen" },
        {
          p: `Artikler til børn op til ${F.babyItemsMaxAge} år – mælk, vand, juice, babymad, vådservietter – må medbringes i kabinen ud over ${LIQUID_ML}-grænsen, i den mængde, der er nødvendig under flyvningen.`,
        },
        {
          note: "Vi har ikke fundet noget officielt koreansk krav om forældresamtykke, når et barn rejser alene eller med kun den ene forælder. Flyselskaber eller myndighederne i afrejselandet kan alligevel kræve det, så kontrollér hos dem.",
        },
      ],
      faq: [
        { q: "Skal mit barn have K-ETA til Korea?", a: `Nej, hvis barnet på indrejsedagen er ${F.ketaChildMaxAge} år eller yngre. Den, der er fyldt 18 på indrejsedagen, skal have sin egen – medmindre statsborgerskabet er midlertidigt fritaget, som danske pas til og med ${EXEMPT_UNTIL}.` },
        { q: "Skal mit barn have et indrejsekort?", a: "Ja. Børn uden K-ETA indsender et indrejsekort; en forælder kan udfylde det for dem på hjemmesiden for e-Arrival card." },
      ],
    },
    {
      slug: "offentlig-transport-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Transport i Korea: T-money, kontantfrie busser og Seouls Climate Card",
      description: "Et forudbetalt kort gælder næsten overalt. Mange busser modtager ikke kontanter, og fra og med den 1. oktober 2026 gælder Seouls Climate Card kun inden for Seoul.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "penge-og-drikkepenge", "mobil-og-simkort"],
      blocks: [
        {
          p: "Korea er et af de få lande, hvor du med et enkelt forudbetalt kort kan rejse næsten overalt med bus, metro og taxa. For besøgende er det mest praktisk at købe et allerede den første dag.",
        },
        { h2: "T-money- og EZL-kort" },
        {
          ul: [
            "Ifølge Korea Tourism Organization fungerer T-money- og EZL-kortene i praksis i al offentlig transport i Korea: metro, bybusser, ekspres- og regionalbusser, taxaer og tog",
            "De købes i nærbutikker i hele landet og ved informationsskrankerne i Seouls metro (linje 1–8); selve kortet koster 3.000–5.000 won",
            "De oplades i billetautomaterne i metroen eller i nærbutikker",
            "Den, der betaler med kortet, får rabat ved skift mellem bus og metro; den, der betaler kontant, får det ikke",
          ],
        },
        { source: { label: "Korea Tourism Organization — rejsekort", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Mange busser modtager ikke kontanter" },
        {
          p: "Koreanske byer går over til kontantfri buskørsel. Seoul angiver 183 kontantfrie linjer (januar 2026), mens andre busser i Seoul stadig modtager kontanter. Ifølge Korea Tourism Organization er alle bybusser i Incheon, Daegu og Gwangju kontantfrie. Reglerne for gratis skift er også forskellige fra by til by: Seoul tillader op til fire gratis skift, Busan to.",
        },
        { source: { label: "Seoul by — kontantfrie buslinjer, januar 2026 (på koreansk)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — bybusser", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Korttidsbilletter med Seouls Climate Card" },
        {
          ul: [
            "Billetter med ubegrænset antal ture i 1, 2, 3, 5 eller 7 dage, til priser fra 5.000 til 20.000 won, på et fysisk kort, der koster 3.000 won",
            "Billetten gælder fra opladningen – den kan ikke oplades på forhånd til en senere dato",
            "Fra og med den 1. oktober 2026 gælder den for metroen inden for Seoul, for by- og områdebusser registreret i Seoul (også natbusser og ringlinjer) samt for afstigning ved Terminal 1 og 2 i Incheon Lufthavn",
            "Områder uden for Seoul, som tidligere var omfattet – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju m.fl. – er ikke længere omfattet",
            "Siden den 17. marts 2026 modtager de nye billetautomater på linje 1–8 i Seouls metro udenlandske Visa- og Mastercard-kort til køb og opladning af billetten, med et gennemsnitligt gebyr på 3,7 %",
          ],
        },
        { source: { label: "Seoul by — Climate Card-billetternes gyldighedsområde fra og med den 1. oktober 2026 (på koreansk)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Seoul by — udenlandske kort i billetautomater fra og med den 17. marts 2026 (på koreansk)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Visse engelsksprogede sider, også officielle, beskriver stadig Climate Cards gamle gyldighedsområde og oplyser, at udenlandske kort ikke kan bruges. Aktuelle oplysninger findes i Seoul bys meddelelser fra oktober 2026, som er angivet ovenfor.",
        },
      ],
      faq: [
        { q: "Fungerer T-money også uden for Seoul?", a: "Ja. Ifølge Korea Tourism Organization fungerer T-money- og EZL-kortene i praksis i al offentlig transport i landet, også i taxaer og tog." },
        { q: "Kan man betale bussen kontant i Korea?", a: "Ikke altid. Mange bybusser er kontantfrie – 183 linjer i Seoul og, ifølge Korea Tourism Organization, alle bybusser i Incheon, Daegu og Gwangju. Skaf derfor et rejsekort på forhånd." },
      ],
    },
    {
      slug: "mobil-og-simkort",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM-kort eller eSIM i Korea: glem ikke passet",
      description: "Koreanske mobiloperatører skal kontrollere identiteten – for besøgende med passet. Hvor du finder forudbetalte SIM-kort og eSIM, og hvad der ændres i 2026.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "offentlig-transport-t-money", "noedopkald-korea"],
      blocks: [
        { h2: "Hvor du køber det" },
        {
          ul: [
            "De koreanske mobiloperatørers roamingcentre i de største internationale lufthavne – Incheon, Gimpo, Gimhae og Jeju – sælger forudbetalte SIM-kort (USIM) og udleverer SIM-kort bestilt online",
            "I Terminal 1 i Incheon har alle tre operatører roamingcentre, der har åbent døgnet rundt på ankomstetagen",
            "Også de store nærbutikskæder sælger fysiske USIM-kort, men udvalget varierer fra butik til butik",
            "eSIM købes online og aktiveres med en QR-kode – kontrollér først, at din telefon understøtter eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektricitet og kommunikation", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — telekommunikationstjenester", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Identitetskontrol er lovpligtig" },
        {
          p: "Koreansk lov pålægger mobiloperatørerne at kontrollere identiteten hos alle, der tegner et abonnement – også via forhandlere og butikker – og tillader dem at afvise aftalen, hvis kunden nægter. For udenlandske statsborgere er passet et af de godkendte dokumenter. Tag det derfor med, når du køber SIM-kort.",
        },
        { source: { label: "Gennemførelsesbekendtgørelsen til telekommunikationsloven, artikel 37-7 (på koreansk)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Hvad der er ændret i 2026" },
        {
          ul: [
            "Korea skærper aktiveringen af mobilabonnementer for at modvirke svindel. Siden den 6. juli 2026 indføres der gradvist en ansigtskontrol ved aktivering med koreansk id-kort eller kørekort",
            "Ifølge ministeriet for videnskab og IKT er antallet af abonnementer, som en udenlandsk statsborger kan aktivere med et pas, reduceret fra to til ét",
            "Fotokontrollen forventes udvidet til id-dokumenter for udenlandske statsborgere i andet halvår 2026 og til pas i 2027",
          ],
        },
        { source: { label: "Koreas ministerium for videnskab og IKT — tiltag mod ulovlig brug af mobilabonnementer, 30. juni 2026 (på koreansk)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Vi angiver ingen priser og anbefaler ingen operatører. Om et bestemt eSIM kun med data kræver pas, afhænger af produktet; den lovpligtige identitetskontrol gælder aftaler med koreanske mobiloperatører.",
        },
      ],
      faq: [
        { q: "Skal jeg bruge pas for at købe et SIM-kort i Korea?", a: "Ja. Koreansk lov pålægger mobiloperatørerne at kontrollere kundernes identitet, og for udenlandske statsborgere er passet et godkendt dokument." },
        { q: "Kan jeg købe et SIM-kort i Incheon Lufthavn?", a: "Ja. Operatørernes roamingcentre i Incheon sælger forudbetalte SIM-kort; i Terminal 1 har alle tre operatører centre, der har åbent døgnet rundt på ankomstetagen." },
      ],
    },
    {
      slug: "stikkontakter-og-spaending",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Stikkontakter og spænding i Korea: 220 V, 60 Hz, to runde ben",
      description: "Koreas stikkontakter: to runde ben, 220 volt, 60 hertz. Danske stik med to runde ben passer som regel uden adapter – det bør du kontrollere på opladeren.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "mobil-og-simkort"],
      blocks: [
        {
          p: "Standardspændingen i Korea er 220 volt ved 60 hertz, og stikkontakterne i hjemmene har to runde huller. En turistside fra byen Gangneung angiver disse stikkontakter som type C og F – samme typer som i store dele af det kontinentale Europa, for eksempel i Tyskland, Frankrig, Østrig, Spanien og Grækenland.",
        },
        { h2: "Hvad det betyder for dine apparater" },
        {
          ul: [
            "Stik fra det kontinentale Europa med to runde ben, altså også de fleste stik fra Danmark, passer som regel uden adapter",
            "Stik med flade ben – som i Storbritannien, USA, Fastlandskina, Taiwan og mange andre lande – kræver en adapter",
            "Se på mærkaten på din oplader: står der INPUT 100–240V, fungerer den med 220 V. Står der kun 110 V eller 120 V, er den ikke beregnet til den koreanske spænding",
            "Hoteller låner sommetider adaptere ud eller sælger dem; de findes også i lufthavne, større butikker og nærbutikker",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektricitet og kommunikation", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Gennemførelsesforskrifter til elloven, bilag 3 – standardspænding og frekvens (på koreansk, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Hvilke stikkontakter findes der i Korea?", a: "Stikkontakter til stik med to runde ben (type C og F) – som i de fleste lande i det kontinentale Europa. Spændingen er 220 V ved 60 Hz." },
        { q: "Skal jeg bruge en adapter i Korea til danske stik?", a: "Stik med to runde ben passer som regel uden adapter. Kontrollér alligevel INPUT-oplysningen på opladerens mærkat: med 100–240 V fungerer den med 220 V." },
      ],
    },
    {
      slug: "helligdage-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Helligdage i Korea: resten af 2026 og året 2027",
      description: "Koreas officielle helligdage for slutningen af 2026 og hele 2027, med Seollal, Chuseok og erstatningsfridage – og to helligdage, der blev indført i 2026.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "offentlig-transport-t-money", "opholdets-laengde-korea"],
      blocks: [
        {
          p: "De koreanske helligdage er fastsat ved lov, og de, der følger månekalenderen, falder på forskellige datoer hvert år. Regeringen offentliggør den officielle kalender for hvert år i den officielle statstidende. To ændringer fra 2026 er vigtige: arbejdernes dag (1. maj) er blevet helligdag, ligesom alle nationale mærkedage – dermed er også forfatningsdagen (17. juli) igen helligdag.",
        },
        { h2: "Resten af 2026" },
        { ul: ["Fredag den 25. december — juledag"] },
        { h2: "2027 (officiel kalender)" },
        {
          ul: [
            "1. januar (fre) — nytårsdag",
            "6.–8. februar (lør–man) — Seollal (månenytår), med erstatningsfridag 9. februar (tir)",
            "1. marts (man) — uafhængighedsbevægelsens dag",
            "1. maj (lør) — arbejdernes dag, erstatningsfridag 3. maj (man)",
            "5. maj (ons) — børnenes dag",
            "13. maj (tor) — Buddhas fødselsdag",
            "6. juni (søn) — mindedag for de faldne (ingen erstatningsfridag)",
            "17. juli (lør) — forfatningsdag, erstatningsfridag 19. juli (man)",
            "15. august (søn) — befrielsesdag, erstatningsfridag 16. august (man)",
            "14.–16. september (tir–tor) — Chuseok",
            "3. oktober (søn) — nationens grundlæggelsesdag, erstatningsfridag 4. oktober (man)",
            "9. oktober (lør) — Hangeuls dag, erstatningsfridag 11. oktober (man)",
            "25. december (lør) — juledag, erstatningsfridag 27. december (man)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — officiel kalender 2027, bekendtgørelse i den officielle statstidende 2026-0078 (på koreansk)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Forordningen om helligdage for offentlige myndigheder (på koreansk)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Hvad du kan forvente omkring Seollal og Chuseok" },
        {
          p: "De to store højtider efter månekalenderen varer tre dage hver, og mange rejser da hjem til deres hjemegn. Falder din rejse i denne periode, bør du bestille transport og overnatning i god tid. Loven fastsætter de offentlige myndigheders helligdage og overlader private virksomheders arbejdsdage til arbejdsretten: om en bestemt butik eller restaurant har åbent, afgøres altså af virksomheden selv. Kontrollér gerne på forhånd.",
        },
        {
          note: "Regeringen kan ved regeringsbeslutning indføre yderligere midlertidige helligdage, sommetider med kort varsel. Hvis en sådan bekendtgøres for 2027, opdaterer vi denne side.",
        },
      ],
      faq: [
        { q: "Hvornår falder Chuseok i 2027?", a: "Den 14.–16. september 2027 (tirsdag til torsdag) ifølge den officielle kalender, der er offentliggjort i den officielle statstidende." },
        { q: "Hvornår falder Seollal (månenytår) i 2027?", a: "Den 6.–8. februar 2027 med en erstatningsfridag tirsdag den 9. februar, fordi en af dagene falder på en søndag." },
      ],
    },
    {
      slug: "bilkoersel-i-korea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Bilkørsel i Korea: med internationalt kørekort, i et år",
      description: `Det nationale kørekort er ikke nok i sig selv: besøgende kører med internationalt kørekort i et år fra indrejsen. Højrekørsel, promillegrænse ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "rygning-vape-alkohol", "noedopkald-korea"],
      blocks: [
        {
          p: "Reglen, der overrasker mange: i Korea må du ikke køre bil med alene dit nationale kørekort. Den koreanske færdselssikkerhedsmyndighed (Road Traffic Authority) siger det udtrykkeligt.",
        },
        { h2: "Hvad der kræves" },
        {
          ul: [
            "Et internationalt kørekort (IDP) udstedt i henhold til Genèvekonventionen af 1949 eller Wienerkonventionen af 1968 om vejtrafik, eller",
            "Et IDP eller kørekort, der anerkendes i henhold til en bilateral aftale mellem Korea og det udstedende land",
            "Det gælder i et år fra datoen for indrejsen til Korea og kun for de køretøjskategorier, der er angivet",
            "Det giver ret til at leje bil, men ikke til at føre et erhvervskøretøj som en taxa eller en lejet lastbil",
          ],
        },
        {
          note: "Myndighederne i dit hjemland kan have mere specifikke oplysninger om anerkendelsen af dit kørekort. Læs også dit eget udenrigsministeriums rejsevejledning, og kontrollér hos biludlejningsfirmaet eller Road Traffic Authority før afrejse.",
        },
        { source: { label: "Koreas færdselslov, artikel 96 (på koreansk)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — udenlandske kørekort (på koreansk)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Leje af bil" },
        {
          p: "Ifølge Korea Tourism Organization kræver biludlejningsfirmaerne et IDP, pas og et kreditkort i førerens navn, og førerne skal være over 21 år. Nogle vil også se det nationale kørekort, så hav det med. Der er tale om firmaernes betingelser, ikke lovkrav; kontrollér dem hos det firma, du booker hos.",
        },
        { source: { label: "Korea Tourism Organization — bilkørsel i Korea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Færdselsregler" },
        {
          ul: [
            "Der er højrekørsel",
            "Alle i køretøjet skal bruge sikkerhedssele på alle pladser; små børn skal have autostol",
            `Promillegrænsen er en alkoholkoncentration i blodet på ${BAC} og gælder også for cykel. På politiets anmodning er det obligatorisk at afgive udåndingsprøve`,
            "Fører og passagerer på motorcykel skal bære hjelm",
            "Afstande angives i kilometer, hastigheder i km/t",
          ],
        },
      ],
      faq: [
        { q: "Må jeg køre bil i Korea med mit nationale kørekort?", a: "Ikke alene. Ifølge Road Traffic Authority er et kørekort udstedt i udlandet ikke tilstrækkeligt i sig selv. Besøgende skal have et internationalt kørekort i henhold til Genève- eller Wienerkonventionen eller et, der anerkendes i henhold til en bilateral aftale." },
        { q: "Hvor længe gælder et internationalt kørekort i Korea?", a: "Et år fra datoen for indrejsen til Korea (Koreas færdselslov, artikel 96)." },
      ],
    },
    {
      slug: "sundhedspleje-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Lægehjælp i Korea: du betaler selv – derfor er en forsikring nødvendig",
      description: "Turister er ikke omfattet af Koreas nationale sygesikring. Hospitaler med tolke, de rigtige numre at ringe til, og hvorfor en rejseforsikring er vigtig.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "noedopkald-korea", "medicin-paa-rejsen"],
      blocks: [
        { h2: "Ingen offentlig dækning for turister" },
        {
          p: "Koreas nationale sygesikring (National Health Insurance) omfatter først udenlandske statsborgere efter registrering som bosiddende (registrering af udlændinge) og et vist ophold i Korea, eller hvis de arbejder for en koreansk arbejdsgiver. Den, der rejser ind uden visum eller med en K-ETA, er ikke forsikret og betaler selv for behandlingen.",
        },
        {
          p: "Vi har ikke fundet nogen aftale, der giver turister gratis eller tilskudsberettiget behandling i Korea. En rejseforsikring, der også dækker hjemtransport, anbefales derfor kraftigt. For anbefalinger til rejsende fra dit land henvises til dit eget udenrigsministeriums rejsevejledning.",
        },
        { source: { label: "Loven om national sygesikring, artikel 109 (på koreansk)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Hospitaler med tolke" },
        {
          p: "Mange store koreanske hospitaler har et International Health Care Center med personale, der taler engelsk og andre sprog og hjælper med tidsbestilling og behandling. Korea Tourism Organization offentliggør en oversigt, bl.a. Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital og Seoul St. Mary's. De har åbent i kontortiden på hverdage – om natten og i weekenden henvender du dig til en skadestue.",
        },
        { source: { label: "Korea Tourism Organization — nødsituationer og internationale klinikker", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Hvilket nummer du skal ringe til" },
        {
          ul: [
            "119 — ambulance (og redningstjeneste)",
            "1339 — Koreas myndighed for smitteforebyggelse (KDCA), som har åbent døgnet rundt for spørgsmål om sygdomme og ved mistanke om smitsom sygdom. Det er ikke et ambulancenummer. Udenlandske statsborgere får hjælp via en trepartssamtale med 1330 eller 1345",
            "1330 — Korea Travel Helpline, til tolkning og turistinformation (+82-2-1330 fra udlandet)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — callcenter 1339 (på koreansk)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Medicin, som du har med, er et særskilt spørgsmål: for visse almindelige receptpligtige lægemidler kræves der tilladelse før rejsen. Se siden om medicin på rejsen.",
        },
      ],
      faq: [
        { q: "Er lægehjælp gratis for turister i Korea?", a: "Nej. Korttidsbesøgende er ikke omfattet af Koreas nationale sygesikring og betaler selv for behandlingen; en rejseforsikring anbefales derfor kraftigt." },
        { q: "Er 1339 et nødnummer?", a: "Ikke til ambulance. 1339 er smitteforebyggelsesmyndighedens linje for spørgsmål om sygdomme og ved mistanke om smitte. Til ambulance ringer du 119." },
      ],
    },
    {
      slug: "noedopkald-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Nødnumre i Korea: 112, 119 og hjælp på engelsk",
      description: "112 til politiet, 119 til redningstjeneste og ambulance. Hvilke linjer der tilbyder tolkning (dansk findes ikke), appen Emergency Ready og varsler på telefonen.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-korea", "sundhedspleje-korea", "mobil-og-simkort"],
      blocks: [
        { h2: "Numrene" },
        {
          ul: [
            "112 — politiet",
            "119 — redningstjeneste og ambulance",
            "1339 — spørgsmål om smitsomme sygdomme (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: turistinformation, tolkning og klager, pr. telefon eller chat (+82-2-1330 fra udlandet)",
            "1345 — Immigration Contact Center under Koreas justitsministerium (+82-2-1345 fra udlandet)",
          ],
        },
        { source: { label: "Korea Tourism Organization — nødsituationer", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Hjælp på dit eget sprog" },
        {
          ul: [
            "1345: koreansk, kinesisk og engelsk kl. 9–22; vietnamesisk, thai, japansk, mongolsk, indonesisk/malajisk, fransk, bengali, urdu, russisk, nepalesisk, khmer, burmesisk, tysk, spansk, filippinsk, arabisk og singalesisk kl. 9–18. Dansk er ikke blandt sprogene: vi anbefaler, at du bruger engelsk. Opkaldene er betalingspligtige",
            "112: siden marts 2024 tilbyder politiets linje tolkning på engelsk og kinesisk døgnet rundt via trepartssamtale",
            "1330: Korea Tourism Organization angiver engelsk, japansk, kinesisk, russisk, vietnamesisk, thai, malajisk og indonesisk – ikke dansk",
            "119 modtager også anmeldelser via sms, med foto eller video – nyttigt, når det er svært at tale",
          ],
        },
        { source: { label: "Korean Culture and Information Service — tolkning døgnet rundt for 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (på koreansk)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Appen Emergency Ready og varsler på telefonen" },
        {
          p: "Den koreanske regerings app Emergency Ready viser katastrofevarsler, beskyttelsesrum, nærmeste skadestuer og politistationer samt vejledning i førstehjælp. Korea Tourism Organization oplyser, at den findes på 22 sprog, bl.a. engelsk, kinesisk, tysk og fransk. Uafhængigt heraf angiver de mest presserende nødmeddelelser via sms, som sendes til alle telefoner i et område, siden februar 2024 katastrofens art og et jordskælvs styrke også på engelsk, ikke kun på koreansk.",
        },
        { source: { label: "Korea Tourism Organization — nyttige apps og tjenester", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Koreas ministerium for indenrigsanliggender og sikkerhed — engelsk i nødvarsler, 28. februar 2024 (på koreansk)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Beredskabsøvelser" },
        {
          p: "I Korea afholdes der jævnligt civile beredskabsøvelser: sirener lyder, trafikken standser, og folk henvises til beskyttelsesrum, ofte i metrostationer eller underjordiske parkeringskældre. For anbefalinger til rejsende henvises til dit eget udenrigsministeriums rejsevejledning.",
        },
        {
          note: "Har du mistet noget? Politiet driver en portal for hittegods, lost112.go.kr, på koreansk, engelsk, japansk og kinesisk.",
        },
      ],
      faq: [
        { q: "Hvad er alarmnummeret i Korea?", a: "112 til politiet, 119 til redningstjeneste og ambulance." },
        { q: "Findes der en hjælpelinje på dansk i Korea?", a: "Nej. Hverken Immigration Contact Center 1345 eller Korea Travel Helpline 1330 tilbyder dansk; vi anbefaler, at du bruger engelsk. Politiets linje 112 tilbyder tolkning døgnet rundt på engelsk og kinesisk." },
      ],
    },
  ],
};
