import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Nederlands – praktische pagina's na aankomst (vertaling van data/pages-practical.ts naar het model van de-practical.ts, 2026-12-19).
 * Lezers: houders van een Nederlands of Belgisch paspoort (Nederland en Vlaanderen). Register: u-vorm, zakelijk.
 * Nederland en België zijn vrijgesteld van de K-ETA tot EXEMPT_UNTIL (K-ETA-bericht van 23-11-2026) → aankomstkaart nodig;
 * Nederland en België staan op de lijst van 42 e-gatelanden.
 * ⚠️ Getallen alleen via F. Feiten niet wijzigen – alleen de taal.
 * ⚠️ Geen uitspraken over erkenning van het Nederlandse/Belgische rijbewijs, zorgverdragen met Korea of reisadviezen van BuZa/FOD.
 * ⚠️ 1345 en 1330: Nederlands is geen van de talen → Engels aanraden.
 * Feiten en bronnen: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Gelokaliseerde schrijfwijzen. ⚠️ De waarden komen overeen met FACTS (geen andere gegevens invoeren). */
const EXEMPT_UNTIL = "31 december 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 maart 2026"; // = F.egateSince
const POWERBANK_SINCE = "20 april 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 liter"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12 oktober 2026";
/** Pagina toegevoegd op 2026-11-15 (luchthavens-korea), op die datum gecontroleerd aan de hand van officiële bronnen */
const CHECKED_NEW = "15 november 2026";
/** Pagina die de einddatum van de vrijstelling noemt, gecontroleerd op 2026-12-19 */
const CHECKED_EXEMPT = "19 december 2026";
const ADDED = "2026-12-19";

export const nlPractical: PracticalPack = {
  ui: { faq: "Veelgestelde vragen", source: "Bron", related: "Meer onderwerpen" },
  articles: [
    {
      slug: "aankomst-in-korea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Aankomst in Korea: praktische gids voor K-ETA-houders en vrijgestelde reizigers",
      description:
        "De K-ETA regelt het instappen. Wat daarna komt – aankomstkaart, e-gates, geld, btw-teruggave, vervoer, gezondheid, noodgevallen – gecontroleerd aan de hand van officiële bronnen.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["aankomstkaart-en-e-gates", "keta-vrijstelling-2027", "verblijfsduur-korea"],
      blocks: [
        {
          p: `Een K-ETA – of de tijdelijke vrijstelling, die tot en met ${EXEMPT_UNTIL} voor veel nationaliteiten geldt, waaronder Nederland en België – beantwoordt maar één vraag: of u zonder visum aan boord mag van een vlucht naar Korea. Met een Nederlands of Belgisch paspoort hebt u tot die datum dus geen K-ETA nodig; tenzij de vrijstelling opnieuw wordt verlengd, is de K-ETA naar verwachting vanaf 1 januari 2028 weer verplicht. Noch de K-ETA, noch de vrijstelling zegt iets over wat er op de luchthaven gebeurt, wat u mag meenemen, hoe u betaalt, hoe u zich verplaatst of wat u doet als er iets misgaat. Daarover gaan deze pagina's. Elke pagina is gecontroleerd bij de bevoegde Koreaanse instantie en verwijst daarnaar.`,
        },
        { h2: "Aan de grens" },
        { links: ["aankomstkaart-en-e-gates", "grenscontrole-bij-aankomst", "quarantaine-voedsel", "douanevrijstellingen-korea", "keta-vrijstelling-2027", "medicijnen-meenemen", "reizen-met-kinderen", "paspoort-en-gegevens"] },
        { h2: "Geld" },
        { links: ["geld-en-fooien", "btw-teruggave-korea"] },
        { h2: "Vervoer en bereikbaarheid" },
        { links: ["luchthavens-korea", "openbaar-vervoer-t-money", "autorijden-in-korea", "telefoon-en-simkaart", "stopcontacten-en-spanning", "feestdagen-korea"] },
        { h2: "Gezondheid en veiligheid" },
        { links: ["zorg-in-korea", "noodnummers-korea", "roken-vapen-alcohol"] },
        { h2: "Terugvlucht" },
        { links: ["vloeistoffen-en-powerbanks", "vertrek-en-terugkeer", "verblijfsduur-korea"] },
        {
          note: "Een onderwerp waarover wij geen aparte pagina hebben geschreven: de geldigheid van het paspoort. De Koreaanse wet vereist een geldig paspoort; een officiële minimale resterende geldigheid voor visumvrije inreizigers hebben wij niet gevonden. Luchtvaartmaatschappijen en transitlanden kunnen eigen regels hanteren: informeer daarom bij hen.",
        },
      ],
    },
    {
      slug: "luchthavens-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "De belangrijkste internationale luchthavens van Korea: Incheon, Gimpo, Gimhae en Jeju",
      description:
        "Controleer de terminal van Incheon op uw e-ticket, reken 1–2 uur voor de inreisformaliteiten voordat u aansluitend vervoer boekt en gebruik alleen de officiële taxistandplaatsen.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["aankomst-in-korea", "aankomstkaart-en-e-gates", "transit-via-korea", "openbaar-vervoer-t-money"],
      blocks: [
        {
          p: "De meeste internationale bezoekers komen aan op Incheon International Airport, beheerd door de Incheon International Airport Corporation. Gimpo, Gimhae (Busan) en Jeju worden beheerd door de Korea Airports Corporation.",
        },
        { h2: "Incheon: twee terminals" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Voor Terminal 2 worden onder meer Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan en Delta Air Lines vermeld",
            "Voor Terminal 1 worden onder meer Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines en andere buitenlandse maatschappijen vermeld",
            "Informatie: 1577-2600 (7–22 uur, het hele jaar)",
          ],
        },
        {
          note: "Volgens de luchthaven Incheon kan de werkelijke terminal afwijken door codeshare-vluchten en andere afspraken tussen luchtvaartmaatschappijen. Controleer de terminal op uw e-ticket.",
        },
        { h2: "Aankomst in Incheon" },
        {
          ul: [
            "Wie aankomt bij de Concourse (satellietgebouw), gaat met de pendeltrein (24 uur per dag in bedrijf) naar de terminal",
            "Daarna volgt de grenscontrole. Volgens de instructies van de luchthaven Incheon vullen alleen niet-geregistreerde buitenlanders de aankomstkaart in; de K-ETA-gids vermeldt dat K-ETA-houders deze niet hoeven in te dienen. Met een Nederlands of Belgisch paspoort en zonder K-ETA vult u de aankomstkaart dus wel in",
            "Na de grenscontrole gaat u met de roltrap naar de begane grond, naar de bagageafhandeling",
          ],
        },
        { h2: "Van Incheon naar de stad" },
        {
          ul: [
            "De luchthaven Incheon raadt aan bij het boeken van openbaar vervoer 1–2 uur na de landing te rekenen voor de inreisformaliteiten",
            "De stations van de Airport Railroad (AREX) bevinden zich in het Transportation Center op niveau B1 van elke terminal. Volgens de lijnkaart duurt de rit van Terminal 1 naar de luchthaven Gimpo ongeveer 44 minuten; in Gimpo kunt u overstappen op metrolijn 5 en 9, de Gimpo Goldline en de Seohae Line",
            "De AREX verbindt ook de twee terminals: ongeveer 6 minuten, 1.050 won – de rit is niet gratis",
            "Buskaartjes koopt u in Terminal 1 binnen bij uitgang 4 en 9, en buiten bij uitgang 4, 6, 7, 8, 11 en 13",
            "Taxi: de luchthaven Incheon waarschuwt dat illegaal ronselen en te hoge tarieven door call-vans die zich als taxi voordoen veel voorkomen, en raadt aan de officiële taxistandplaatsen te gebruiken",
            "Bagagebezorging (T-Luggage): balie tegenover de incheckbalies B op de 3e verdieping van Terminal 1 en tegenover de incheckbalies H op de 3e verdieping van Terminal 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seoel)" },
        {
          p: "Gimpo International Airport ligt aan 112 Haneul-gil, Gangseo-gu, Seoel, en heeft aparte terminals voor binnenlandse en internationale vluchten. Station Gimpo Airport verbindt de Airport Railroad met metrolijn 5 en 9, de Gimpo Goldline en de Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Gimhae International Airport ligt in Gangseo-gu, Busan. Een nieuwe internationale terminal werd in oktober 2007 geopend en in juli 2017 uitgebreid. De limousinebus naar Seomyeon en Bujeon vertrekt bij beide terminals, internationaal en binnenlands, vanaf halte 3 op de begane grond.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport ligt aan 2 Gonghang-ro, Jeju-si, Jeju-do. Limousinebus 600 stopt voor gate 5",
            `Sinds 1 september 2022 moeten reizigers uit K-ETA-landen vóór het instappen in een vliegtuig of schip dat vanuit het buitenland naar Jeju gaat een K-ETA hebben, tenzij een vrijstelling voor hen geldt – net als in de rest van Korea. Voor Nederlandse en Belgische paspoorten is dat momenteel het geval tot en met ${EXEMPT_UNTIL}`,
            "Daarnaast bestaat er voor Jeju een eigen visumvrijstelling voor toerisme en transit met een rechtstreekse internationale vlucht of boot, met een verblijf van 30 dagen dat beperkt is tot het eiland. Sommige nationaliteiten zijn daarvan uitgesloten; de lijst staat op het Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "De registratie voor de e-gates op de dag van aankomst – ook mogelijk voor reizigers met een Nederlands of Belgisch paspoort – wordt uitgelegd op de pagina over de aankomstkaart en de e-gates.",
        },
      ],
      faq: [
        { q: "Op welke terminal van Incheon komt u aan?", a: "Dat hangt af van de luchtvaartmaatschappij en kan bij codeshare-vluchten verschillen. Volgens de luchthaven Incheon controleert u de terminal op uw e-ticket." },
        { q: "Hoe reist u tussen Terminal 1 en Terminal 2 van Incheon?", a: "Met de Airport Railroad. De luchthaven Incheon noemt ongeveer 6 minuten en een tarief van 1.050 won; de rit is niet gratis." },
      ],
    },
    {
      slug: "aankomstkaart-en-e-gates",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Aankomstkaart en e-gates in Korea: wie vult wat in, wie gaat sneller door",
      description: `Zonder K-ETA vult u de aankomstkaart in (online vanaf ${F.earrivalDaysBefore} dagen vooraf). Sinds ${EGATE_SINCE} kunnen reizigers vanaf ${F.egateMinAge} jaar uit ${F.egateCountries} landen de e-gates gebruiken.`,
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "reizen-met-kinderen", "keta-vrijstelling-2027"],
      blocks: [
        {
          p: "Twee zaken bepalen hoe uw aankomst in Korea verloopt, en geen van beide is de K-ETA zelf: of u een aankomstkaart moet indienen en of u de automatische poorten kunt gebruiken in plaats van de bemande balies.",
        },
        { h2: "Wie een aankomstkaart moet indienen" },
        {
          p: "In principe dient elke buitenlander bij binnenkomst in Korea een aankomstkaart in. De belangrijkste uitzondering voor bezoekers is een geldige K-ETA: wie die heeft en zonder visum inreist, hoeft de kaart niet in te vullen. Alle anderen wel – ook wie geen K-ETA nodig heeft. Voor reizigers met een Nederlands of Belgisch paspoort betekent dit momenteel: de aankomstkaart invullen.",
        },
        {
          ul: [
            `Burgers van landen met een tijdelijke vrijstelling van de K-ETA (tot en met ${EXEMPT_UNTIL}, waaronder Nederland en België) – kaart nodig`,
            `Minderjarigen tot en met ${F.ketaChildMaxAge} jaar en volwassenen vanaf ${F.ketaSeniorMinAge} jaar, op grond van hun leeftijd vrijgesteld van de K-ETA – kaart nodig`,
            "Houders van een visum – kaart nodig (ook als zij daarnaast een K-ETA hebben, maar met het visum inreizen)",
            "Houders van een geldige K-ETA die zonder visum inreizen – geen kaart",
          ],
        },
        {
          note: "Dit is het enige praktische voordeel van een K-ETA aanvragen terwijl u vrijgesteld bent: volgens de Koreaanse autoriteiten kunnen vrijgestelde reizigers toch een aanvraag indienen, de vergoeding betalen en zo de aankomstkaart overslaan. Of dat de kosten waard is, is een persoonlijke afweging: de kaart zelf is gratis en in enkele minuten ingevuld.",
        },
        { h2: "De e-Arrival card (elektronische aankomstkaart)" },
        {
          ul: [
            `U vult deze in op e-arrivalcard.go.kr vanaf ${F.earrivalDaysBefore} dagen vóór aankomst, gerekend in Koreaanse tijd en inclusief de dag van aankomst (aankomst op de 31e: indienen op de 29e, 30e of 31e)`,
            "Zij is gratis. De officiële website werkt in de browser op computer en smartphone; er is geen app",
            "Zij heeft dezelfde waarde als de papieren kaart, die beschikbaar blijft voor wie daaraan de voorkeur geeft",
            `Zij vervalt ${F.earrivalValidHours} uur na indiening en met de grenscontrole: voor elke inreis vult u een nieuwe in`,
            "U kunt haar ook na de landing invullen, zolang u de balie van de grenscontrole nog niet hebt bereikt",
            "Het is een ander systeem dan de K-ETA. Websites die beide tegen betaling aanbieden, zijn niet officieel",
          ],
        },
        { source: { label: "Koreaans ministerie van Justitie — gids voor de e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Koreaans ministerie van Justitie — wie de e-Arrival card moet invullen", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Vingerafdrukken en foto" },
        {
          p: `Van buitenlanders vanaf ${F.biometricsMinAge} jaar worden bij binnenkomst de afdrukken van beide wijsvingers genomen en wordt een gezichtsfoto gemaakt. Kinderen jonger dan ${F.biometricsMinAge} jaar zijn daarvan vrijgesteld.`,
        },
        { source: { label: "Korea Immigration Service — controle van vingerafdrukken van buitenlanders", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "E-gates bij aankomst voor bezoekers" },
        {
          p: `Sinds ${EGATE_SINCE} kunnen visumvrij inreizende bezoekers vanaf ${F.egateMinAge} jaar uit ${F.egateCountries} landen en gebieden zich bij aankomst registreren en daarna de automatische inreispoorten gebruiken. Nederland en België horen daarbij: de lijst omvat de lidstaten van de EU en het Schengengebied en verder onder meer het Verenigd Koninkrijk, Canada, Japan, Taiwan, Hongkong, Macau, Singapore, de Verenigde Arabische Emiraten, Mexico, Australië en Nieuw-Zeeland. De Verenigde Staten staan er niet op.`,
        },
        {
          ul: [
            "De registratiebalies bevinden zich in de aankomsthallen van de luchthavens Incheon (Terminal 1 en 2) en Jeju",
            "De procedure: paspoort scannen, vingerafdrukken registreren, gezicht registreren – daarna door de poort",
            "Eenmaal geregistreerd kunt u de poorten ook bij latere reizen gebruiken, ook op andere luchthavens",
          ],
        },
        { h2: "E-gates bij vertrek" },
        {
          p: `Bij vertrek is het eenvoudiger: kortverblijvende bezoekers vanaf ${F.egateMinAge} jaar kunnen de vertrek-e-gates gebruiken zonder voorafgaande registratie.`,
        },
        { source: { label: `Persbericht Koreaans ministerie van Justitie, 16 maart 2026 — e-gates bij aankomst open voor ${F.egateCountries} landen (Koreaans, pdf)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Het gebruik van een e-gate verandert niets aan uw verblijf. De toegestane duur hangt nog steeds af van de visumvrijstelling voor uw land, en het is niet de K-ETA die toegang geeft tot de poorten.",
        },
      ],
      faq: [
        {
          q: "Hebt u een aankomstkaart nodig, ook al zijn Nederland en België vrijgesteld van de K-ETA?",
          a: "Ja. Reizigers met een tijdelijke vrijstelling, net als kinderen en ouderen die op grond van hun leeftijd zijn vrijgesteld, moeten een aankomstkaart indienen – online (e-Arrival card) of op papier. Alleen houders van een geldige K-ETA die zonder visum inreizen, zijn daarvan vrijgesteld.",
        },
        {
          q: "Kunnen Nederlanders en Belgen bij aankomst in Korea de e-gates gebruiken?",
          a: `Ja. Nederland en België behoren tot de ${F.egateCountries} landen en gebieden waarvan visumvrij inreizende burgers vanaf ${F.egateMinAge} jaar zich sinds ${EGATE_SINCE} bij aankomst in Incheon of Jeju kunnen registreren en daarna de poorten kunnen gebruiken. De Verenigde Staten staan niet op de lijst.`,
        },
        {
          q: "Is de e-Arrival card hetzelfde als de K-ETA?",
          a: `Nee. De e-Arrival card is een gratis inreisverklaring die voor één inreis geldt; de K-ETA is een betaalde reisvergunning die tot ${F.validYears} jaar geldig is. De officiële website vermeldt dit uitdrukkelijk.`,
        },
      ],
    },
    {
      slug: "vloeistoffen-en-powerbanks",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Terugvlucht uit Korea: de ${LIQUID_ML}-regel en hoogstens ${F.powerBankMax} powerbanks`,
      description: `Handbagage: vloeistoffen in verpakkingen tot ${LIQUID_ML} in een zakje van ${LIQUID_BAG}. Sinds ${POWERBANK_SINCE} hoogstens ${F.powerBankMax} powerbanks per persoon, niet opladen aan boord.`,
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "btw-teruggave-korea", "medicijnen-meenemen"],
      blocks: [
        {
          p: "De regels voor vloeistoffen bij de beveiligingscontrole op Koreaanse luchthavens zijn de bekende internationale regels. Nieuw in 2026 zijn de powerbanks: Korea hanteert nu een van de strengste regels, die als internationale norm is overgenomen.",
        },
        { h2: "Vloeistoffen in de handbagage (internationale vluchten)" },
        {
          ul: [
            `Elke verpakking hoogstens ${LIQUID_ML} – het gaat om de inhoud van de verpakking, niet om de hoeveelheid die er nog in zit`,
            `Alle verpakkingen in één doorzichtig, hersluitbaar plastic zakje van niet meer dan ${LIQUID_BAG} per persoon`,
            "Ook vloeibare of gelachtige levensmiddelen vallen hieronder – waaronder gochujang en kimchi",
            "Op binnenlandse vluchten binnen Korea geldt geen limiet voor vloeistoffen",
          ],
        },
        { h2: "Uitzonderingen" },
        {
          ul: [
            `Producten voor baby's en kinderen tot ${F.babyItemsMaxAge} jaar – melk, water, sap, babyvoeding, vochtige doekjes – in de hoeveelheid die voor de vlucht nodig is`,
            `Vloeibare geneesmiddelen boven ${LIQUID_ML} (bijvoorbeeld insuline) met een medische verklaring of recept in het Koreaans of Engels, in de hoeveelheid die aan boord nodig is; de rest gaat in de ruimbagage`,
            "Taxfree gekochte vloeistoffen in elke hoeveelheid, maar alleen in de verzegelde taxfreezak die tot het instappen op de vlucht naar de eindbestemming ongeopend blijft",
          ],
        },
        {
          note: "Bij een overstap op een andere luchthaven gelden de regels van die luchthaven, en vloeistoffen kunnen daar worden ingenomen, ook als Incheon ze heeft doorgelaten. Informeer bij uw luchtvaartmaatschappij voordat u taxfree koopt voor een aansluitende vlucht.",
        },
        { source: { label: "Incheon International Airport — verboden en beperkte voorwerpen (Koreaans)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — veelgestelde vragen over beperkte voorwerpen (Koreaans)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Powerbanks sinds ${POWERBANK_SINCE}` },
        {
          ul: [
            `Hoogstens ${F.powerBankMax} powerbanks per persoon, elk niet meer dan ${F.powerBankWh}`,
            "Powerbanks tussen 100 en 160 Wh vereisen toestemming van de luchtvaartmaatschappij; boven 160 Wh zijn ze niet toegestaan",
            "Alleen in de handbagage – in de ruimbagage zijn powerbanks niet toegestaan",
            "Aan boord mag de powerbank niet worden opgeladen en niet worden gebruikt om de telefoon of andere apparaten op te laden",
          ],
        },
        {
          p: "Korea heeft de regel ingevoerd na de brand van een powerbank aan boord van een toestel van Air Busan in januari 2025. De Internationale Burgerluchtvaartorganisatie (ICAO) heeft haar op 27 maart 2026 opgenomen in haar voorschriften voor gevaarlijke goederen. Sommige landen hanteren al strengere regels: controleer ook voor de terugvlucht de limieten van uw luchtvaartmaatschappij.",
        },
        { source: { label: "Koreaans ministerie van Grond, Infrastructuur en Transport — regels voor powerbanks, 8 april 2026 (Koreaans)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Soms leest u dat Koreaanse luchthavens de limiet voor vloeistoffen dankzij nieuwe scanners zouden hebben versoepeld. Op de websites van het ministerie van Transport en de luchthaven Incheon hebben wij daarvoor geen bevestiging gevonden: daar staat nog steeds de ${LIQUID_ML}-regel, en daarvan gaat u het best uit.`,
        },
      ],
      faq: [
        {
          q: "Mag u kimchi meenemen in de handbagage?",
          a: `Alleen in verpakkingen tot ${LIQUID_ML} in het zakje van ${LIQUID_BAG} – de luchthaven Incheon beschouwt het als vloeibaar levensmiddel. Grotere hoeveelheden gaan in de ruimbagage.`,
        },
        {
          q: "Hoeveel powerbanks mag u meenemen op een vlucht vanuit Korea?",
          a: `Sinds ${POWERBANK_SINCE}: tot ${F.powerBankMax} per persoon, elk niet meer dan ${F.powerBankWh}, alleen in de handbagage, en tijdens de vlucht mogen ze niet worden opgeladen of gebruikt.`,
        },
      ],
    },
    {
      slug: "geld-en-fooien",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Geld in Korea: won, kaarten, fooien en contant geld boven ${F.cashDeclareOver}`,
      description: `Kaarten worden bijna overal geaccepteerd, op markten is vaak contant geld nodig, fooien zijn niet gebruikelijk. Contant geld en cheques boven ${F.cashDeclareOver} meldt u bij aankomst aan.`,
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "btw-teruggave-korea", "openbaar-vervoer-t-money"],
      blocks: [
        { p: "De munteenheid van Korea is de won (KRW, ₩). Er zijn bankbiljetten van 1.000, 5.000, 10.000 en 50.000 won en munten van 10, 50, 100 en 500 won." },
        { h2: "Kaarten en contant geld" },
        {
          ul: [
            "Volgens de Korea Tourism Organization worden Visa, Mastercard, American Express, JCB en UnionPay in de meeste winkels, hotels en warenhuizen geaccepteerd",
            "Op traditionele markten en bij straatkraampjes wordt vaak alleen contant geld aangenomen: neem daarom wat contanten mee",
            "Oplaadbare vervoerskaarten zoals T-money werken ook als betaalmiddel bij aangesloten zaken die het logo van de kaart tonen",
            "Geld wisselt u bij een bank of een erkend wisselkantoor; banken zijn doorgaans op werkdagen van 9 tot 16 uur geopend",
          ],
        },
        { source: { label: "Korea Tourism Organization — valuta en wisselen", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Fooien" },
        {
          p: "De Korea Tourism Organization is duidelijk: in Korea is een fooi niet nodig en wordt die ook niet verwacht. Extra water en het bijvullen van bijgerechten in het restaurant zijn gratis.",
        },
        { source: { label: "Korea Tourism Organization — de Koreaanse keuken", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Meer dan ${F.cashDeclareOver} bij u` },
        {
          p: `Als vreemde valuta, wonbiljetten en cheques – inclusief bankcheques in won – die u bij u hebt samen meer dan ${F.cashDeclareOver} bedragen, moet u dit bij aankomst bij de douane aangeven. U kruist punt 3 van de douaneaangifte aan en vermeldt het bedrag; de douane geeft u een bewijs van aangifte. Dat bewijs kan niet meer worden afgegeven nadat u het inreisgebied hebt verlaten: doe de aangifte daarom bij aankomst.`,
        },
        {
          ul: [
            "Het gaat om een aangifteplicht, niet om een limiet – u mag meer meenemen, zolang u het aangeeft",
            `Bij het niet aangeven riskeert u een bestuurlijke boete tot ${F.cashAdminFineMax}`,
            `Als het niet aangegeven bedrag hoger is dan ${F.cashCriminalOver}, is er sprake van een strafbaar feit (tot een jaar gevangenisstraf of een geldboete)`,
            "Bij vertrek mogen bezoekers zonder nieuwe aangifte maximaal het bij aankomst aangegeven bedrag uitvoeren",
          ],
        },
        { source: { label: "Korea Customs Service — aangifte van vreemde valuta", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Wet op deviezentransacties (Foreign Exchange Transactions Act) (Koreaans)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Geeft u in Koreaanse restaurants een fooi?", a: "Nee. Volgens de Korea Tourism Organization is een fooi in Korea niet nodig en wordt die ook niet verwacht." },
        {
          q: "Hoeveel contant geld mag u meenemen naar Korea?",
          a: `Er is geen maximum. Als vreemde valuta, wonbiljetten en cheques samen meer dan ${F.cashDeclareOver} bedragen, moet u het bedrag bij aankomst wel bij de douane aangeven.`,
        },
      ],
    },
    {
      slug: "btw-teruggave-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Btw-teruggave in Korea: vanaf ${F.taxRefundMin} – ook direct in de winkel`,
      description: `Bezoekers krijgen de btw terug vanaf ${F.taxRefundMin} per aankoop. Direct in de winkel: onder ${F.immediateRefundPerPurchase} per aankoop, ${F.immediateRefundTotal} per reis.`,
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "geld-en-fooien", "vloeistoffen-en-powerbanks"],
      blocks: [
        {
          p: "In Korea is de btw in de prijzen inbegrepen. Buitenlandse bezoekers kunnen die terugkrijgen voor goederen die zij bij vertrek meenemen, mits zij kopen in een aangesloten taxfreewinkel en de goederen Korea binnen de termijn verlaten.",
        },
        { h2: "Wie er recht op heeft" },
        {
          ul: [
            "Niet-ingezetenen van Korea – de Korea Tourism Organization omschrijft hen als buitenlanders die korter dan zes maanden in Korea verblijven",
            "Geen recht hebben ingezetenen van Korea, bedrijven, en diplomatiek en militair personeel dat in Korea is gestationeerd",
          ],
        },
        { h2: "De regels" },
        {
          ul: [
            `Minstens ${F.taxRefundMin} per aankoop (inclusief belasting) in een winkel die taxfree winkelen aanbiedt`,
            `De goederen moeten Korea binnen ${F.taxRefundExportMonths} maanden na aankoop verlaten`,
            "Uitgesloten zijn tabaksproducten, verslavende geneesmiddelen en goederen waarvoor een in- of uitvoerverbod geldt",
          ],
        },
        { h2: "Directe teruggave in de winkel" },
        {
          p: `Veel winkels trekken de belasting direct aan de kassa af. Dat kan alleen als elke afzonderlijke aankoop lager is dan ${F.immediateRefundPerPurchase} en de aankopen met directe teruggave tijdens de reis samen niet hoger zijn dan ${F.immediateRefundTotal}. Boven deze grenzen vraagt u de teruggave achteraf aan.`,
        },
        { h2: "Teruggave op de luchthaven of in de stad" },
        {
          ul: [
            "Houd bij vertrek uit Korea uw paspoort, bonnen en goederen (ongeopend en ongebruikt) bij de hand – de douane kan vragen ze te zien",
            "Op luchthavens met douanekiosken voert u de gegevens van uw paspoort en bonnen in bij de kiosk; alleen als u voor een controle wordt geselecteerd, gaat u naar de douanebalie",
            `Teruggavebalies in de stad accepteren bonnen tot ${F.downtownRefundCap} per stuk; op luchthavens en veerterminals geldt geen limiet`,
          ],
        },
        { source: { label: "Korea Customs Service — teruggave van belasting", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — taxfree en belastingteruggave", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Bijzondere btw-regels voor buitenlandse toeristen – presidentieel besluit (Koreaans)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Vraag het teruggavebedrag na in de winkel, niet in een gids: het hangt af van de aankoop en van de teruggaveaanbieder, en wij hebben geen officiële tabel gevonden die wij kunnen weergeven.",
        },
      ],
      faq: [
        { q: "Vanaf welk bedrag hebt u in Korea recht op btw-teruggave?", a: `Vanaf ${F.taxRefundMin} per aankoop, inclusief belasting, in een aangesloten taxfreewinkel.` },
        {
          q: "Kunt u de teruggave direct in de winkel krijgen?",
          a: `Ja, in winkels die deze dienst aanbieden – als de aankoop lager is dan ${F.immediateRefundPerPurchase} en de directe teruggaven tijdens de reis samen niet hoger zijn dan ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "medicijnen-meenemen",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Medicijnen meenemen naar Korea: waarvoor u vóór de reis toestemming nodig hebt",
      description: `Gewone medicijnen: tot ${F.medsBottles} verpakkingen of ${F.medsMonths} maanden gebruik. ADHD-medicatie, codeïne, slaapmiddelen en andere gecontroleerde middelen alleen met toestemming.`,
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "zorg-in-korea", "vloeistoffen-en-powerbanks"],
      blocks: [
        {
          p: "De meeste reizigers nemen enkele verpakkingen gewone medicijnen mee en hoeven zich nergens zorgen over te maken. Een kleine groep neemt echter iets mee dat volgens de Koreaanse wet een gecontroleerde stof is – vaak een heel gewoon middel in het eigen land – en daarvoor is vóór de reis toestemming nodig, geen aangifte op de luchthaven.",
        },
        { h2: "Gewone medicijnen voor eigen gebruik" },
        {
          ul: [
            `Tot ${F.medsBottles} verpakkingen of tot ${F.medsMonths} maanden gebruik volgens de voorgeschreven dosering`,
            `Zij vallen binnen de douanevrijstelling van ${F.customsGoodsAllowance} – zij komen daar niet bovenop`,
            "Voor sommige middelen die de douane als misbruikgevoelig beschouwt (bijvoorbeeld bepaalde middelen tegen erectiestoornissen) is een recept van een Koreaanse arts vereist",
          ],
        },
        { source: { label: "Douane Incheon — geneesmiddelen bij inreis (Koreaans)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Geneesmiddelen met verdovende of psychotrope werkzame stoffen" },
        {
          p: "Als een geneesmiddel een verdovende of psychotrope werkzame stof bevat, behandelt de Koreaanse wet het als zodanig – ook als het in uw eigen land vrij verkrijgbaar is of door een arts is voorgeschreven. Wie het zonder voorafgaande toestemming van het ministerie voor Voedsel- en Geneesmiddelenveiligheid (MFDS) invoert, kan strafrechtelijk worden vervolgd.",
        },
        {
          p: "De Koreaanse douane noemt onder meer de volgende werkzame stoffen:",
        },
        {
          ul: [
            "Codeïne, morfine, oxycodon, tapentadol, methadon",
            "Methylfenidaat en amfetaminen – veelgebruikte middelen bij ADHD",
            "Zolpidem, alprazolam, diazepam, lorazepam, clonazepam – slaap- en kalmeringsmiddelen",
            "Dextromethorfan – aanwezig in sommige middelen tegen hoest en verkoudheid",
          ],
        },
        { h2: "Hoe u toestemming krijgt" },
        {
          ul: [
            "U vraagt deze vóór de reis online aan bij het MFDS via het portaal nedrug.mfds.go.kr (aanvraag voor invoer van verdovende middelen voor persoonlijk medisch gebruik)",
            "Nodig zijn een kopie van uw reisdocumenten, een document met het geneesmiddel, de hoeveelheid, de verblijfsduur en het doel, en een medische diagnose (van een Koreaanse of buitenlandse zorginstelling) – of een uitvoervergunning van de overheid van het land van vertrek",
            "De regel geldt op dezelfde manier voor Koreanen en buitenlanders",
          ],
        },
        { source: { label: "Korea Customs Service — geneesmiddelen met verdovende werkzame stoffen (Koreaans)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministerie voor Voedsel- en Geneesmiddelenveiligheid (MFDS) — invoer van verdovende middelen voor persoonlijk medisch gebruik", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Cannabis en CBD" },
        {
          p: "Het invoeren in Korea van welk cannabisproduct dan ook – inclusief CBD-olie en cartridges voor e-sigaretten – is een strafbaar feit. Dat geldt ook als zulke producten in uw eigen land legaal zijn.",
        },
        {
          note: "Wij weten niet hoe lang het MFDS over een beslissing doet: het publiceert geen behandeltermijnen. Dien de aanvraag zo vroeg mogelijk in en informeer bij twijfel of een werkzame stof gecontroleerd is vóór vertrek bij het MFDS.",
        },
      ],
      faq: [
        {
          q: "Mag u ADHD-medicatie meenemen naar Korea?",
          a: "Methylfenidaat en amfetaminen zijn in Korea gecontroleerde stoffen. Vóór de reis hebt u toestemming nodig van het ministerie voor Voedsel- en Geneesmiddelenveiligheid, die u online aanvraagt met een medische diagnose.",
        },
        {
          q: "Is CBD-olie in Korea toegestaan?",
          a: "Nee. Volgens de Koreaanse douane is het invoeren van welk cannabisproduct dan ook, inclusief CBD-olie en cartridges voor e-sigaretten, een strafbaar feit.",
        },
      ],
    },
    {
      slug: "roken-vapen-alcohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Roken, vapen en alcohol in Korea: vanaf ${F.customsAgeMin} jaar naar geboortejaar, ${F.smokingFine} boete`,
      description: `Alcohol en tabak mag u kopen vanaf het jaar waarin u ${F.customsAgeMin} wordt. Roken of vapen waar het verboden is, kost ${F.smokingFine}. Alcohollimiet: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "autorijden-in-korea", "geld-en-fooien"],
      blocks: [
        { h2: "De minimumleeftijd" },
        {
          p: `De verkoop van alcohol en tabak aan personen jonger dan ${F.customsAgeMin} jaar is verboden. In Korea wordt gerekend naar het geboortejaar: vanaf 1 januari van het jaar waarin u ${F.customsAgeMin} wordt, geldt u hiervoor als volwassene. Verkopers moeten leeftijd en identiteit controleren: neem uw paspoort mee.`,
        },
        { source: { label: "Wet op de bescherming van jongeren (Juvenile Protection Act) (Koreaans)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Waar u niet mag roken" },
        {
          p: "Een groot deel van de openbare ruimte is wettelijk rookvrij. De wet op de bevordering van de volksgezondheid (National Health Promotion Act) verklaart hele gebouwen tot rookvrije zone, waaronder:",
        },
        {
          ul: [
            "Wachtruimten en perrons van luchthavens, trein- en busstations, ondergrondse doorgangen en grotere vervoermiddelen",
            "Hotels en andere toeristische accommodaties",
            "Restaurants, cafés en bakkerijen boven een bepaalde oppervlakte",
            "Ziekenhuizen, scholen en openbare toiletten",
            "Andere plaatsen die gemeenten bij verordening aanwijzen – vaak parken, bushaltes en straten",
          ],
        },
        {
          p: `Wie in een rookvrije zone rookt, betaalt een boete van ${F.smokingFine} (in door gemeenten aangewezen zones tot dat bedrag).`,
        },
        { h2: "Ook e-sigaretten" },
        {
          p: "Sinds 24 april 2026 beschouwt de Koreaanse wet ook producten met natuurlijke of synthetische nicotine als tabak. Het ministerie van Volksgezondheid bevestigt dat e-sigaretten met synthetische nicotine onder dezelfde verboden vallen als sigaretten.",
        },
        { source: { label: "Koreaans ministerie van Volksgezondheid en Welzijn — e-sigaretten met synthetische nicotine, 23 juni 2026 (Koreaans)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Wet op de bevordering van de volksgezondheid (National Health Promotion Act) (Koreaans)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alcohol in het openbaar" },
        {
          p: "Er is geen landelijk verbod op het drinken van alcohol in het openbaar. Gemeenten kunnen bij verordening zones instellen waar alcohol verboden is, met boetes tot 100.000 won: let in parken en vergelijkbare plaatsen op de borden.",
        },
        { h2: "Alcohol in het verkeer" },
        {
          p: `De limiet is een bloedalcoholgehalte van ${BAC} en geldt voor fietsen net zo goed als voor auto's.`,
        },
        { source: { label: "Koreaanse verkeerswet (Road Traffic Act) (Koreaans)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Voor het invoeren van sigaretten en alcohol in Korea geldt de douanevrijstelling (${F.customsCigarettes} sigaretten; alcohol tot ${F.customsAlcoholLitres} liter en ${F.customsAlcoholValue}); reizigers jonger dan ${F.customsAgeMin} jaar hebben voor geen van beide een vrijstelling.`,
        },
      ],
      faq: [
        { q: "Vanaf welke leeftijd mag u in Korea alcohol drinken?", a: `Vanaf ${F.customsAgeMin} jaar, gerekend naar het geboortejaar: vanaf 1 januari van het jaar waarin u ${F.customsAgeMin} wordt, mag u alcohol en tabak kopen.` },
        { q: "Mag u vapen waar roken verboden is?", a: "Nee. E-sigaretten, inclusief vloeistoffen met synthetische nicotine, gelden als tabak en mogen niet in rookvrije zones worden gebruikt." },
      ],
    },
    {
      slug: "reizen-met-kinderen",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Met kinderen naar Korea: tot en met ${F.ketaChildMaxAge} jaar geen K-ETA, maar wel een aankomstkaart`,
      description: `Kinderen die op de dag van inreis hoogstens ${F.ketaChildMaxAge} jaar zijn, hebben geen K-ETA nodig, maar wel een aankomstkaart. Wat voor gezinnen geldt aan de grens en tijdens de vlucht.`,
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "aankomstkaart-en-e-gates", "vloeistoffen-en-powerbanks", "keta-vrijstelling-2027"],
      blocks: [
        { h2: "K-ETA: vrijstelling op grond van leeftijd" },
        {
          p: `Sinds 3 juli 2023 zijn reizigers die op de dag van inreis in Korea ${F.ketaChildMaxAge} jaar of jonger zijn – of ${F.ketaSeniorMinAge} jaar of ouder – vrijgesteld van de K-ETA-plicht. Het gaat om de leeftijd op de dag van inreis: wie vóór aankomst 18 wordt, heeft een eigen K-ETA nodig, tenzij zijn of haar nationaliteit onder de tijdelijke vrijstelling tot en met ${EXEMPT_UNTIL} valt, zoals momenteel voor Nederlandse en Belgische paspoorten.`,
        },
        { source: { label: "K-ETA — bericht over de vrijstelling op grond van leeftijd (Koreaans)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "De aankomstkaart blijft verplicht" },
        {
          p: "Omdat vrijgestelde kinderen geen K-ETA hebben, moeten zij een aankomstkaart indienen – online via de e-Arrival card of op papier. Kinderen jonger dan 14 jaar kunnen geen hoofdaanvrager zijn; een ouder vult de kaart dus in voor het gezin. Groepsregistraties voor meer dan 9 personen zijn alleen via een computer mogelijk.",
        },
        {
          p: "Volgens het officiële K-ETA-bericht kunnen reizigers die op grond van hun leeftijd zijn vrijgesteld toch een K-ETA aanvragen (en de vergoeding betalen) als zij gebruik willen maken van de voordelen ervan, zoals het niet hoeven indienen van de aankomstkaart.",
        },
        { source: { label: "Koreaans ministerie van Justitie — wie de e-Arrival card moet invullen", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Bij de grenscontrole" },
        {
          ul: [
            `Kinderen jonger dan ${F.biometricsMinAge} jaar geven bij inreis geen vingerafdrukken en geen gezichtsfoto af`,
            `De e-gates bij aankomst zijn voorbehouden aan bezoekers vanaf ${F.egateMinAge} jaar – gezinnen splitsen zich daarom vaak op: de volwassenen door de poort, de kinderen naar de bemande balie`,
          ],
        },
        { h2: "Op de terugvlucht" },
        {
          p: `Producten voor kinderen tot ${F.babyItemsMaxAge} jaar – melk, water, sap, babyvoeding, vochtige doekjes – mogen boven de limiet van ${LIQUID_ML} mee in de cabine, in de hoeveelheid die voor de vlucht nodig is.`,
        },
        {
          note: "Wij hebben geen officiële Koreaanse verplichting gevonden om een toestemmingsverklaring van de ouders te tonen wanneer een minderjarige alleen of met één ouder reist. Luchtvaartmaatschappijen of de autoriteiten van het land van vertrek kunnen dit wel vragen: informeer daarom bij hen.",
        },
      ],
      faq: [
        { q: "Heeft mijn kind een K-ETA nodig voor Korea?", a: `Nee, als het op de dag van inreis ${F.ketaChildMaxAge} jaar of jonger is. Wie op de dag van inreis 18 jaar of ouder is, heeft een eigen K-ETA nodig – tenzij de nationaliteit tijdelijk is vrijgesteld, zoals voor Nederlandse en Belgische paspoorten tot en met ${EXEMPT_UNTIL}.` },
        { q: "Heeft mijn kind een aankomstkaart nodig?", a: "Ja. Kinderen zonder K-ETA dienen een aankomstkaart in; een ouder kan deze voor hen invullen op de website van de e-Arrival card." },
      ],
    },
    {
      slug: "openbaar-vervoer-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Reizen in Korea: T-money, bussen zonder contant geld en de Climate Card van Seoel",
      description: "Eén vooruitbetaalde kaart werkt bijna overal. Veel bussen accepteren geen contant geld en sinds 1 oktober 2026 geldt de Climate Card van Seoel alleen binnen Seoel.",
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "geld-en-fooien", "telefoon-en-simkaart"],
      blocks: [
        {
          p: "Korea is een van de weinige landen waar u met één vooruitbetaalde kaart bijna overal met bus, metro en taxi kunt reizen. Voor bezoekers is het aanschaffen van zo'n kaart op de eerste dag het nuttigst.",
        },
        { h2: "T-money- en EZL-kaarten" },
        {
          ul: [
            "Volgens de Korea Tourism Organization werken T-money- en EZL-kaarten in vrijwel al het openbaar vervoer in Korea: metro, stadsbussen, snel- en streekbussen, taxi's en treinen",
            "U koopt ze in gemakswinkels in het hele land en bij de informatiebalies van de metro van Seoel (lijn 1–8); de kaart zelf kost 3.000–5.000 won",
            "U laadt ze op bij de automaten in de metro of in gemakswinkels",
            "Wie met de kaart betaalt, krijgt korting bij het overstappen tussen bus en metro; wie contant betaalt niet",
          ],
        },
        { source: { label: "Korea Tourism Organization — vervoerskaarten", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Veel bussen accepteren geen contant geld" },
        {
          p: "Koreaanse steden stappen over op bussen zonder contante betaling. Seoel noemt 183 lijnen zonder contant geld (januari 2026), terwijl andere bussen in Seoel nog wel contant geld aannemen. Volgens de Korea Tourism Organization rijden alle stadsbussen van Incheon, Daegu en Gwangju zonder contant geld. Ook de regels voor gratis overstappen verschillen per stad: Seoel staat tot vier gratis overstappen toe, Busan twee.",
        },
        { source: { label: "Stad Seoel — buslijnen zonder contant geld, januari 2026 (Koreaans)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — stadsbussen", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Kortlopende passen van de Climate Card van Seoel" },
        {
          ul: [
            "Passen voor onbeperkt reizen van 1, 2, 3, 5 of 7 dagen, voor 5.000 tot 20.000 won, op een fysieke kaart die 3.000 won kost",
            "De pas gaat in bij het opladen – u kunt hem niet vooraf laden voor een latere datum",
            "Sinds 1 oktober 2026 geldt hij voor de metro binnen Seoel, voor in Seoel ingeschreven stads- en wijkbussen (inclusief nacht- en ringbussen) en voor het uitstappen bij Terminal 1 en 2 van de luchthaven Incheon",
            "De voorheen inbegrepen gebieden buiten Seoel – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju en andere – vallen er niet meer onder",
            "Sinds 17 maart 2026 accepteren de nieuwe automaten van metrolijn 1–8 in Seoel buitenlandse Visa- en Mastercard-kaarten voor de aankoop en het opladen van de pas, met een gemiddelde toeslag van 3,7 %",
          ],
        },
        { source: { label: "Stad Seoel — geldigheid van Climate Card-passen vanaf 1 oktober 2026 (Koreaans)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Stad Seoel — buitenlandse kaarten bij de automaten vanaf 17 maart 2026 (Koreaans)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Sommige Engelstalige pagina's, ook officiële, beschrijven nog het oude geldigheidsgebied van de Climate Card en stellen dat buitenlandse kaarten niet kunnen worden gebruikt. Actueel zijn de hierboven genoemde berichten van de stad Seoel uit oktober 2026.",
        },
      ],
      faq: [
        { q: "Werkt T-money ook buiten Seoel?", a: "Ja. Volgens de Korea Tourism Organization werken T-money- en EZL-kaarten in vrijwel al het openbaar vervoer in het land, ook in taxi's en treinen." },
        { q: "Kunt u in Korea de bus contant betalen?", a: "Niet altijd. Veel stadsbussen accepteren geen contant geld – 183 lijnen in Seoel en, volgens de Korea Tourism Organization, alle stadsbussen in Incheon, Daegu en Gwangju. Schaf daarom eerst een vervoerskaart aan." },
      ],
    },
    {
      slug: "telefoon-en-simkaart",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Simkaart of eSIM in Korea: vergeet uw paspoort niet",
      description: "Koreaanse mobiele aanbieders moeten de identiteit controleren – bij bezoekers via het paspoort. Waar u prepaid simkaarten en eSIM's vindt en wat er in 2026 verandert.",
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "openbaar-vervoer-t-money", "noodnummers-korea"],
      blocks: [
        { h2: "Waar u een simkaart koopt" },
        {
          ul: [
            "De roamingcentra van de Koreaanse mobiele aanbieders op de belangrijkste internationale luchthavens – Incheon, Gimpo, Gimhae en Jeju – verkopen prepaid simkaarten (USIM) en geven online bestelde simkaarten af",
            "In Terminal 1 van Incheon hebben alle drie de aanbieders roamingcentra die 24 uur per dag open zijn op de aankomstverdieping",
            "Ook de grote ketens van gemakswinkels verkopen fysieke USIM's, maar het aanbod verschilt per vestiging",
            "ESIM's koopt u online en activeert u met een QR-code – controleer vooraf of uw telefoon eSIM ondersteunt",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektriciteit en communicatie", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — telecommunicatiediensten", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Identiteitscontrole is wettelijk verplicht" },
        {
          p: "De Koreaanse wet verplicht mobiele aanbieders de identiteit te controleren van iedereen die een abonnement afsluit – ook via wederverkopers en winkels – en staat hun toe het contract te weigeren als de klant dat niet toestaat. Voor buitenlanders is het paspoort een van de toegestane documenten. Neem het dus mee wanneer u een simkaart koopt.",
        },
        { source: { label: "Uitvoeringsbesluit bij de telecommunicatiewet, artikel 37-7 (Koreaans)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Wat er in 2026 is veranderd" },
        {
          ul: [
            "Korea maakt het activeren van mobiele aansluitingen strenger om fraude tegen te gaan. Sinds 6 juli 2026 wordt geleidelijk een gezichtscontrole ingevoerd bij activering met een Koreaanse identiteitskaart of Koreaans rijbewijs",
            "Volgens het ministerie van Wetenschap en ICT is het aantal aansluitingen dat een buitenlander met één paspoort kan activeren, verlaagd van twee naar één",
            "De fotocontrole wordt naar verwachting in de tweede helft van 2026 uitgebreid naar verblijfsdocumenten voor buitenlanders en in 2027 naar paspoorten",
          ],
        },
        { source: { label: "Koreaans ministerie van Wetenschap en ICT — maatregelen tegen misbruik van mobiele aansluitingen, 30 juni 2026 (Koreaans)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Wij noemen geen prijzen en bevelen geen aanbieders aan. Of een bepaalde eSIM met alleen data om een paspoort vraagt, hangt af van het product; de wettelijke identiteitscontrole geldt voor contracten met Koreaanse mobiele aanbieders.",
        },
      ],
      faq: [
        { q: "Hebt u een paspoort nodig om in Korea een simkaart te kopen?", a: "Ja. De Koreaanse wet verplicht mobiele aanbieders de identiteit van klanten te controleren, en voor buitenlanders is het paspoort een toegestaan document." },
        { q: "Kunt u op de luchthaven Incheon een simkaart kopen?", a: "Ja. De roamingcentra van de aanbieders in Incheon verkopen prepaid simkaarten; in Terminal 1 hebben alle drie de aanbieders centra die 24 uur per dag open zijn op de aankomstverdieping." },
      ],
    },
    {
      slug: "stopcontacten-en-spanning",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Stopcontacten en spanning in Korea: 220 V, 60 Hz, twee ronde pinnen",
      description: "De Koreaanse stopcontacten: twee ronde pinnen, 220 volt, 60 hertz. Stekkers uit Nederland en België passen doorgaans zonder adapter – wat u op de oplader controleert.",
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "telefoon-en-simkaart"],
      blocks: [
        {
          p: "De standaardspanning in Korea is 220 volt bij 60 hertz, en stopcontacten in woningen hebben twee ronde gaten. Een toeristische pagina van de stad Gangneung noemt deze stopcontacten type C en F – dezelfde als in een groot deel van continentaal Europa, bijvoorbeeld in Nederland, Duitsland, Frankrijk, Oostenrijk, Spanje en Griekenland.",
        },
        { h2: "Wat dit betekent voor uw apparaten" },
        {
          ul: [
            "Stekkers met twee ronde pinnen uit continentaal Europa, dus ook uit Nederland en België, passen doorgaans zonder adapter",
            "Stekkers met platte pinnen – zoals in het Verenigd Koninkrijk, de Verenigde Staten, het Chinese vasteland, Taiwan en veel andere landen – hebben een adapter nodig",
            "Controleer het etiket van de oplader: staat er INPUT 100–240V, dan werkt hij op 220 V. Staat er alleen 110 V of 120 V, dan is hij niet ontworpen voor de Koreaanse spanning",
            "Hotels lenen of verkopen soms adapters; ze zijn ook te koop op luchthavens, in grotere winkels en in gemakswinkels",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektriciteit en communicatie", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Uitvoeringsregeling bij de elektriciteitswet, bijlage 3 – standaardspanning en -frequentie (Koreaans, pdf)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Welke stopcontacten zijn er in Korea?", a: "Stopcontacten voor stekkers met twee ronde pinnen (type C en F) – zoals in de meeste landen van continentaal Europa, ook in Nederland. De spanning is 220 V bij 60 Hz." },
        { q: "Hebt u in Korea een adapter nodig voor Nederlandse of Belgische stekkers?", a: "Doorgaans niet – stekkers met twee ronde pinnen uit continentaal Europa passen meestal zonder adapter. Controleer wel de INPUT-vermelding op het etiket van de oplader: bij 100–240 V werkt hij op 220 V." },
      ],
    },
    {
      slug: "feestdagen-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Feestdagen in Korea: de rest van 2026 en het jaar 2027",
      description: "De officiële feestdagen van Korea voor eind 2026 en heel 2027, met Seollal, Chuseok en vervangende vrije dagen – en twee feestdagen die in 2026 zijn ingevoerd.",
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "openbaar-vervoer-t-money", "verblijfsduur-korea"],
      blocks: [
        {
          p: "De Koreaanse feestdagen zijn wettelijk vastgelegd, en die van de maankalender vallen elk jaar op een andere datum. De overheid publiceert de officiële kalender van elk jaar in de Staatscourant. Twee wijzigingen uit 2026 zijn van belang: de Dag van de Arbeid (1 mei) is een officiële feestdag geworden, net als alle nationale feestdagen – dus ook de Dag van de Grondwet (17 juli) is weer een vrije dag.",
        },
        { h2: "Rest van 2026" },
        { ul: ["Vrijdag 25 december — Kerstmis"] },
        { h2: "2027 (officiële kalender)" },
        {
          ul: [
            "1 januari (vr) — Nieuwjaarsdag",
            "6–8 februari (za–ma) — Seollal (Nieuwjaar volgens de maankalender), met vervangende vrije dag op 9 februari (di)",
            "1 maart (ma) — Dag van de Onafhankelijkheidsbeweging",
            "1 mei (za) — Dag van de Arbeid, vervangende vrije dag op 3 mei (ma)",
            "5 mei (wo) — Kinderdag",
            "13 mei (do) — Verjaardag van Boeddha",
            "6 juni (zo) — Herdenkingsdag voor de gevallenen (geen vervangende vrije dag)",
            "17 juli (za) — Dag van de Grondwet, vervangende vrije dag op 19 juli (ma)",
            "15 augustus (zo) — Bevrijdingsdag, vervangende vrije dag op 16 augustus (ma)",
            "14–16 september (di–do) — Chuseok",
            "3 oktober (zo) — Dag van de Nationale Stichting, vervangende vrije dag op 4 oktober (ma)",
            "9 oktober (za) — Hangeuldag, vervangende vrije dag op 11 oktober (ma)",
            "25 december (za) — Kerstmis, vervangende vrije dag op 27 december (ma)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — officiële kalender 2027, bekendmaking in de Staatscourant 2026-0078 (Koreaans)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Regeling betreffende de feestdagen van overheidsinstellingen (Koreaans)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Wat u rond Seollal en Chuseok kunt verwachten" },
        {
          p: "De twee grote feestdagen van de maankalender duren elk drie dagen, en veel mensen reizen dan naar hun geboorteplaats. Valt uw reis in die periode, boek dan vervoer en accommodatie ruim van tevoren. De wet regelt de feestdagen van overheidsinstellingen en laat de werkdagen van particuliere bedrijven over aan het arbeidsrecht: of een bepaalde winkel of een bepaald restaurant open is, hangt dus af van de zaak zelf. Informeer daarom vooraf.",
        },
        {
          note: "De overheid kan bij besluit van de ministerraad extra, uitzonderlijke feestdagen instellen, soms op korte termijn. Als er een voor 2027 wordt aangekondigd, werken wij deze pagina bij.",
        },
      ],
      faq: [
        { q: "Wanneer valt Chuseok in 2027?", a: "Van 14 tot en met 16 september 2027 (dinsdag tot en met donderdag), volgens de officiële kalender die in de Staatscourant is bekendgemaakt." },
        { q: "Wanneer valt Seollal (Nieuwjaar volgens de maankalender) in 2027?", a: "Van 6 tot en met 8 februari 2027, met een vervangende vrije dag op dinsdag 9 februari, omdat een van de dagen op een zondag valt." },
      ],
    },
    {
      slug: "autorijden-in-korea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Autorijden in Korea: met een internationaal rijbewijs, gedurende één jaar",
      description: `Alleen een nationaal rijbewijs volstaat niet: bezoekers rijden met een internationaal rijbewijs, gedurende één jaar na inreis. Rechts rijden, alcohollimiet ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "roken-vapen-alcohol", "noodnummers-korea"],
      blocks: [
        {
          p: "De regel die velen verrast: in Korea mag u niet rijden met alleen uw nationale rijbewijs. De Koreaanse verkeersveiligheidsinstantie (Road Traffic Authority) zegt dat uitdrukkelijk.",
        },
        { h2: "Wat u nodig hebt" },
        {
          ul: [
            "Een internationaal rijbewijs (IDP) afgegeven op grond van het Verdrag van Genève van 1949 of het Verdrag van Wenen van 1968 inzake het wegverkeer, of",
            "Een IDP of rijbewijs dat wordt erkend op grond van een bilateraal akkoord tussen Korea en het land van afgifte",
            "Het is één jaar geldig vanaf de datum van inreis in Korea en alleen voor de vermelde voertuigcategorieën",
            "U mag er een auto mee huren, maar geen bedrijfsvoertuig besturen, zoals een taxi of een gehuurde vrachtwagen",
          ],
        },
        {
          note: "Over de erkenning van uw eigen rijbewijs kunnen de autoriteiten van uw land specifiekere informatie geven: raadpleeg ook het reisadvies van uw eigen ministerie van Buitenlandse Zaken en vraag vóór vertrek bevestiging bij het verhuurbedrijf of de Road Traffic Authority.",
        },
        { source: { label: "Koreaanse verkeerswet, artikel 96 (Koreaans)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — buitenlandse rijbewijzen (Koreaans)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Een auto huren" },
        {
          p: "Volgens de Korea Tourism Organization vragen verhuurbedrijven een IDP, het paspoort en een creditcard op naam van de bestuurder, en moeten bestuurders ouder zijn dan 21 jaar. Sommige vragen ook het nationale rijbewijs te zien: neem het daarom mee. Dit zijn voorwaarden van de bedrijven, geen wettelijke verplichtingen; controleer ze bij het bedrijf waar u boekt.",
        },
        { source: { label: "Korea Tourism Organization — autorijden in Korea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Verkeersregels" },
        {
          ul: [
            "Er wordt rechts gereden",
            "Alle inzittenden moeten de veiligheidsgordel dragen, op alle zitplaatsen; jonge kinderen hebben een kinderzitje nodig",
            `De alcohollimiet is een bloedalcoholgehalte van ${BAC} en geldt ook voor de fiets. Op verzoek van de politie bent u verplicht een blaastest te ondergaan`,
            "Bestuurders en passagiers van motorfietsen moeten een helm dragen",
            "Afstanden zijn in kilometers, snelheden in km/u",
          ],
        },
      ],
      faq: [
        { q: "Mag u in Korea rijden met uw eigen nationale rijbewijs?", a: "Niet met alleen dat rijbewijs. Volgens de Road Traffic Authority volstaat een in het buitenland afgegeven rijbewijs op zichzelf niet. Bezoekers hebben een internationaal rijbewijs nodig volgens het Verdrag van Genève of Wenen, of een rijbewijs dat op grond van een bilateraal akkoord wordt erkend." },
        { q: "Hoe lang is een internationaal rijbewijs in Korea geldig?", a: "Eén jaar vanaf de datum van inreis in Korea (Koreaanse verkeerswet, artikel 96)." },
      ],
    },
    {
      slug: "zorg-in-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Zorg in Korea: u betaalt de behandeling zelf, dus een verzekering is nodig",
      description: "Toeristen vallen niet onder de Koreaanse nationale zorgverzekering. Ziekenhuizen met tolken, het juiste nummer om te bellen en waarom een reisverzekering belangrijk is.",
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "noodnummers-korea", "medicijnen-meenemen"],
      blocks: [
        { h2: "Geen publieke dekking voor toeristen" },
        {
          p: "De Koreaanse nationale zorgverzekering (National Health Insurance) dekt buitenlanders pas na inschrijving als ingezetene (vreemdelingenregistratie) en een bepaalde verblijfsduur in Korea, of als zij voor een Koreaanse werkgever werken. Wie zonder visum of met een K-ETA inreist, is niet verzekerd en betaalt de behandeling zelf.",
        },
        {
          p: "Wij hebben geen akkoord gevonden dat toeristen in Korea gratis of goedkopere zorg garandeert. Een reisverzekering voor medische kosten die ook repatriëring dekt, wordt daarom sterk aangeraden. Voor adviezen aan reizigers uit uw land raadpleegt u het reisadvies van uw eigen ministerie van Buitenlandse Zaken.",
        },
        { source: { label: "Wet op de nationale zorgverzekering, artikel 109 (Koreaans)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Ziekenhuizen met tolken" },
        {
          p: "Veel grote Koreaanse ziekenhuizen hebben een International Health Care Center met personeel dat Engels en andere talen spreekt en helpt bij afspraken en behandeling. De Korea Tourism Organization publiceert de lijst, waaronder Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital en Seoul St. Mary's. Zij zijn op werkdagen tijdens kantooruren geopend – 's nachts en in het weekend gaat u naar een spoedeisende hulp.",
        },
        { source: { label: "Korea Tourism Organization — noodgevallen en internationale klinieken", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Welk nummer u belt" },
        {
          ul: [
            "119 — ambulance (en brandweer)",
            "1339 — de 24-uurslijn van het Koreaanse agentschap voor ziektebestrijding en -preventie (KDCA) voor vragen over ziekten en bij vermoeden van een infectieziekte. Dit is geen ambulancenummer. Buitenlanders worden geholpen via een driegesprek met 1330 of 1345",
            "1330 — Korea Travel Helpline, voor tolken en toeristische informatie (+82-2-1330 vanuit het buitenland)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — callcenter 1339 (Koreaans)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Meegebrachte medicijnen zijn een aparte kwestie: voor sommige gangbare receptgeneesmiddelen is vóór de reis toestemming nodig. Zie de pagina over het meenemen van medicijnen.",
        },
      ],
      faq: [
        { q: "Is medische zorg in Korea gratis voor toeristen?", a: "Nee. Kortverblijvende bezoekers vallen niet onder de Koreaanse nationale zorgverzekering en betalen de behandeling zelf; een reisverzekering voor medische kosten wordt daarom sterk aangeraden." },
        { q: "Is 1339 een alarmnummer?", a: "Niet voor de ambulance. 1339 is de lijn van het agentschap voor ziektebestrijding voor vragen over ziekten en bij vermoeden van een infectie. Voor een ambulance belt u 119." },
      ],
    },
    {
      slug: "noodnummers-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Noodnummers in Korea: 112, 119 en hulp in het Engels",
      description: "112 voor de politie, 119 voor brandweer en ambulance. Welke lijnen tolken aanbieden (Nederlands hoort er niet bij), de app Emergency Ready en waarschuwingen op de telefoon.",
      checked: CHECKED,
      practical: true,
      related: ["aankomst-in-korea", "zorg-in-korea", "telefoon-en-simkaart"],
      blocks: [
        { h2: "De nummers" },
        {
          ul: [
            "112 — politie",
            "119 — brandweer en ambulance",
            "1339 — vragen over infectieziekten (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: toeristische informatie, tolken en klachten, per telefoon of chat (+82-2-1330 vanuit het buitenland)",
            "1345 — Immigration Contact Center van het Koreaanse ministerie van Justitie (+82-2-1345 vanuit het buitenland)",
          ],
        },
        { source: { label: "Korea Tourism Organization — noodgevallen", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Hulp in uw eigen taal" },
        {
          ul: [
            "1345: Koreaans, Chinees en Engels van 9 tot 22 uur; Vietnamees, Thai, Japans, Mongools, Indonesisch/Maleis, Frans, Bengaals, Urdu, Russisch, Nepalees, Khmer, Birmaans, Duits, Spaans, Filipijns, Arabisch en Singalees van 9 tot 18 uur. Nederlands is geen van de beschikbare talen: wij raden aan Engels te gebruiken. De gesprekken zijn niet gratis",
            "112: sinds maart 2024 biedt de politielijn 24 uur per dag tolken in het Engels en Chinees via een driegesprek",
            "1330: de Korea Tourism Organization noemt Engels, Japans, Chinees, Russisch, Vietnamees, Thai, Maleis en Indonesisch – geen Nederlands",
            "119 neemt meldingen ook per sms aan, met foto of video: handig als spreken moeilijk is",
          ],
        },
        { source: { label: "Korean Culture and Information Service — 24-uurs tolkendienst voor 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (Koreaans)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "App Emergency Ready en waarschuwingen op de telefoon" },
        {
          p: "De app Emergency Ready van de Koreaanse overheid toont rampenwaarschuwingen, schuilplaatsen, de dichtstbijzijnde spoedeisende hulp en politieposten, en daarnaast EHBO-instructies. De Korea Tourism Organization vermeldt dat de app beschikbaar is in 22 talen, waaronder Engels, Chinees, Duits en Frans. Los daarvan vermelden de meest urgente nood-sms'en, die naar alle telefoons in een gebied worden gestuurd, sinds februari 2024 het type ramp en de kracht van een aardbeving ook in het Engels, niet alleen in het Koreaans.",
        },
        { source: { label: "Korea Tourism Organization — nuttige apps en diensten", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Koreaans ministerie van Binnenlandse Zaken en Veiligheid — Engels in noodwaarschuwingen, 28 februari 2024 (Koreaans)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Oefeningen van de civiele bescherming" },
        {
          p: "In Korea worden regelmatig oefeningen van de civiele bescherming gehouden: sirenes gaan af, het verkeer staat stil en mensen worden naar schuilplaatsen geleid, vaak in metrostations of ondergrondse parkeergarages. Voor adviezen aan reizigers raadpleegt u het reisadvies van uw eigen ministerie van Buitenlandse Zaken.",
        },
        {
          note: "Iets verloren? De politie beheert een portaal voor gevonden voorwerpen, lost112.go.kr, in het Koreaans, Engels, Japans en Chinees.",
        },
      ],
      faq: [
        { q: "Wat is het alarmnummer in Korea?", a: "112 voor de politie, 119 voor brandweer en ambulance." },
        { q: "Is er in Korea een hulplijn in het Nederlands?", a: "Nee. Noch het Immigration Contact Center 1345, noch de Korea Travel Helpline 1330 biedt Nederlands aan; wij raden aan Engels te gebruiken. De politielijn 112 biedt 24 uur per dag tolken in het Engels en Chinees." },
      ],
    },
  ],
};
