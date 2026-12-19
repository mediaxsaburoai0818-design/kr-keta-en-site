import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Svenska – praktiska sidor efter ankomsten (översättning av data/pages-practical.ts enligt modellen de-practical.ts, 2026-12-19).
 * Läsare: innehavare av svenskt pass. Tilltal: du (som på svenska myndigheters webbplatser).
 * Sverige är undantaget från K-ETA till EXEMPT_UNTIL (K-ETA-meddelande 2026-11-23) → ankomstkort behövs;
 * Sverige finns på listan över de 42 e-gate-länderna.
 * ⚠️ Siffror endast via F. Ändra inte fakta – bara språket.
 * ⚠️ Inga påståenden om svenskt körkort, sjukvårdsavtal Sverige–Korea eller UD:s reseråd.
 * ⚠️ 1345 och 1330: svenska finns inte bland språken → rekommendera engelska.
 * Fakta och källor: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Lokaliserade skrivningar. ⚠️ Värdena motsvarar FACTS (för inte in andra uppgifter). */
const EXEMPT_UNTIL = "31 december 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 mars 2026"; // = F.egateSince
const POWERBANK_SINCE = "20 april 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 liter"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12 oktober 2026";
/** Sida tillagd 2026-11-15 (flygplatser-korea), kontrollerad mot officiella källor det datumet */
const CHECKED_NEW = "15 november 2026";
/** Sida som anger slutdatumet för undantaget, kontrollerad 2026-12-19 */
const CHECKED_EXEMPT = "19 december 2026";
const ADDED = "2026-12-19";

export const svPractical: PracticalPack = {
  ui: { faq: "Vanliga frågor", source: "Källa", related: "Fler ämnen" },
  articles: [
    {
      slug: "ankomst-till-korea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Ankomst till Korea: praktisk guide för K-ETA-innehavare och undantagna resenärer",
      description:
        "K-ETA ger dig rätt att gå ombord. Det som kommer sedan – ankomstkort, e-gates, pengar, momsåterbäring, resor, hälsa, nödsituationer – kontrollerat mot officiella källor.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["ankomstkort-och-e-gates", "keta-undantag-2027", "vistelsens-langd-korea"],
      blocks: [
        {
          p: `En K-ETA – eller det tillfälliga undantaget, som till och med ${EXEMPT_UNTIL} gäller för många medborgarskap, däribland Sverige – avgör bara en sak: om du får gå ombord på ett flyg till Korea utan visum. Med svenskt pass behöver du alltså ingen K-ETA fram till det datumet; om undantaget inte förlängs igen väntas K-ETA bli obligatorisk från och med den 1 januari 2028. Varken K-ETA eller undantaget säger något om vad som händer på flygplatsen, vad du får ta med dig, hur du betalar, hur du tar dig fram eller vad du gör om något går fel. Det är vad de här sidorna handlar om. Varje sida har kontrollerats mot den ansvariga koreanska myndigheten och hänvisar till den.`,
        },
        { h2: "Vid gränsen" },
        { links: ["ankomstkort-och-e-gates", "grankontroll-vid-ankomst", "karantan-livsmedel", "tullfria-mangder-korea", "keta-undantag-2027", "mediciner-pa-resan", "resa-med-barn", "pass-och-uppgifter"] },
        { h2: "Pengar" },
        { links: ["pengar-och-dricks", "momsaterbaring-korea"] },
        { h2: "Resor och uppkoppling" },
        { links: ["flygplatser-korea", "kollektivtrafik-t-money", "kora-bil-i-korea", "mobil-och-simkort", "eluttag-och-spanning", "helgdagar-korea"] },
        { h2: "Hälsa och säkerhet" },
        { links: ["sjukvard-i-korea", "nodnummer-korea", "rokning-vejp-alkohol"] },
        { h2: "Hemresan" },
        { links: ["vatskor-och-powerbanks", "utresa-och-aterresa", "vistelsens-langd-korea"] },
        {
          note: "Ett ämne som vi inte har skrivit en egen sida om: passets giltighet. Enligt koreansk lag krävs ett giltigt pass; vi har inte hittat någon officiell minsta återstående giltighetstid för den som reser in utan visum. Flygbolag och transitländer kan ha egna regler, så kontrollera med dem.",
        },
      ],
    },
    {
      slug: "flygplatser-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Koreas viktigaste internationella flygplatser: Incheon, Gimpo, Gimhae och Jeju",
      description:
        "Kontrollera terminalen i Incheon på din e-biljett, räkna med 1–2 timmar för inresan innan du bokar anslutande resor och använd bara de officiella taxiplatserna.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["ankomst-till-korea", "ankomstkort-och-e-gates", "transit-via-korea", "kollektivtrafik-t-money"],
      blocks: [
        {
          p: "De flesta internationella besökare anländer till Incheon International Airport, som drivs av Incheon International Airport Corporation. Gimpo, Gimhae (Busan) och Jeju drivs av Korea Airports Corporation.",
        },
        { h2: "Incheon: två terminaler" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "För Terminal 2 anges bland andra Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan och Delta Air Lines",
            "För Terminal 1 anges bland andra Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines och andra utländska flygbolag",
            "Information: 1577-2600 (kl. 7–22, alla dagar året runt)",
          ],
        },
        {
          note: "Enligt Incheons flygplats kan den faktiska terminalen skilja sig åt på grund av codeshare-flyg och andra avtal mellan flygbolag. Kontrollera terminalen på din e-biljett.",
        },
        { h2: "Ankomst till Incheon" },
        {
          ul: [
            "Den som anländer till Concourse (satellitbyggnaden) tar sig till terminalen med pendeltåget (trafikeras dygnet runt)",
            "Därefter följer gränskontrollen. Enligt Incheons flygplats fyller endast oregistrerade utlänningar i ankomstkortet; K-ETA-guiden anger att innehavare av en K-ETA inte behöver lämna in något. Reser du med svenskt pass och utan K-ETA ska du alltså fylla i ankomstkortet",
            "Efter gränskontrollen tar du rulltrappan ned till bottenvåningen och bagageutlämningen",
          ],
        },
        { h2: "Från Incheon in till staden" },
        {
          ul: [
            "Incheons flygplats rekommenderar att du räknar med 1–2 timmar efter landning för inreseformaliteterna när du bokar kollektivtrafik",
            "Stationerna för Airport Railroad (AREX) ligger i Transportation Center på plan B1 i respektive terminal. Enligt linjekartan tar resan från Terminal 1 till Gimpo flygplats cirka 44 minuter; i Gimpo kan du byta till tunnelbanelinjerna 5 och 9, Gimpo Goldline och Seohae Line",
            "AREX förbinder även de två terminalerna: cirka 6 minuter, 1 050 won – resan är avgiftsbelagd",
            "Bussbiljetter köps i Terminal 1 inomhus vid utgångarna 4 och 9 och utomhus vid utgångarna 4, 6, 7, 8, 11 och 13",
            "Taxi: Incheons flygplats varnar för att olaglig kundvärvning och överpriser från call-van-fordon som utger sig för att vara taxi är vanliga, och rekommenderar de officiella taxiplatserna",
            "Bagageleverans (T-Luggage): disk mitt emot incheckningsdiskarna B på plan 3 i Terminal 1 och mitt emot incheckningsdiskarna H på plan 3 i Terminal 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seoul)" },
        {
          p: "Gimpo International Airport ligger på 112 Haneul-gil, Gangseo-gu, Seoul, och har separata terminaler för inrikes- och utrikesflyg. Stationen Gimpo Airport förbinder Airport Railroad med tunnelbanelinjerna 5 och 9, Gimpo Goldline och Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Gimhae International Airport ligger i Gangseo-gu, Busan. En ny internationell terminal invigdes i oktober 2007 och byggdes ut i juli 2017. Limousinebussen till Seomyeon och Bujeon avgår från båda terminalerna, den internationella och inrikesterminalen, från hållplats 3 på bottenvåningen.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport ligger på 2 Gonghang-ro, Jeju-si, Jeju-do. Limousinebuss 600 stannar utanför utgång 5",
            `Sedan den 1 september 2022 måste resenärer från länder som omfattas av K-ETA ha en K-ETA innan de går ombord på ett flyg eller fartyg till Jeju från utlandet, om inte ett undantag gäller för dem – precis som i övriga Korea. För svenska pass gäller ett sådant undantag för närvarande till och med ${EXEMPT_UNTIL}`,
            "Därutöver finns för Jeju en särskild visumfrihet för turism och transit med direkt internationellt flyg eller fartyg, med en vistelse på 30 dagar som är begränsad till ön. Vissa medborgarskap är undantagna från den; listan publiceras på Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Registrering för e-gates på ankomstdagen – som även är möjlig för den som reser med svenskt pass – beskrivs på sidan om ankomstkort och e-gates.",
        },
      ],
      faq: [
        { q: "Till vilken terminal i Incheon kommer jag?", a: "Det beror på flygbolaget och kan för codeshare-flyg skilja sig åt. Enligt Incheons flygplats ska du kontrollera terminalen på din e-biljett." },
        { q: "Hur tar jag mig mellan Terminal 1 och Terminal 2 i Incheon?", a: "Med Airport Railroad. Incheons flygplats anger cirka 6 minuter och en avgift på 1 050 won; resan är avgiftsbelagd." },
      ],
    },
    {
      slug: "ankomstkort-och-e-gates",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Ankomstkort och e-gates i Korea: vem fyller i vad, vem kommer igenom snabbare",
      description: `Utan K-ETA fyller du i ankomstkortet (online från ${F.earrivalDaysBefore} dagar före). Sedan ${EGATE_SINCE} kan resenärer från ${F.egateMinAge} år från ${F.egateCountries} länder använda e-gates.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "resa-med-barn", "keta-undantag-2027"],
      blocks: [
        {
          p: "Två saker avgör hur ankomsten till Korea går till, och ingen av dem är K-ETA i sig: om du måste lämna in ett ankomstkort och om du kan använda de automatiska spärrarna i stället för de bemannade diskarna.",
        },
        { h2: "Vem som måste lämna in ankomstkort" },
        {
          p: "I princip lämnar varje utländsk medborgare in ett ankomstkort vid inresan till Korea. Det viktigaste undantaget för besökare är en giltig K-ETA: den som har en sådan och reser in utan visum behöver inte fylla i kortet. Alla andra måste göra det – även de som inte behöver någon K-ETA. För dig som reser med svenskt pass innebär det för närvarande: fyll i ankomstkortet.",
        },
        {
          ul: [
            `Medborgare i länder med tillfälligt undantag från K-ETA (till och med ${EXEMPT_UNTIL}, däribland Sverige) – kort krävs`,
            `Barn upp till ${F.ketaChildMaxAge} år och vuxna från ${F.ketaSeniorMinAge} år, som är undantagna från K-ETA på grund av ålder – kort krävs`,
            "Innehavare av visum – kort krävs (även om de också har en K-ETA men reser in på visumet)",
            "Innehavare av en giltig K-ETA som reser in utan visum – inget kort",
          ],
        },
        {
          note: "Det är den enda praktiska fördelen med att ansöka om K-ETA trots att man är undantagen: enligt de koreanska myndigheterna kan undantagna resenärer ändå ansöka, betala avgiften och därmed slippa ankomstkortet. Om det är värt kostnaden får var och en avgöra – själva kortet är gratis och fylls i på några minuter.",
        },
        { h2: "e-Arrival card (elektroniskt ankomstkort)" },
        {
          ul: [
            `Fylls i på e-arrivalcard.go.kr från ${F.earrivalDaysBefore} dagar före ankomsten, räknat enligt koreansk tid och inklusive ankomstdagen (ankomst den 31: inlämning den 29, 30 eller 31)`,
            "Det är gratis. Den officiella webbplatsen fungerar i webbläsaren på dator och mobil; det finns ingen app",
            "Det har samma giltighet som papperskortet, som fortfarande finns för den som föredrar det",
            `Det upphör att gälla ${F.earrivalValidHours} timmar efter inlämningen och vid gränskontrollen: för varje inresa fyller du i ett nytt`,
            "Det kan fyllas i även efter landningen, så länge du ännu inte har kommit fram till gränskontrollens disk",
            "Det är ett annat system än K-ETA. Webbplatser som erbjuder båda mot avgift är inte officiella",
          ],
        },
        { source: { label: "Koreas justitieministerium — guide till e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Koreas justitieministerium — vem som ska fylla i e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Fingeravtryck och foto" },
        {
          p: `Av utländska medborgare från ${F.biometricsMinAge} år tas vid inresan avtryck av båda pekfingrarna och ett ansiktsfoto. Barn under ${F.biometricsMinAge} år är undantagna.`,
        },
        { source: { label: "Korea Immigration Service — kontroll av utländska medborgares fingeravtryck", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "E-gates vid ankomst för besökare" },
        {
          p: `Sedan ${EGATE_SINCE} kan besökare från ${F.egateMinAge} år som reser in utan visum från ${F.egateCountries} länder och regioner registrera sig vid ankomsten och därefter använda de automatiska inresespärrarna. Sverige är ett av dem: listan omfattar EU- och Schengenländerna och dessutom bland andra Storbritannien, Kanada, Japan, Taiwan, Hongkong, Macao, Singapore, Förenade Arabemiraten, Mexiko, Australien och Nya Zeeland. USA finns inte med.`,
        },
        {
          ul: [
            "Registreringsdiskarna finns i ankomsthallarna på flygplatserna i Incheon (Terminal 1 och 2) och Jeju",
            "Förfarandet: passet skannas, fingeravtryck registreras, ansiktet registreras – sedan passerar du spärren",
            "När du väl är registrerad kan du använda spärrarna även vid senare resor, också på andra flygplatser",
          ],
        },
        { h2: "E-gates vid utresa" },
        {
          p: `Vid utresan är det enklare: korttidsbesökare från ${F.egateMinAge} år kan använda utrese-e-gates utan föregående registrering.`,
        },
        { source: { label: `Pressmeddelande från Koreas justitieministerium, 16 mars 2026 — e-gates vid ankomst öppnas för ${F.egateCountries} länder (på koreanska, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Att använda en e-gate ändrar inte din vistelse. Hur länge du får stanna avgörs fortfarande av den visumfrihet som gäller för ditt land, och det är inte K-ETA som ger tillgång till spärrarna.",
        },
      ],
      faq: [
        {
          q: "Behöver jag ankomstkort även om Sverige är undantaget från K-ETA?",
          a: "Ja. Resenärer med tillfälligt undantag, liksom barn och äldre som är undantagna på grund av ålder, måste lämna in ett ankomstkort – online (e-Arrival card) eller på papper. Endast innehavare av en giltig K-ETA som reser in utan visum slipper det.",
        },
        {
          q: "Kan svenska medborgare använda e-gates vid ankomsten till Korea?",
          a: `Ja. Sverige är ett av de ${F.egateCountries} länder och regioner vars medborgare från ${F.egateMinAge} år som reser in utan visum sedan ${EGATE_SINCE} kan registrera sig vid ankomsten i Incheon eller Jeju och därefter använda spärrarna. USA finns inte på listan.`,
        },
        {
          q: "Är e-Arrival card samma sak som K-ETA?",
          a: `Nej. e-Arrival card är en kostnadsfri inreseförklaring som gäller för en enda inresa; K-ETA är ett avgiftsbelagt resetillstånd som gäller i upp till ${F.validYears} år. Den officiella webbplatsen påpekar detta uttryckligen.`,
        },
      ],
    },
    {
      slug: "vatskor-och-powerbanks",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Hemresa från Korea: ${LIQUID_ML}-regeln och högst ${F.powerBankMax} powerbanks`,
      description: `Handbagage: vätskor i behållare på högst ${LIQUID_ML} i en påse på ${LIQUID_BAG}. Sedan ${POWERBANK_SINCE} högst ${F.powerBankMax} powerbanks per person, ingen laddning ombord.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "momsaterbaring-korea", "mediciner-pa-resan"],
      blocks: [
        {
          p: "Reglerna för vätskor vid säkerhetskontrollen på koreanska flygplatser är de välkända internationella. Nyheten 2026 gäller powerbanks: Korea tillämpar nu en av de strängaste reglerna, och den har antagits som internationell standard.",
        },
        { h2: "Vätskor i handbagaget (utrikesflyg)" },
        {
          ul: [
            `Varje behållare högst ${LIQUID_ML} – det är behållarens volym som räknas, inte hur mycket som finns kvar i den`,
            `Alla behållare i en genomskinlig, återförslutningsbar plastpåse på högst ${LIQUID_BAG} per person`,
            "Hit räknas även flytande eller geléartade livsmedel – också gochujang och kimchi",
            "På inrikesflyg inom Korea finns ingen begränsning för vätskor",
          ],
        },
        { h2: "Undantag" },
        {
          ul: [
            `Artiklar för spädbarn och barn upp till ${F.babyItemsMaxAge} år – mjölk, vatten, juice, barnmat, våtservetter – i den mängd som behövs under flygningen`,
            `Flytande läkemedel över ${LIQUID_ML} (till exempel insulin) med läkarintyg eller recept på koreanska eller engelska, i den mängd som behövs ombord; resten läggs i det incheckade bagaget`,
            "Vätskor som köpts i taxfreebutiken i valfri mängd, men endast i taxfreebutikens förseglade påse, som inte får öppnas förrän du gått ombord på flyget till slutdestinationen",
          ],
        },
        {
          note: "Vid mellanlandning på en annan flygplats gäller den flygplatsens regler, och vätskor kan tas ifrån dig där även om de släpptes igenom i Incheon. Kontrollera med flygbolaget innan du handlar i taxfreebutiken inför ett anslutande flyg.",
        },
        { source: { label: "Incheon International Airport — förbjudna och begränsade föremål (på koreanska)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — vanliga frågor om begränsade föremål (på koreanska)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Powerbanks från och med ${POWERBANK_SINCE}` },
        {
          ul: [
            `Högst ${F.powerBankMax} powerbanks per person, var och en högst ${F.powerBankWh}`,
            "Powerbanks på mellan 100 och 160 Wh kräver flygbolagets godkännande; över 160 Wh är de inte tillåtna",
            "Endast i handbagaget – i incheckat bagage är powerbanks inte tillåtna",
            "Ombord får powerbanken varken laddas eller användas för att ladda telefonen eller andra enheter",
          ],
        },
        {
          p: "Korea införde regeln efter en brand i en powerbank ombord på ett plan från Air Busan i januari 2025. Internationella civila luftfartsorganisationen (ICAO) tog den 27 mars 2026 in regeln i sina bestämmelser om farligt gods. Vissa länder tillämpar redan strängare regler, så kontrollera ditt flygbolags gränser även för hemresan.",
        },
        { source: { label: "Koreas ministerium för mark, infrastruktur och transport — regler för powerbanks, 8 april 2026 (på koreanska)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Ibland läser man att koreanska flygplatser skulle ha lättat på vätskegränsen tack vare nya skannrar. Vi har inte funnit någon bekräftelse på det på transportministeriets eller Incheons flygplats webbplatser: där anges fortfarande ${LIQUID_ML}-regeln, och det är den du bör utgå från.`,
        },
      ],
      faq: [
        {
          q: "Får jag ta med kimchi i handbagaget?",
          a: `Endast i behållare på högst ${LIQUID_ML} i påsen på ${LIQUID_BAG} – Incheons flygplats betraktar det som ett flytande livsmedel. Större mängder ska läggas i det incheckade bagaget.`,
        },
        {
          q: "Hur många powerbanks får jag ta med på ett flyg från Korea?",
          a: `Sedan ${POWERBANK_SINCE}: upp till ${F.powerBankMax} per person, var och en högst ${F.powerBankWh}, endast i handbagaget, och under flygningen får de varken laddas eller användas.`,
        },
      ],
    },
    {
      slug: "pengar-och-dricks",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Pengar i Korea: won, kort, dricks och kontanter över ${F.cashDeclareOver}`,
      description: `Kort tas emot nästan överallt, på marknader krävs ofta kontanter och dricks är inte brukligt. Kontanter och checkar över ${F.cashDeclareOver} ska deklareras vid inresan.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "momsaterbaring-korea", "kollektivtrafik-t-money"],
      blocks: [
        { p: "Koreas valuta är won (KRW, ₩). Det finns sedlar på 1 000, 5 000, 10 000 och 50 000 won och mynt på 10, 50, 100 och 500 won." },
        { h2: "Kort och kontanter" },
        {
          ul: [
            "Enligt Korea Tourism Organization tas Visa, Mastercard, American Express, JCB och UnionPay emot i de flesta butiker, hotell och varuhus",
            "På traditionella marknader och vid gatustånd tas ofta bara kontanter emot – ha därför kontanter med dig",
            "Laddningsbara förbetalda resekort som T-money fungerar också som betalmedel hos anslutna försäljningsställen som visar kortets logotyp",
            "Växla pengar på en bank eller hos ett auktoriserat växlingskontor; bankerna har normalt öppet vardagar kl. 9–16",
          ],
        },
        { source: { label: "Korea Tourism Organization — valuta och växling", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Dricks" },
        {
          p: "Korea Tourism Organization är tydlig: i Korea är dricks varken nödvändigt eller förväntat. Extra vatten och påfyllning av sidorätter på restaurang är gratis.",
        },
        { source: { label: "Korea Tourism Organization — koreansk mat", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Mer än ${F.cashDeclareOver} med dig` },
        {
          p: `Om utländsk valuta, wonsedlar och checkar – även bankcheckar i won – som du har med dig sammanlagt överstiger ${F.cashDeclareOver} måste du deklarera det i tullen vid inresan. Du kryssar för punkt 3 i tulldeklarationen och anger beloppet; tullen utfärdar ett deklarationsintyg. Intyget kan inte utfärdas efter att du har lämnat inreseområdet, så deklarationen ska göras vid ankomsten.`,
        },
        {
          ul: [
            "Det är en deklarationsskyldighet, inte en gräns – du får ta med mer, så länge du deklarerar det",
            `Om du inte deklarerar riskerar du en administrativ sanktionsavgift på upp till ${F.cashAdminFineMax}`,
            `Om det odeklarerade beloppet överstiger ${F.cashCriminalOver} är det ett brott (upp till ett års fängelse eller böter)`,
            "Vid utresan får besökare utan ny deklaration föra ut upp till det belopp som deklarerades vid inresan",
          ],
        },
        { source: { label: "Korea Customs Service — deklaration av utländsk valuta", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Lagen om valutatransaktioner (Foreign Exchange Transactions Act) (på koreanska)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Ger man dricks på restauranger i Korea?", a: "Nej. Enligt Korea Tourism Organization är dricks i Korea varken nödvändigt eller förväntat." },
        {
          q: "Hur mycket kontanter får jag ta med till Korea?",
          a: `Det finns ingen övre gräns. Om utländsk valuta, wonsedlar och checkar sammanlagt överstiger ${F.cashDeclareOver} ska beloppet dock deklareras i tullen vid inresan.`,
        },
      ],
    },
    {
      slug: "momsaterbaring-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Momsåterbäring i Korea: från ${F.taxRefundMin} – även direkt i butiken`,
      description: `Besökare får tillbaka momsen från ${F.taxRefundMin} per köp. Direkt i butiken: under ${F.immediateRefundPerPurchase} per köp, ${F.immediateRefundTotal} per resa.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "pengar-och-dricks", "vatskor-och-powerbanks"],
      blocks: [
        {
          p: "I Korea ingår momsen i priserna. Utländska besökare kan få tillbaka den för varor som de tar med sig hem, förutsatt att de handlar i en ansluten taxfree-butik och att varorna lämnar Korea inom angiven tid.",
        },
        { h2: "Vem som har rätt till återbäring" },
        {
          ul: [
            "Personer som inte är bosatta i Korea – Korea Tourism Organization beskriver dem som utländska medborgare som vistas i Korea kortare tid än sex månader",
            "Personer bosatta i Korea, företag samt diplomatisk och militär personal stationerad i Korea har inte rätt till återbäring",
          ],
        },
        { h2: "Reglerna" },
        {
          ul: [
            `Minst ${F.taxRefundMin} per köp (inklusive skatt) i en butik som erbjuder taxfree shopping`,
            `Varorna måste lämna Korea inom ${F.taxRefundExportMonths} månader från köpet`,
            "Undantagna är tobaksprodukter, beroendeframkallande läkemedel och varor som omfattas av import- eller exportförbud",
          ],
        },
        { h2: "Direkt återbäring i butiken" },
        {
          p: `Många butiker drar av skatten direkt i kassan. Det är bara möjligt om varje enskilt köp understiger ${F.immediateRefundPerPurchase} och om köpen med direkt återbäring sammanlagt inte överstiger ${F.immediateRefundTotal} under resan. Över dessa gränser måste återbäringen begäras i efterhand.`,
        },
        { h2: "Återbäring på flygplatsen eller i staden" },
        {
          ul: [
            "Ha pass, kvitton och varor (oöppnade och oanvända) redo när du lämnar Korea – tullen kan be att få se dem",
            "På flygplatser med tullkiosker matar du in passuppgifter och kvitton i kiosken; till tullens disk går du bara om du väljs ut för kontroll",
            `Återbäringsdiskar i staden tar emot kvitton på upp till ${F.downtownRefundCap} vardera; på flygplatser och färjeterminaler finns ingen gräns`,
          ],
        },
        { source: { label: "Korea Customs Service — skatteåterbäring", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — taxfree och skatteåterbäring", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Särskilda momsregler för utländska turister – presidentdekret (på koreanska)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Fråga i butiken hur stor återbäringen blir, inte i en guide: beloppet beror på köpet och på återbäringsoperatören, och vi har inte hittat någon officiell tabell att återge.",
        },
      ],
      faq: [
        { q: "Från vilket belopp har jag rätt till momsåterbäring i Korea?", a: `Från ${F.taxRefundMin} per köp, inklusive skatt, i en ansluten taxfree-butik.` },
        {
          q: "Kan jag få återbäringen direkt i butiken?",
          a: `Ja, i butiker som erbjuder tjänsten – om köpet understiger ${F.immediateRefundPerPurchase} och de direkta återbäringarna under resan sammanlagt inte överstiger ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "mediciner-pa-resan",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Ta med läkemedel till Korea: vad som måste godkännas före resan",
      description: `Vanliga läkemedel: upp till ${F.medsBottles} förpackningar eller ${F.medsMonths} månaders behandling. ADHD-läkemedel, kodein, sömnmedel och andra narkotikaklassade ämnen endast med tillstånd.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "sjukvard-i-korea", "vatskor-och-powerbanks"],
      blocks: [
        {
          p: "De flesta resenärer har med sig några förpackningar vanliga läkemedel och behöver inte oroa sig. En minoritet har dock med sig något som enligt koreansk lag är narkotikaklassat – ofta ett helt vanligt läkemedel i hemlandet – och för det krävs ett tillstånd före resan, inte en deklaration på flygplatsen.",
        },
        { h2: "Vanliga läkemedel för eget bruk" },
        {
          ul: [
            `Upp till ${F.medsBottles} förpackningar eller upp till ${F.medsMonths} månaders behandling enligt ordinerad dosering`,
            `De räknas in i den tullfria gränsen på ${F.customsGoodsAllowance} – de kommer inte utöver den`,
            "Vissa läkemedel som tullen anser ha risk för missbruk (till exempel vissa läkemedel mot erektil dysfunktion) är begränsade till recept från en koreansk läkare",
          ],
        },
        { source: { label: "Tullen i Incheon — läkemedel vid inresa (på koreanska)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Läkemedel med narkotiska eller psykotropa substanser" },
        {
          p: "Om ett läkemedel innehåller en narkotisk eller psykotrop substans behandlas det som sådant enligt koreansk lag – även om det är receptfritt eller förskrivet av läkare i hemlandet. Den som för in det utan förhandstillstånd från ministeriet för livsmedels- och läkemedelssäkerhet (MFDS) kan åtalas.",
        },
        {
          p: "Den koreanska tullen nämner bland annat följande substanser:",
        },
        {
          ul: [
            "Kodein, morfin, oxikodon, tapentadol, metadon",
            "Metylfenidat och amfetaminer – vanliga ADHD-läkemedel",
            "Zolpidem, alprazolam, diazepam, lorazepam, klonazepam – sömnmedel och ångestdämpande läkemedel",
            "Dextrometorfan – finns i vissa läkemedel mot hosta och förkylning",
          ],
        },
        { h2: "Så får du tillstånd" },
        {
          ul: [
            "Tillståndet ska sökas före resan, online hos MFDS via portalen nedrug.mfds.go.kr (ansökan om import av narkotika för personligt medicinskt bruk)",
            "Du behöver en kopia av resehandlingarna, en handling med läkemedlet, mängden, vistelsens längd och syftet, samt en läkardiagnos (från en koreansk eller utländsk vårdinrättning) – eller ett exporttillstånd utfärdat av avreselandets regering",
            "Regeln gäller på samma sätt för koreaner och utländska medborgare",
          ],
        },
        { source: { label: "Korea Customs Service — läkemedel med narkotiska substanser (på koreanska)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministeriet för livsmedels- och läkemedelssäkerhet (MFDS) — import av narkotika för personligt medicinskt bruk", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Cannabis och CBD" },
        {
          p: "Att föra in någon cannabisprodukt till Korea – även CBD-olja och patroner till e-cigaretter – är ett brott. Det gäller även om sådana produkter är lagliga i hemlandet.",
        },
        {
          note: "Vi vet inte hur lång tid MFDS behöver för sitt beslut: myndigheten publicerar inga handläggningstider. Ansök så tidigt som möjligt och fråga MFDS före avresan om du är osäker på om en substans är narkotikaklassad.",
        },
      ],
      faq: [
        {
          q: "Får jag ta med ADHD-läkemedel till Korea?",
          a: "Metylfenidat och amfetaminer är narkotikaklassade i Korea. Före resan krävs tillstånd från ministeriet för livsmedels- och läkemedelssäkerhet, som söks online tillsammans med en läkardiagnos.",
        },
        {
          q: "Är CBD-olja tillåten i Korea?",
          a: "Nej. Enligt den koreanska tullen är det ett brott att föra in någon cannabisprodukt, även CBD-olja och patroner till e-cigaretter.",
        },
      ],
    },
    {
      slug: "rokning-vejp-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Rökning, e-cigaretter och alkohol i Korea: från ${F.customsAgeMin} år enligt födelseår, ${F.smokingFine} i böter`,
      description: `Alkohol och tobak får köpas från det år man fyller ${F.customsAgeMin}. Att röka eller vejpa där det är förbjudet kostar ${F.smokingFine}. Promillegräns: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "kora-bil-i-korea", "pengar-och-dricks"],
      blocks: [
        { h2: "Åldersgränsen" },
        {
          p: `Det är förbjudet att sälja alkohol och tobak till personer under ${F.customsAgeMin} år. I Korea räknas åldern efter födelseår: från den 1 januari det år man fyller ${F.customsAgeMin} räknas man som vuxen i detta avseende. Säljare ska kontrollera ålder och identitet, så ha passet med dig.`,
        },
        { source: { label: "Lagen om skydd av ungdomar (Juvenile Protection Act) (på koreanska)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Var man inte får röka" },
        {
          p: "Stora delar av det offentliga rummet är rökfria enligt lag. Lagen om främjande av folkhälsa (National Health Promotion Act) förklarar hela byggnader som rökfria, bland annat:",
        },
        {
          ul: [
            "Väntområden och plattformar på flygplatser, järnvägs- och busstationer, gångtunnlar och större transportmedel",
            "Hotell och andra turistanläggningar för logi",
            "Restauranger, kaféer och bagerier över en viss yta",
            "Sjukhus, skolor och offentliga toaletter",
            "Andra platser som kommunerna fastställer i lokala föreskrifter – ofta parker, busshållplatser och gator",
          ],
        },
        {
          p: `Den som röker på en rökfri plats betalar en avgift på ${F.smokingFine} (i områden som fastställts av kommunerna upp till detta belopp).`,
        },
        { h2: "Även e-cigaretter" },
        {
          p: "Sedan den 24 april 2026 räknar koreansk lag även produkter med naturligt eller syntetiskt nikotin som tobak. Hälsoministeriet bekräftar att e-cigaretter med syntetiskt nikotin omfattas av samma förbud som cigaretter.",
        },
        { source: { label: "Koreas ministerium för hälsa och välfärd — e-cigaretter med syntetiskt nikotin, 23 juni 2026 (på koreanska)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Lagen om främjande av folkhälsa (National Health Promotion Act) (på koreanska)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkohol på allmän plats" },
        {
          p: "Det finns inget nationellt förbud mot att dricka alkohol på allmän plats. Kommunerna kan genom lokala föreskrifter inrätta alkoholfria zoner med böter på upp till 100 000 won, så var uppmärksam på skyltningen i parker och liknande platser.",
        },
        { h2: "Alkohol och trafik" },
        {
          p: `Gränsen är en alkoholkoncentration i blodet på ${BAC} och gäller för cykel lika väl som för bil.`,
        },
        { source: { label: "Koreas vägtrafiklag (Road Traffic Act) (på koreanska)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `För införsel av cigaretter och alkohol till Korea gäller de tullfria mängderna (${F.customsCigarettes} cigaretter; alkohol upp till ${F.customsAlcoholLitres} liter och ${F.customsAlcoholValue}); resenärer under ${F.customsAgeMin} år har ingen tullfri mängd för något av dem.`,
        },
      ],
      faq: [
        { q: "Från vilken ålder får man dricka alkohol i Korea?", a: `Från ${F.customsAgeMin} år, räknat efter födelseår: från den 1 januari det år man fyller ${F.customsAgeMin} får man köpa alkohol och tobak.` },
        { q: "Får man vejpa där det är förbjudet att röka?", a: "Nej. E-cigaretter, även vätskor med syntetiskt nikotin, räknas som tobak och får inte användas på rökfria platser." },
      ],
    },
    {
      slug: "resa-med-barn",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Till Korea med barn: upp till ${F.ketaChildMaxAge} år ingen K-ETA, men ett ankomstkort`,
      description: `Barn som på inresedagen är högst ${F.ketaChildMaxAge} år behöver ingen K-ETA, men ett ankomstkort. Vad som gäller för familjer vid gränsen och under flygningen.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "ankomstkort-och-e-gates", "vatskor-och-powerbanks", "keta-undantag-2027"],
      blocks: [
        { h2: "K-ETA: undantag på grund av ålder" },
        {
          p: `Sedan den 3 juli 2023 är resenärer som på inresedagen till Korea är ${F.ketaChildMaxAge} år eller yngre – eller ${F.ketaSeniorMinAge} år eller äldre – undantagna från kravet på K-ETA. Det är åldern på inresedagen som räknas: den som fyller 18 före ankomsten behöver en egen K-ETA, om inte medborgarskapet omfattas av det tillfälliga undantaget till och med ${EXEMPT_UNTIL}, som för närvarande gäller svenska pass.`,
        },
        { source: { label: "K-ETA — meddelande om undantag på grund av ålder (på koreanska)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Ankomstkortet krävs fortfarande" },
        {
          p: "Eftersom undantagna barn inte har någon K-ETA måste de lämna in ett ankomstkort – online via e-Arrival card eller på papper. Barn under 14 år kan inte vara huvudsökande, så en förälder fyller i kortet för familjen; gruppregistreringar för fler än 9 personer kan bara göras från dator.",
        },
        {
          p: "Enligt det officiella K-ETA-meddelandet kan resenärer som är undantagna på grund av ålder ändå ansöka om K-ETA (och betala avgiften) om de vill ta del av fördelarna, till exempel att slippa ankomstkortet.",
        },
        { source: { label: "Koreas justitieministerium — vem som ska fylla i e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Vid gränskontrollen" },
        {
          ul: [
            `Barn under ${F.biometricsMinAge} år lämnar inga fingeravtryck och inget ansiktsfoto vid inresan`,
            `E-gates vid ankomst är förbehållna besökare från ${F.egateMinAge} år – familjer delar ofta på sig: de vuxna går genom spärren, barnen till den bemannade disken`,
          ],
        },
        { h2: "På hemresan" },
        {
          p: `Artiklar för barn upp till ${F.babyItemsMaxAge} år – mjölk, vatten, juice, barnmat, våtservetter – får tas med i kabinen utöver ${LIQUID_ML}-gränsen, i den mängd som behövs under flygningen.`,
        },
        {
          note: "Vi har inte hittat något officiellt koreanskt krav på föräldramedgivande när ett barn reser ensamt eller med bara en förälder. Flygbolag eller myndigheterna i avreselandet kan ändå begära det, så kontrollera med dem.",
        },
      ],
      faq: [
        { q: "Behöver mitt barn K-ETA för Korea?", a: `Nej, om barnet på inresedagen är ${F.ketaChildMaxAge} år eller yngre. Den som har fyllt 18 på inresedagen behöver en egen – om inte medborgarskapet är tillfälligt undantaget, som svenska pass till och med ${EXEMPT_UNTIL}.` },
        { q: "Behöver mitt barn ett ankomstkort?", a: "Ja. Barn utan K-ETA lämnar in ett ankomstkort; en förälder kan fylla i det åt dem på webbplatsen för e-Arrival card." },
      ],
    },
    {
      slug: "kollektivtrafik-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Resa i Korea: T-money, kontantfria bussar och Seouls Climate Card",
      description: "Ett förbetalt kort gäller nästan överallt. Många bussar tar inte emot kontanter, och från och med den 1 oktober 2026 gäller Seouls Climate Card bara inom Seoul.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "pengar-och-dricks", "mobil-och-simkort"],
      blocks: [
        {
          p: "Korea är ett av få länder där du med ett enda förbetalt kort kan resa nästan överallt med buss, tunnelbana och taxi. För besökare är det mest praktiska att köpa ett redan första dagen.",
        },
        { h2: "T-money- och EZL-kort" },
        {
          ul: [
            "Enligt Korea Tourism Organization fungerar T-money- och EZL-korten i praktiken i all kollektivtrafik i Korea: tunnelbana, stadsbussar, express- och regionbussar, taxi och tåg",
            "De köps i närbutiker i hela landet och vid informationsdiskarna i Seouls tunnelbana (linjerna 1–8); själva kortet kostar 3 000–5 000 won",
            "De laddas i biljettautomaterna i tunnelbanan eller i närbutiker",
            "Den som betalar med kortet får rabatt vid byte mellan buss och tunnelbana; den som betalar kontant får det inte",
          ],
        },
        { source: { label: "Korea Tourism Organization — resekort", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Många bussar tar inte emot kontanter" },
        {
          p: "Koreanska städer går över till kontantfri busstrafik. Seoul anger 183 kontantfria linjer (januari 2026), medan andra bussar i Seoul fortfarande tar emot kontanter. Enligt Korea Tourism Organization är alla stadsbussar i Incheon, Daegu och Gwangju kontantfria. Reglerna för gratis byten skiljer sig också mellan städerna: Seoul tillåter upp till fyra gratis byten, Busan två.",
        },
        { source: { label: "Seouls stad — kontantfria busslinjer, januari 2026 (på koreanska)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — stadsbussar", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Korttidsbiljetter med Seouls Climate Card" },
        {
          ul: [
            "Biljetter med obegränsat antal resor för 1, 2, 3, 5 eller 7 dagar, till priser från 5 000 till 20 000 won, på ett fysiskt kort som kostar 3 000 won",
            "Biljetten gäller från laddningen – den kan inte laddas i förväg för ett senare datum",
            "Från och med den 1 oktober 2026 gäller den för tunnelbanan inom Seoul, för stads- och områdesbussar registrerade i Seoul (även nattbussar och cirkulationslinjer) samt för avstigning vid Terminal 1 och 2 på Incheons flygplats",
            "Områden utanför Seoul som tidigare ingick – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju med flera – ingår inte längre",
            "Sedan den 17 mars 2026 tar de nya biljettautomaterna på linjerna 1–8 i Seouls tunnelbana emot utländska Visa- och Mastercard-kort för köp och laddning av biljetten, med en genomsnittlig avgift på 3,7 %",
          ],
        },
        { source: { label: "Seouls stad — Climate Card-biljetternas giltighetsområde från och med den 1 oktober 2026 (på koreanska)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Seouls stad — utländska kort i biljettautomater från och med den 17 mars 2026 (på koreanska)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Vissa engelskspråkiga sidor, även officiella, beskriver fortfarande Climate Cards gamla giltighetsområde och uppger att utländska kort inte kan användas. Aktuell information finns i Seouls stads meddelanden från oktober 2026 som anges ovan.",
        },
      ],
      faq: [
        { q: "Fungerar T-money även utanför Seoul?", a: "Ja. Enligt Korea Tourism Organization fungerar T-money- och EZL-korten i praktiken i all kollektivtrafik i landet, även i taxi och på tåg." },
        { q: "Kan man betala bussen kontant i Korea?", a: "Inte alltid. Många stadsbussar är kontantfria – 183 linjer i Seoul och, enligt Korea Tourism Organization, alla stadsbussar i Incheon, Daegu och Gwangju. Skaffa därför ett resekort i förväg." },
      ],
    },
    {
      slug: "mobil-och-simkort",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM-kort eller eSIM i Korea: glöm inte passet",
      description: "Koreanska mobiloperatörer måste kontrollera identiteten – för besökare med passet. Var du hittar förbetalda SIM-kort och eSIM och vad som ändras 2026.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "kollektivtrafik-t-money", "nodnummer-korea"],
      blocks: [
        { h2: "Var du köper det" },
        {
          ul: [
            "De koreanska mobiloperatörernas roamingcenter på de största internationella flygplatserna – Incheon, Gimpo, Gimhae och Jeju – säljer förbetalda SIM-kort (USIM) och lämnar ut SIM-kort som beställts online",
            "I Terminal 1 i Incheon har alla tre operatörerna roamingcenter som är öppna dygnet runt på ankomstplanet",
            "Även de stora närbutikskedjorna säljer fysiska USIM-kort, men tillgången varierar mellan butikerna",
            "eSIM köps online och aktiveras med en QR-kod – kontrollera först att din telefon stöder eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — el och kommunikation", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — telekommunikationstjänster", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Identitetskontroll krävs enligt lag" },
        {
          p: "Koreansk lag ålägger mobiloperatörerna att kontrollera identiteten hos alla som tecknar ett abonnemang – även via återförsäljare och butiker – och tillåter dem att neka avtal om kunden vägrar. För utländska medborgare är passet en av de godkända handlingarna. Ta därför med det när du köper SIM-kort.",
        },
        { source: { label: "Tillämpningsförordningen till telekommunikationslagen, artikel 37-7 (på koreanska)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Vad som har ändrats 2026" },
        {
          ul: [
            "Korea skärper aktiveringen av mobilabonnemang för att motverka bedrägerier. Sedan den 6 juli 2026 införs stegvis en ansiktskontroll vid aktivering med koreanskt id-kort eller körkort",
            "Enligt ministeriet för vetenskap och IKT har antalet abonnemang som en utländsk medborgare kan aktivera med ett pass minskats från två till ett",
            "Fotokontrollen väntas utvidgas till id-handlingar för utländska medborgare under andra halvåret 2026 och till pass under 2027",
          ],
        },
        { source: { label: "Koreas ministerium för vetenskap och IKT — åtgärder mot olaglig användning av mobilabonnemang, 30 juni 2026 (på koreanska)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Vi anger inga priser och rekommenderar inga operatörer. Om ett visst eSIM med enbart data kräver pass beror på produkten; den lagstadgade identitetskontrollen gäller avtal med koreanska mobiloperatörer.",
        },
      ],
      faq: [
        { q: "Behöver jag pass för att köpa ett SIM-kort i Korea?", a: "Ja. Koreansk lag ålägger mobiloperatörerna att kontrollera kundernas identitet, och för utländska medborgare är passet en godkänd handling." },
        { q: "Kan jag köpa ett SIM-kort på Incheons flygplats?", a: "Ja. Operatörernas roamingcenter i Incheon säljer förbetalda SIM-kort; i Terminal 1 har alla tre operatörerna center som är öppna dygnet runt på ankomstplanet." },
      ],
    },
    {
      slug: "eluttag-och-spanning",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Eluttag och spänning i Korea: 220 V, 60 Hz, två runda stift",
      description: "Koreas eluttag: två runda stift, 220 volt, 60 hertz. Svenska stickproppar passar i regel utan adapter – det här bör du kontrollera på laddaren.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "mobil-och-simkort"],
      blocks: [
        {
          p: "Standardspänningen i Korea är 220 volt vid 60 hertz, och vägguttagen i hemmen har två runda hål. En turistsida från staden Gangneung anger dessa uttag som typ C och F – samma typer som i stora delar av kontinentala Europa, till exempel i Tyskland, Frankrike, Österrike, Spanien och Grekland.",
        },
        { h2: "Vad det innebär för dina apparater" },
        {
          ul: [
            "Stickproppar från kontinentala Europa, alltså även från Sverige, passar i regel utan adapter",
            "Stickproppar med platta stift – som i Storbritannien, USA, Fastlandskina, Taiwan och många andra länder – kräver en adapter",
            "Titta på etiketten på din laddare: står det INPUT 100–240V fungerar den med 220 V. Står det bara 110 V eller 120 V är den inte avsedd för den koreanska spänningen",
            "Hotell lånar ibland ut eller säljer adaptrar; de finns också på flygplatser, i större butiker och i närbutiker",
          ],
        },
        { source: { label: "Korea Tourism Organization — el och kommunikation", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Tillämpningsföreskrifter till ellagen, bilaga 3 – standardspänning och frekvens (på koreanska, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Vilka eluttag finns det i Korea?", a: "Uttag för stickproppar med två runda stift (typ C och F) – som i de flesta länder i kontinentala Europa, även i Sverige. Spänningen är 220 V vid 60 Hz." },
        { q: "Behöver jag en adapter i Korea för svenska stickproppar?", a: "I regel inte – stickproppar från kontinentala Europa passar oftast utan adapter. Kontrollera ändå INPUT-uppgiften på laddarens etikett: med 100–240 V fungerar den med 220 V." },
      ],
    },
    {
      slug: "helgdagar-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Helgdagar i Korea: resten av 2026 och året 2027",
      description: "Koreas officiella helgdagar för slutet av 2026 och hela 2027, med Seollal, Chuseok och ersättningslediga dagar – och två helgdagar som infördes 2026.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "kollektivtrafik-t-money", "vistelsens-langd-korea"],
      blocks: [
        {
          p: "De koreanska helgdagarna är fastställda i lag, och de som följer månkalendern infaller på olika datum varje år. Regeringen publicerar den officiella kalendern för varje år i den officiella kungörelsetidningen. Två ändringar från 2026 är viktiga: arbetarnas dag (1 maj) har blivit helgdag, liksom alla nationella högtidsdagar – därmed är även konstitutionsdagen (17 juli) åter helgdag.",
        },
        { h2: "Resten av 2026" },
        { ul: ["Fredag 25 december — juldagen"] },
        { h2: "2027 (officiell kalender)" },
        {
          ul: [
            "1 januari (fre) — nyårsdagen",
            "6–8 februari (lör–mån) — Seollal (månnyår), med ersättningsledig dag 9 februari (tis)",
            "1 mars (mån) — självständighetsrörelsens dag",
            "1 maj (lör) — arbetarnas dag, ersättningsledig dag 3 maj (mån)",
            "5 maj (ons) — barnens dag",
            "13 maj (tors) — Buddhas födelsedag",
            "6 juni (sön) — minnesdagen för de stupade (ingen ersättningsledig dag)",
            "17 juli (lör) — konstitutionsdagen, ersättningsledig dag 19 juli (mån)",
            "15 augusti (sön) — befrielsedagen, ersättningsledig dag 16 augusti (mån)",
            "14–16 september (tis–tors) — Chuseok",
            "3 oktober (sön) — nationens grundande dag, ersättningsledig dag 4 oktober (mån)",
            "9 oktober (lör) — Hangeuls dag, ersättningsledig dag 11 oktober (mån)",
            "25 december (lör) — juldagen, ersättningsledig dag 27 december (mån)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — officiell kalender 2027, kungörelse i den officiella tidningen 2026-0078 (på koreanska)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Förordningen om helgdagar för offentliga myndigheter (på koreanska)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Vad du kan vänta dig kring Seollal och Chuseok" },
        {
          p: "De två stora högtiderna enligt månkalendern varar tre dagar vardera, och många reser då hem till sina hemorter. Om din resa infaller under den perioden bör du boka transporter och boende i god tid. Lagen fastställer de offentliga myndigheternas helgdagar och överlåter privata företags arbetsdagar åt arbetsrätten: om en viss butik eller restaurang har öppet avgörs alltså av verksamheten själv. Kontrollera gärna i förväg.",
        },
        {
          note: "Regeringen kan genom regeringsbeslut införa ytterligare tillfälliga helgdagar, ibland med kort varsel. Om en sådan tillkännages för 2027 uppdaterar vi den här sidan.",
        },
      ],
      faq: [
        { q: "När infaller Chuseok 2027?", a: "Den 14–16 september 2027 (tisdag till torsdag), enligt den officiella kalender som publicerats i den officiella kungörelsetidningen." },
        { q: "När infaller Seollal (månnyår) 2027?", a: "Den 6–8 februari 2027, med en ersättningsledig dag tisdagen den 9 februari, eftersom en av dagarna infaller på en söndag." },
      ],
    },
    {
      slug: "kora-bil-i-korea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Köra bil i Korea: med internationellt körtillstånd, i ett år",
      description: `Det nationella körkortet räcker inte ensamt: besökare kör med internationellt körtillstånd, i ett år från inresan. Högertrafik, promillegräns ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "rokning-vejp-alkohol", "nodnummer-korea"],
      blocks: [
        {
          p: "Regeln som överraskar många: i Korea får du inte köra bil med enbart ditt nationella körkort. Den koreanska trafiksäkerhetsmyndigheten (Road Traffic Authority) säger det uttryckligen.",
        },
        { h2: "Vad som krävs" },
        {
          ul: [
            "Ett internationellt körtillstånd (IDP) utfärdat enligt 1949 års Genèvekonvention eller 1968 års Wienkonvention om vägtrafik, eller",
            "Ett IDP eller körkort som erkänns enligt ett bilateralt avtal mellan Korea och det utfärdande landet",
            "Det gäller i ett år från dagen för inresan till Korea och endast för de fordonskategorier som anges",
            "Det ger rätt att hyra bil, men inte att köra ett yrkesfordon som en taxi eller en hyrd lastbil",
          ],
        },
        {
          note: "Myndigheterna i ditt hemland kan ha mer specifika uppgifter om erkännandet av ditt körkort. Läs även ditt eget utrikesministeriums reseinformation och kontrollera med biluthyrningsfirman eller Road Traffic Authority före avresan.",
        },
        { source: { label: "Koreas vägtrafiklag, artikel 96 (på koreanska)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — utländska körkort (på koreanska)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Hyra bil" },
        {
          p: "Enligt Korea Tourism Organization kräver biluthyrningsfirmorna ett IDP, pass och ett kreditkort i förarens namn, och förarna måste vara över 21 år. Vissa vill också se det nationella körkortet, så ha det med dig. Det rör sig om firmornas villkor, inte lagkrav; kontrollera dem med den firma du bokar hos.",
        },
        { source: { label: "Korea Tourism Organization — köra bil i Korea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Trafikregler" },
        {
          ul: [
            "Högertrafik gäller",
            "Alla i fordonet måste använda bilbälte, på alla platser; små barn behöver bilbarnstol",
            `Promillegränsen är en alkoholkoncentration i blodet på ${BAC} och gäller även för cykel. På polisens begäran är det obligatoriskt att genomgå utandningsprov`,
            "Förare och passagerare på motorcykel måste bära hjälm",
            "Avstånd anges i kilometer, hastigheter i km/h",
          ],
        },
      ],
      faq: [
        { q: "Får jag köra bil i Korea med mitt nationella körkort?", a: "Inte ensamt. Enligt Road Traffic Authority räcker ett körkort utfärdat utomlands inte i sig. Besökare behöver ett internationellt körtillstånd enligt Genève- eller Wienkonventionen, eller ett som erkänns enligt ett bilateralt avtal." },
        { q: "Hur länge gäller ett internationellt körtillstånd i Korea?", a: "Ett år från dagen för inresan till Korea (Koreas vägtrafiklag, artikel 96)." },
      ],
    },
    {
      slug: "sjukvard-i-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Sjukvård i Korea: du betalar själv – därför behövs en försäkring",
      description: "Turister omfattas inte av Koreas nationella sjukförsäkring. Sjukhus med tolkar, rätt nummer att ringa och varför en reseförsäkring är viktig.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "nodnummer-korea", "mediciner-pa-resan"],
      blocks: [
        { h2: "Inget offentligt skydd för turister" },
        {
          p: "Koreas nationella sjukförsäkring (National Health Insurance) omfattar utländska medborgare först efter registrering som bosatta (registrering av utlänningar) och en viss tids vistelse i Korea, eller om de arbetar för en koreansk arbetsgivare. Den som reser in utan visum eller med en K-ETA är inte försäkrad och betalar vården själv.",
        },
        {
          p: "Vi har inte hittat något avtal som ger turister kostnadsfri eller subventionerad vård i Korea. En reseförsäkring som även täcker hemtransport rekommenderas därför starkt. För rekommendationer till resenärer från ditt land, läs ditt eget utrikesministeriums reseinformation.",
        },
        { source: { label: "Lagen om nationell sjukförsäkring, artikel 109 (på koreanska)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Sjukhus med tolkar" },
        {
          p: "Många stora koreanska sjukhus har ett International Health Care Center med personal som talar engelska och andra språk och hjälper till med tidsbokning och behandling. Korea Tourism Organization publicerar en förteckning, bland annat Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital och Seoul St. Mary's. De har öppet under kontorstid på vardagar – nattetid och på helger vänder du dig till en akutmottagning.",
        },
        { source: { label: "Korea Tourism Organization — nödsituationer och internationella kliniker", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Vilket nummer du ska ringa" },
        {
          ul: [
            "119 — ambulans (och räddningstjänst)",
            "1339 — Koreas myndighet för smittskydd (KDCA), som har öppet dygnet runt för frågor om sjukdomar och vid misstänkt smittsam sjukdom. Det är inget ambulansnummer. Utländska medborgare får hjälp via ett trepartssamtal med 1330 eller 1345",
            "1330 — Korea Travel Helpline, för tolkning och turistinformation (+82-2-1330 från utlandet)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — callcenter 1339 (på koreanska)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Läkemedel som du har med dig är en separat fråga: för vissa vanliga receptbelagda läkemedel krävs tillstånd före resan. Se sidan om att ta med läkemedel.",
        },
      ],
      faq: [
        { q: "Är vården gratis för turister i Korea?", a: "Nej. Korttidsbesökare omfattas inte av Koreas nationella sjukförsäkring och betalar vården själva; en reseförsäkring rekommenderas därför starkt." },
        { q: "Är 1339 ett nödnummer?", a: "Inte för ambulans. 1339 är smittskyddsmyndighetens linje för frågor om sjukdomar och vid misstänkt smitta. För ambulans ringer du 119." },
      ],
    },
    {
      slug: "nodnummer-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Nödnummer i Korea: 112, 119 och hjälp på engelska",
      description: "112 för polisen, 119 för räddningstjänst och ambulans. Vilka linjer som erbjuder tolkning (svenska finns inte), appen Emergency Ready och larm i telefonen.",
      checked: CHECKED,
      practical: true,
      related: ["ankomst-till-korea", "sjukvard-i-korea", "mobil-och-simkort"],
      blocks: [
        { h2: "Numren" },
        {
          ul: [
            "112 — polisen",
            "119 — räddningstjänst och ambulans",
            "1339 — frågor om smittsamma sjukdomar (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: turistinformation, tolkning och klagomål, per telefon eller chatt (+82-2-1330 från utlandet)",
            "1345 — Immigration Contact Center vid Koreas justitieministerium (+82-2-1345 från utlandet)",
          ],
        },
        { source: { label: "Korea Tourism Organization — nödsituationer", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Hjälp på ditt eget språk" },
        {
          ul: [
            "1345: koreanska, kinesiska och engelska kl. 9–22; vietnamesiska, thailändska, japanska, mongoliska, indonesiska/malajiska, franska, bengali, urdu, ryska, nepalesiska, khmer, burmesiska, tyska, spanska, filippinska, arabiska och singalesiska kl. 9–18. Svenska finns inte bland språken: vi rekommenderar att du använder engelska. Samtalen är avgiftsbelagda",
            "112: sedan mars 2024 erbjuder polisens linje tolkning på engelska och kinesiska dygnet runt via trepartssamtal",
            "1330: Korea Tourism Organization anger engelska, japanska, kinesiska, ryska, vietnamesiska, thailändska, malajiska och indonesiska – inte svenska",
            "119 tar även emot anmälningar via sms, med foto eller video – användbart när det är svårt att prata",
          ],
        },
        { source: { label: "Korean Culture and Information Service — tolkning dygnet runt för 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (på koreanska)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Appen Emergency Ready och larm i telefonen" },
        {
          p: "Den koreanska regeringens app Emergency Ready visar katastroflarm, skyddsrum, närmaste akutmottagningar och polisstationer samt instruktioner för första hjälpen. Korea Tourism Organization anger att den finns på 22 språk, bland annat engelska, kinesiska, tyska och franska. Oberoende av detta anger de mest brådskande nödmeddelandena via sms, som skickas till alla telefoner i ett område, sedan februari 2024 typen av katastrof och ett jordskalvs magnitud även på engelska, inte bara på koreanska.",
        },
        { source: { label: "Korea Tourism Organization — användbara appar och tjänster", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Koreas inrikes- och säkerhetsministerium — engelska i nödlarm, 28 februari 2024 (på koreanska)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Civilförsvarsövningar" },
        {
          p: "I Korea hålls regelbundet civilförsvarsövningar: sirener ljuder, trafiken stannar och människor hänvisas till skyddsrum, ofta i tunnelbanestationer eller underjordiska parkeringsgarage. För rekommendationer till resenärer, läs ditt eget utrikesministeriums reseinformation.",
        },
        {
          note: "Har du tappat bort något? Polisen driver en portal för hittegods, lost112.go.kr, på koreanska, engelska, japanska och kinesiska.",
        },
      ],
      faq: [
        { q: "Vilket är nödnumret i Korea?", a: "112 för polisen, 119 för räddningstjänst och ambulans." },
        { q: "Finns det en hjälplinje på svenska i Korea?", a: "Nej. Varken Immigration Contact Center 1345 eller Korea Travel Helpline 1330 erbjuder svenska; vi rekommenderar att du använder engelska. Polisens linje 112 erbjuder tolkning dygnet runt på engelska och kinesiska." },
      ],
    },
  ],
};
