import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Magyar – gyakorlati oldalak az érkezés utánra (a data/pages-practical.ts fordítása a de-practical.ts / cs-practical.ts / pt-practical.ts mintájára, 2026-12-19).
 * Olvasók: magyar útlevéllel utazók. Hangnem: udvarias, személytelen / „Ön”-forma, a Konzuli Szolgálat utazási oldalaihoz hasonlóan.
 * ⚠️ Magyarország NINCS rajta az ideiglenes mentesség listáján (22 ország/régió, EXEMPT_UNTIL-ig) → K-ETA kötelező
 *    (kivéve az életkor szerinti mentességet vagy a vízummal történő beutazást). Érvényes K-ETA birtokában nem kell érkezési kártya.
 *    Magyarország rajta van az e-kapus 42 ország listáján.
 * ⚠️ Számadatok csak F-en keresztül. A tényeket nem szabad módosítani – csak a nyelvet.
 * ⚠️ Semmilyen állítás a magyar jogosítvány elismeréséről, magyar–koreai egészségbiztosítási megállapodásról vagy a magyar külügyminisztérium tanácsairól.
 * ⚠️ 1345 és 1330: a magyar nyelv nem szerepel → angol nyelv ajánlott.
 * Tények és források: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Honosított alakok. ⚠️ Az értékek a FACTS-nak felelnek meg (más adatot ne írjunk be). */
const EXEMPT_UNTIL = "2027. december 31."; // = F.exemptionUntilExtended
const EXEMPT_UNTIL_IG = "2027. december 31-ig"; // = F.exemptionUntilExtended
const EGATE_SINCE = "2026. március 16-tól"; // = F.egateSince
const POWERBANK_SINCE = "2026. április 20-tól"; // = F.powerBankSince
const LIQUID_BAG = "1 literes"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03%"; // = F.bacLimit

const CHECKED = "2026. október 12.";
/** 2026-11-15-én hozzáadott oldal (repuloterek-korea), a hivatalos forrásokban ezen a napon ellenőrizve */
const CHECKED_NEW = "2026. november 15.";
/** A mentesség végét említő oldal, 2026-12-19-én ellenőrizve */
const CHECKED_EXEMPT = "2026. december 19.";
const ADDED = "2026-12-19";

export const huPractical: PracticalPack = {
  ui: { faq: "Gyakori kérdések", source: "Forrás", related: "További témák" },
  articles: [
    {
      slug: "erkezes-koreaba",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Érkezés Koreába: gyakorlati útmutató K-ETA-val rendelkezőknek és mentességet élvező utazóknak",
      description:
        "A K-ETA a beszálláshoz kell. Ami utána jön – érkezési kártya, e-kapu, pénz, adó-visszatérítés, közlekedés, egészség, vészhelyzet –, hivatalos forrásokban ellenőrizve.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["erkezesi-kartya-es-e-kapuk", "keta-mentesseg-2027", "tartozkodas-hossza-korea"],
      blocks: [
        {
          p: `A K-ETA – vagy az ideiglenes mentesség, amely ${EXEMPT_UNTIL_IG} számos állampolgárságra érvényes, a magyarra azonban nem – egyetlen kérdésre ad választ: beszállhat-e Ön vízum nélkül a Koreába tartó repülőgépre. Magyar útlevéllel a beszállás előtt K-ETA szükséges, kivéve azokat, akik a beutazás napján legfeljebb 17 vagy legalább 65 évesek, illetve akik vízummal utaznak. Sem a K-ETA, sem a mentesség nem mondja meg azonban, mi történik a repülőtéren, mit lehet magával vinni, hogyan lehet fizetni, hogyan lehet közlekedni az országban, és mi a teendő, ha valami nem a terv szerint alakul. Ezekkel a kérdésekkel foglalkoznak az alábbi oldalak. Mindegyiket az illetékes koreai hatóságnál ellenőriztük, és mindegyik hivatkozik is rá.`,
        },
        { h2: "A határon" },
        { links: ["erkezesi-kartya-es-e-kapuk", "hatarellenorzes-erkezeskor", "karanten-elelmiszer", "vamkedvezmenyek-korea", "keta-mentesseg-2027", "gyogyszerek-utazaskor", "utazas-gyerekekkel", "utlevel-es-adatok"] },
        { h2: "Pénz" },
        { links: ["penz-es-borravalo", "adovisszaterites-korea"] },
        { h2: "Közlekedés és kommunikáció" },
        { links: ["repuloterek-korea", "kozlekedes-t-money", "autovezetes-koreaban", "telefon-es-sim-kartya", "konnektorok-es-feszultseg", "unnepnapok-korea"] },
        { h2: "Egészség és biztonság" },
        { links: ["egeszsegugyi-ellatas-korea", "segelyhivo-szamok-korea", "dohanyzas-e-cigaretta-alkohol"] },
        { h2: "Hazautazás" },
        { links: ["folyadekok-es-powerbankok", "kiutazas-es-visszateres", "tartozkodas-hossza-korea"] },
        {
          note: "Egy téma, amelynek nem szentelünk külön oldalt: az útlevél érvényessége. A koreai jog érvényes útlevelet ír elő; a vízummentes beutazáshoz szükséges hivatalos minimális hátralévő érvényességi időt nem találtunk. A légitársaságok és a tranzitországok saját szabályokat alkalmazhatnak, ezért javasoljuk, hogy ezt náluk ellenőrizze.",
        },
      ],
    },
    {
      slug: "repuloterek-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Korea fő nemzetközi repülőterei: Incheon, Gimpo, Gimhae és Jeju",
      description:
        "Az incheoni terminált az e-jegyen ellenőrizze, a beléptetési formalitásokra számoljon 1–2 órával, mielőtt csatlakozást foglal, és csak a hivatalos taxiállomásokat vegye igénybe.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["erkezes-koreaba", "erkezesi-kartya-es-e-kapuk", "atszallas-koreaban", "kozlekedes-t-money"],
      blocks: [
        {
          p: "A nemzetközi látogatók többsége az Incheon International Airportra érkezik, amelyet az Incheon International Airport Corporation üzemeltet. A Gimpo, a Gimhae (Puszan) és a Jeju repülőteret a Korea Airports Corporation üzemelteti.",
        },
        { h2: "Incheon: két terminál" },
        {
          ul: [
            "1-es terminál: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "2-es terminál: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "A 2-es terminálhoz többek között a Korean Air, az Asiana Airlines, a Jin Air, az Air Seoul, az Air Busan és a Delta Air Lines van besorolva",
            "Az 1-es terminálhoz többek között a Jeju Air, a Trinity Airways, az Eastar Jet, az Air Premia, a PARATA AIR, az Aero K Airlines és más külföldi légitársaságok vannak besorolva",
            "Információ: 1577-2600 (7:00–22:00, egész évben)",
          ],
        },
        {
          note: "Az incheoni repülőtér tájékoztatása szerint a tényleges terminál a közös üzemeltetésű (code-share) járatok és a légitársaságok közötti egyéb megállapodások miatt eltérhet. A terminált az e-jegyen kell ellenőrizni.",
        },
        { h2: "Érkezés Incheonba" },
        {
          ul: [
            "A Concourse-ra (szatellit épületre) érkező utasok a 0–24 órában közlekedő transzfervonattal jutnak át a terminálba",
            "Ezután következik a határellenőrzés. Az incheoni repülőtér útmutatója szerint érkezési kártyát csak a nem regisztrált külföldiek töltenek ki; a K-ETA-útmutató pontosítja, hogy a K-ETA-val rendelkezőknek nem kell bemutatniuk. Magyar útlevéllel és érvényes K-ETA-val tehát nincs szükség érkezési kártyára; aki életkora miatt mentes a K-ETA alól, vagy vízummal utazik be, annak ki kell töltenie a kártyát",
            "A határellenőrzés után mozgólépcsőn kell lemenni a földszintre a poggyászkiadáshoz",
          ],
        },
        { h2: "Incheonból a városba" },
        {
          ul: [
            "Az incheoni repülőtér azt javasolja, hogy a tömegközlekedés foglalásakor a leszállás után 1–2 órát számoljon a beléptetési formalitásokra",
            "Az Airport Railroad (AREX) állomásai mindkét terminál Transportation Centerében, a -1. szinten találhatók. A vonaltérkép szerint az út az 1-es terminálról a Gimpo repülőtérre körülbelül 44 perc; Gimpóban az 5-ös és 9-es metróvonalra, a Gimpo Goldline-ra és a Seohae Line-ra lehet átszállni",
            "Az AREX a két terminált is összeköti: körülbelül 6 perc, 1050 won – az utazás díjköteles",
            "Buszjegyet az 1-es terminálon belül a 4-es és 9-es kijáratnál, kívül a 4-es, 6-os, 7-es, 8-as, 11-es és 13-as kijáratnál lehet vásárolni",
            "Taxi: az incheoni repülőtér figyelmeztet a taxinak álcázott kisbuszok (call-van) illegális utasszerzésére és túlzott viteldíjaira, és a hivatalos taxiállomások használatát javasolja",
            "Poggyászfeladás (T-Luggage): az 1-es terminál 3. szintjén a B jelű check-in pultokkal szemben, a 2-es terminál 3. szintjén a H jelű check-in pultokkal szemben",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Szöul)" },
        {
          p: "A Gimpo International Airport címe 112 Haneul-gil, Gangseo-gu, Szöul; a belföldi és a nemzetközi járatok külön terminálon közlekednek. A Gimpo Airport állomáson az Airport Railroad az 5-ös és 9-es metróvonalhoz, a Gimpo Goldline-hoz és a Seohae Line-hoz csatlakozik.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Puszan)" },
        {
          p: "A Gimhae International Airport Puszan Gangseo-gu kerületében található. Az új nemzetközi terminált 2007 októberében adták át, és 2017 júliusában bővítették. A Seomyeonba és Bujeonba tartó limuzinbusz mindkét terminál, a nemzetközi és a belföldi földszintjén lévő 3-as megállóból indul.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "A Jeju International Airport címe 2 Gonghang-ro, Jeju-si, Jeju-do. A 600-as limuzinbusz az 5-ös kapu előtt áll meg",
            `2022. szeptember 1-jétől a K-ETA hatálya alá tartozó országok utasainak a külföldről Jejura tartó repülőgépre vagy hajóra való beszállás előtt K-ETA-t kell szerezniük, ha nem vonatkozik rájuk mentesség – ugyanúgy, mint Korea többi részén. Magyar útlevéllel K-ETA szükséges: Magyarország nem szerepel az ideiglenes mentesség listáján (amely ${EXEMPT_UNTIL_IG} más állampolgárságokra érvényes)`,
            "Jejura emellett külön vízummentességi szabály vonatkozik a közvetlen nemzetközi repülő- vagy hajójárattal érkező turistákra és tranzitutasokra, 30 napos, a szigetre korlátozott tartózkodással. Egyes állampolgárságok ki vannak zárva; a listát a Korea Visa Portal teszi közzé",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Az érkezés napján elvégezhető e-kapus regisztrációt – amely magyar útlevéllel utazók számára is elérhető – az érkezési kártyáról és az e-kapukról szóló oldal ismerteti.",
        },
      ],
      faq: [
        { q: "Melyik incheoni terminálra érkezem?", a: "Ez a légitársaságtól függ, és közös üzemeltetésű járatoknál eltérhet. Az incheoni repülőtér tájékoztatása szerint a terminált az e-jegyen kell ellenőrizni." },
        { q: "Hogyan lehet eljutni az incheoni 1-es és 2-es terminál között?", a: "Az Airport Railroad vonatával. Az incheoni repülőtér körülbelül 6 perces menetidőt és 1050 won viteldíjat ad meg; az utazás díjköteles." },
      ],
    },
    {
      slug: "erkezesi-kartya-es-e-kapuk",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Érkezési kártya és e-kapuk Koreában: ki mit tölt ki, és ki jut át gyorsabban",
      description: `K-ETA nélkül érkezési kártyát kell kitölteni (online már ${F.earrivalDaysBefore} nappal korábban). ${EGATE_SINCE} ${F.egateCountries} ország legalább ${F.egateMinAge} éves utazói – köztük a magyarok – használhatják az e-kapukat.`,
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "utazas-gyerekekkel", "keta-mentesseg-2027"],
      blocks: [
        {
          p: "A koreai érkezés menetét két dolog határozza meg, és egyik sem maga a K-ETA: be kell-e mutatni érkezési kártyát, és lehet-e a hivatalnokkal működő pultok helyett automatikus kapukat használni.",
        },
        { h2: "Kinek kell érkezési kártyát bemutatnia" },
        {
          p: "Elvben minden külföldi bemutat érkezési kártyát a Koreába való belépéskor. A látogatók számára a fő kivétel az érvényes K-ETA: aki rendelkezik vele és vízum nélkül lép be, annak nem kell kitöltenie a kártyát. Mindenki másnak igen – azoknak is, akiknek nincs szükségük K-ETA-ra. A magyar útlevéllel utazók számára ez jelenleg azt jelenti: érvényes K-ETA-val nem kell érkezési kártyát kitölteni; K-ETA nélkül (például életkor szerinti mentesség esetén) vagy vízummal a kártya kötelező.",
        },
        {
          ul: [
            `Az ideiglenes K-ETA-mentességet élvező országok állampolgárai (${EXEMPT_UNTIL_IG}; Magyarország nincs köztük) – kártya szükséges`,
            `Az életkoruk miatt K-ETA-mentes, legfeljebb ${F.ketaChildMaxAge} éves kiskorúak és legalább ${F.ketaSeniorMinAge} éves felnőttek – kártya szükséges`,
            "Vízummal rendelkezők – kártya szükséges (akkor is, ha K-ETA-juk is van, de vízummal lépnek be)",
            "Érvényes K-ETA-val, vízum nélkül belépők, például a K-ETA-t megszerző magyar útlevéllel utazók – kártya nélkül",
          ],
        },
        {
          note: "A koreai hatóságok szerint a K-ETA alól – állampolgárságuk vagy életkoruk miatt – mentes utazók ennek ellenére igényelhetik azt, megfizethetik a díjat, és így mentesülhetnek az érkezési kártya alól. Hogy ez megéri-e, egyéni döntés: maga a kártya ingyenes, és néhány perc alatt kitölthető.",
        },
        { h2: "e-Arrival card (elektronikus érkezési kártya)" },
        {
          ul: [
            `Az e-arrivalcard.go.kr oldalon tölthető ki, az érkezés előtt ${F.earrivalDaysBefore} nappal kezdődően, koreai idő szerint számítva, az érkezés napját is beleértve (31-i érkezés: beküldés 29-én, 30-án vagy 31-én)`,
            "Ingyenes. A hivatalos oldal számítógépen és okostelefonon is böngészőből működik; alkalmazás nincs",
            "Ugyanolyan érvényes, mint a papíralapú kártya, amely továbbra is elérhető annak, aki azt választja",
            `A beküldés után ${F.earrivalValidHours} órával, illetve a határellenőrzéssel érvényét veszti: minden beutazáshoz újat kell kitölteni`,
            "A leszállás után is kitölthető, amíg nem ért a határellenőrzési pulthoz",
            "Ez a K-ETA-tól különálló rendszer. Azok az oldalak, amelyek díj ellenében mindkettőt kínálják, nem hivatalosak",
          ],
        },
        { source: { label: "Koreai Igazságügyi Minisztérium — e-Arrival card útmutató", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Koreai Igazságügyi Minisztérium — kinek kell kitöltenie az e-Arrival cardot", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Ujjlenyomat és fénykép" },
        {
          p: `A legalább ${F.biometricsMinAge} éves külföldiektől belépéskor mindkét mutatóujjuk ujjlenyomatát és arcképet rögzítenek. A ${F.biometricsMinAge} évesnél fiatalabbak mentesek ez alól.`,
        },
        { source: { label: "Korea Immigration Service — külföldiek ujjlenyomat-ellenőrzése", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "E-kapuk a látogatóknak érkezéskor" },
        {
          p: `${EGATE_SINCE} ${F.egateCountries} ország és régió legalább ${F.egateMinAge} éves, vízum nélkül belépő látogatói az érkezéskor regisztrálhatnak, majd ezt követően használhatják az automatikus beléptető kapukat. Magyarország is köztük van: a lista az EU és a schengeni térség államait, továbbá többek között az Egyesült Királyságot, Kanadát, Japánt, Tajvant, Hongkongot, Makaót, Szingapúrt, az Egyesült Arab Emírségeket, Mexikót, Ausztráliát és Új-Zélandot tartalmazza. Az Egyesült Államok nem szerepel a listán.`,
        },
        {
          ul: [
            "A regisztrációs pultok az incheoni (1-es és 2-es terminál) és a jejui repülőtér érkezési területén találhatók",
            "A folyamat: az útlevél beolvasása, az ujjlenyomat regisztrálása, az arc regisztrálása – majd áthaladás a kapun",
            "A regisztráció után a kapuk a későbbi utazások során is használhatók, más repülőtereken is",
          ],
        },
        { h2: "E-kapuk induláskor" },
        {
          p: `Induláskor egyszerűbb a helyzet: a legalább ${F.egateMinAge} éves rövid távú látogatók előzetes regisztráció nélkül használhatják az indulási e-kapukat.`,
        },
        { source: { label: `A koreai Igazságügyi Minisztérium sajtóközleménye, 2026. március 16. — érkezési e-kapuk ${F.egateCountries} ország számára (koreai nyelven, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Az e-kapu használata nem változtat a tartózkodás időtartamán. A megengedett tartózkodási időt továbbra is az Ön országára vonatkozó vízummentességi szabály határozza meg, és a kapukhoz nem a K-ETA ad hozzáférést.",
        },
      ],
      faq: [
        {
          q: "Szükségem van érkezési kártyára magyar útlevéllel és K-ETA-val?",
          a: "Nem. Az érvényes K-ETA-val, vízum nélkül belépők nem töltenek ki érkezési kártyát. Azoknak van rá szükségük, akiknek nincs K-ETA-juk – az ideiglenes mentességet élvező országok állampolgárainak, az életkoruk miatt mentes kiskorúaknak és időseknek –, valamint a vízummal rendelkezőknek, online (e-Arrival card) vagy papíron.",
        },
        {
          q: "Használhatják a magyar állampolgárok az e-kapukat Koreába érkezéskor?",
          a: `Igen. Magyarország azon ${F.egateCountries} ország és régió egyike, amelyek legalább ${F.egateMinAge} éves, vízum nélkül belépő állampolgárai ${EGATE_SINCE} az Incheonba vagy Jejura érkezéskor regisztrálhatnak, majd használhatják a kapukat. Az Egyesült Államok nem szerepel a listán.`,
        },
        {
          q: "Az e-Arrival card ugyanaz, mint a K-ETA?",
          a: `Nem. Az e-Arrival card egyetlen beutazásra érvényes, ingyenes belépési nyilatkozat; a K-ETA díjköteles utazási engedély, amely legfeljebb ${F.validYears} évig érvényes. A hivatalos oldal ezt kifejezetten rögzíti.`,
        },
      ],
    },
    {
      slug: "folyadekok-es-powerbankok",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Hazautazás Koreából: a ${LIQUID_ML}-es szabály és legfeljebb ${F.powerBankMax} powerbank`,
      description: `Kézipoggyász: folyadékok legfeljebb ${LIQUID_ML}-es tartályokban, egy ${LIQUID_BAG} tasakban. ${POWERBANK_SINCE} személyenként legfeljebb ${F.powerBankMax} powerbank, a fedélzeten töltés nélkül.`,
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "adovisszaterites-korea", "gyogyszerek-utazaskor"],
      blocks: [
        {
          p: "A koreai repülőtereken a biztonsági ellenőrzésnél a folyadékokra az ismert nemzetközi szabályok vonatkoznak. 2026 újdonsága a powerbankokat érinti: Korea most az egyik legszigorúbb szabályt alkalmazza, amelyet nemzetközi szabványként is elfogadtak.",
        },
        { h2: "Folyadékok a kézipoggyászban (nemzetközi járatok)" },
        {
          ul: [
            `Minden tartály legfeljebb ${LIQUID_ML} lehet – a tartály térfogata számít, nem a benne maradt mennyiség`,
            `Minden tartály egy átlátszó, visszazárható, legfeljebb ${LIQUID_BAG} műanyag tasakban, személyenként egy`,
            "Ide tartoznak a folyékony vagy gélszerű élelmiszerek is – a gochujang és a kimcsi is",
            "A koreai belföldi járatokon a folyadékokra vonatkozó korlátozás nem érvényes",
          ],
        },
        { h2: "Kivételek" },
        {
          ul: [
            `Csecsemőknek és ${F.babyItemsMaxAge} év alatti gyermekeknek szánt cikkek – tej, víz, gyümölcslé, bébiétel, nedves törlőkendő – a repüléshez szükséges mennyiségben`,
            `${LIQUID_ML}-nél nagyobb kiszerelésű folyékony gyógyszerek (például inzulin) koreai vagy angol nyelvű orvosi igazolással vagy recepttel, a fedélzeten szükséges mennyiségben; a többit a feladott poggyászba kell tenni`,
            "Vámmentes üzletben vásárolt folyadékok tetszőleges mennyiségben, de csak a vámmentes üzlet lezárt tasakjában, amelyet a célállomásra tartó járatra való beszállásig nem szabad kinyitni",
          ],
        },
        {
          note: "Más repülőtéren történő átszállásnál az ottani szabályok érvényesek, és a folyadékokat ott elvehetik, még ha Incheonban át is engedték őket. Mielőtt csatlakozó járatra vámmentesen vásárol, javasoljuk, hogy tájékozódjon a légitársaságnál.",
        },
        { source: { label: "Incheon International Airport — tiltott és korlátozott tárgyak (koreai nyelven)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — gyakori kérdések a korlátozott tárgyakról (koreai nyelven)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Powerbankok ${POWERBANK_SINCE}` },
        {
          ul: [
            `Személyenként legfeljebb ${F.powerBankMax} powerbank, egyenként legfeljebb ${F.powerBankWh}`,
            "A 100 és 160 Wh közötti powerbankokhoz a légitársaság engedélye szükséges; 160 Wh felett nem engedélyezettek",
            "Csak a kézipoggyászban – a feladott poggyászban a powerbank nem megengedett",
            "A fedélzeten a powerbankot nem szabad tölteni, és nem szabad vele telefont vagy más eszközt tölteni",
          ],
        },
        {
          p: "Korea a szabályt az Air Busan egyik repülőgépének fedélzetén 2025 januárjában keletkezett powerbank-tűz után vezette be. A Nemzetközi Polgári Repülési Szervezet (ICAO) 2026. március 27-én beépítette a veszélyes árukra vonatkozó szabványaiba. Egyes országok már szigorúbb szabályokat alkalmaznak, ezért javasoljuk, hogy a hazaútra vonatkozó korlátokat is ellenőrizze a légitársaságnál.",
        },
        { source: { label: "Koreai Föld-, Infrastruktúra- és Közlekedésügyi Minisztérium — powerbank-szabályok, 2026. április 8. (koreai nyelven)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Időnként olvasni lehet, hogy a koreai repülőterek az új szkennereknek köszönhetően enyhítették a folyadékkorlátozást. Ennek megerősítését sem a közlekedési minisztérium, sem az incheoni repülőtér oldalán nem találtuk: ott továbbra is a ${LIQUID_ML}-es szabály szerepel, és javasoljuk, hogy ehhez tartsa magát.`,
        },
      ],
      faq: [
        {
          q: "Vihetek kimcsit a kézipoggyászban?",
          a: `Csak legfeljebb ${LIQUID_ML}-es tartályokban, egy ${LIQUID_BAG} tasakban – az incheoni repülőtér folyékony élelmiszernek tekinti. A nagyobb mennyiség a feladott poggyászba kerül.`,
        },
        {
          q: "Hány powerbankot lehet vinni egy Koreából induló járatra?",
          a: `${POWERBANK_SINCE}: személyenként legfeljebb ${F.powerBankMax} darabot, egyenként legfeljebb ${F.powerBankWh} kapacitással, csak a kézipoggyászban, és a repülés alatt nem szabad tölteni vagy használni őket.`,
        },
      ],
    },
    {
      slug: "penz-es-borravalo",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Pénz Koreában: won, bankkártyák, borravaló és ${F.cashDeclareOver} feletti készpénz`,
      description: `A kártyát szinte mindenhol elfogadják, a piacokon gyakran készpénzzel fizetnek, borravalót nem adnak. A ${F.cashDeclareOver} feletti készpénzt és csekkeket belépéskor be kell jelenteni.`,
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "adovisszaterites-korea", "kozlekedes-t-money"],
      blocks: [
        { p: "Korea pénzneme a won (KRW, ₩). Forgalomban vannak 1000, 5000, 10 000 és 50 000 wonos bankjegyek, valamint 10, 50, 100 és 500 wonos érmék." },
        { h2: "Kártyák és készpénz" },
        {
          ul: [
            "A Korea Tourism Organization szerint a Visa, a Mastercard, az American Express, a JCB és a UnionPay kártyát a legtöbb üzletben, szállodában és áruházban elfogadják",
            "A hagyományos piacokon és az utcai árusoknál gyakran csak készpénzt fogadnak el, ezért érdemes készpénzt is magánál tartani",
            "A feltölthető, előre fizetett közlekedési kártyák, például a T-money, a kártya logójával jelölt elfogadóhelyeken fizetőeszközként is használhatók",
            "Pénzt bankban vagy engedélyezett pénzváltónál lehet váltani; a bankok általában hétköznap 9:00 és 16:00 között tartanak nyitva",
          ],
        },
        { source: { label: "Korea Tourism Organization — pénznem és pénzváltás", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Borravaló" },
        {
          p: "A Korea Tourism Organization egyértelmű: Koreában a borravaló nem szükséges és nem is várják el. Az étteremben a víz és a köretek utántöltése ingyenes.",
        },
        { source: { label: "Korea Tourism Organization — koreai konyha", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `${F.cashDeclareOver} feletti összeg magánál` },
        {
          p: `Ha a magánál tartott külföldi valuta, won-bankjegyek és csekkek – a wonban kiállított banki csekkeket is beleértve – együttes értéke meghaladja a ${F.cashDeclareOver} összeget, azt belépéskor kötelező bejelenteni a vámhatóságnak. A vámnyilatkozatban a 3. pontot kell megjelölni és az összeget feltüntetni; a vámhatóság a bejelentésről igazolást állít ki. Az igazolás a beléptetési terület elhagyása után már nem állítható ki, ezért a bejelentést érkezéskor kell megtenni.`,
        },
        {
          ul: [
            "Ez bejelentési kötelezettség, nem felső határ – több is behozható, ha az összeget bejelentik",
            `A bejelentés elmulasztása legfeljebb ${F.cashAdminFineMax} összegű közigazgatási bírsággal járhat`,
            `Ha a be nem jelentett összeg meghaladja a ${F.cashCriminalOver} összeget, az bűncselekménynek minősül (legfeljebb egy év szabadságvesztés vagy pénzbüntetés)`,
            "Távozáskor a látogatók új nyilatkozat nélkül legfeljebb a belépéskor bejelentett összeget vihetik ki",
          ],
        },
        { source: { label: "Korea Customs Service — külföldi valuta bejelentése", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Devizaügyletekről szóló törvény (Foreign Exchange Transactions Act) (koreai nyelven)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Adnak borravalót a koreai éttermekben?", a: "Nem. A Korea Tourism Organization szerint Koreában a borravaló nem szükséges és nem is várják el." },
        {
          q: "Mennyi készpénzt lehet bevinni Koreába?",
          a: `Felső határ nincs. Ha azonban a külföldi valuta, a won-bankjegyek és a csekkek együttes értéke meghaladja a ${F.cashDeclareOver} összeget, belépéskor be kell jelenteni a vámhatóságnak.`,
        },
      ],
    },
    {
      slug: "adovisszaterites-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Adó-visszatérítés Koreában: ${F.taxRefundMin} összegtől – akár közvetlenül az üzletben`,
      description: `A látogatók vásárlásonként ${F.taxRefundMin} összegtől igényelhetik az áfa visszatérítését. Közvetlenül az üzletben: vásárlásonként ${F.immediateRefundPerPurchase} alatt, utazásonként összesen ${F.immediateRefundTotal} összegig.`,
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "penz-es-borravalo", "folyadekok-es-powerbankok"],
      blocks: [
        {
          p: "Koreában az árak tartalmazzák az áfát. A külföldi látogatók a hazavitt áruk után visszaigényelhetik, ha részt vevő tax free üzletben vásárolnak, és az áru az előírt határidőn belül elhagyja Koreát.",
        },
        { h2: "Ki jogosult" },
        {
          ul: [
            "Koreában lakóhellyel nem rendelkező személyek – a Korea Tourism Organization meghatározása szerint a Koreában hat hónapnál rövidebb ideig tartózkodó külföldiek",
            "Nem jogosultak a Koreában lakóhellyel rendelkezők, a cégek, valamint a Koreába kiküldött diplomáciai és katonai személyzet",
          ],
        },
        { h2: "Szabályok" },
        {
          ul: [
            `Vásárlásonként legalább ${F.taxRefundMin} (adóval együtt) olyan üzletben, amely tax free vásárlást kínál`,
            `Az árunak a vásárlástól számított ${F.taxRefundExportMonths} hónapon belül el kell hagynia Koreát`,
            "Kizártak a dohánytermékek, a függőséget okozó gyógyszerek, valamint a behozatali vagy kiviteli tilalom alá eső áruk",
          ],
        },
        { h2: "Azonnali visszatérítés az üzletben" },
        {
          p: `Sok üzlet közvetlenül a pénztárnál levonja az adót. Ez csak akkor lehetséges, ha minden egyes vásárlás ${F.immediateRefundPerPurchase} alatt marad, és az azonnali visszatérítéssel járó vásárlások összege a teljes utazás alatt nem haladja meg a ${F.immediateRefundTotal} összeget. E határokon felül a visszatérítést utólag kell igényelni.`,
        },
        { h2: "Visszatérítés a repülőtéren vagy a városban" },
        {
          ul: [
            "Koreából való induláskor tartsa kéznél az útlevelet, a nyugtákat és az árut (bontatlanul és használatlanul) – a vámhatóság kérheti ezek bemutatását",
            "A vámkioszkkal felszerelt repülőtereken az útlevél és a nyugták adatait a kioszkban kell megadni; a vámpulthoz csak akkor kell menni, ha ellenőrzésre kiválasztják",
            `A városi adó-visszatérítési pultok darabonként legfeljebb ${F.downtownRefundCap} összegű nyugtákat fogadnak el; a repülőtereken és a kompterminálokon nincs ilyen korlát`,
          ],
        },
        { source: { label: "Korea Customs Service — adó-visszatérítés", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — vámmentes vásárlás és adó-visszatérítés", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "A külföldi turistákra vonatkozó különleges áfaszabályok – elnöki rendelet (koreai nyelven)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "A visszatérített összeget az üzletben kell ellenőrizni, nem egy útmutatóban: a vásárlástól és az adó-visszatérítési szolgáltatótól függ, és olyan hivatalos táblázatot, amelyet átvehetnénk, nem találtunk.",
        },
      ],
      faq: [
        { q: "Milyen összegtől jogosult az áfa visszatérítésére Koreában?", a: `Vásárlásonként ${F.taxRefundMin} összegtől, adóval együtt, egy részt vevő tax free üzletben.` },
        {
          q: "Visszaigényelhető az adó közvetlenül az üzletben?",
          a: `Igen, azokban az üzletekben, amelyek ezt a szolgáltatást kínálják – ha a vásárlás ${F.immediateRefundPerPurchase} alatt marad, és az utazás alatti azonnali visszatérítések összege nem haladja meg a ${F.immediateRefundTotal} összeget.`,
        },
      ],
    },
    {
      slug: "gyogyszerek-utazaskor",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Gyógyszerek a koreai útra: mihez kell engedély még indulás előtt",
      description: `Szokásos gyógyszerek: legfeljebb ${F.medsBottles} doboz vagy ${F.medsMonths} havi adag. ADHD-gyógyszerek, kodein, altatók és más ellenőrzött anyagok csak engedéllyel.`,
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "egeszsegugyi-ellatas-korea", "folyadekok-es-powerbankok"],
      blocks: [
        {
          p: "A legtöbb utazó néhány doboz szokásos gyógyszert visz magával, és nincs miért aggódnia. Egy kisebb részük azonban olyasmit visz, ami a koreai jog szerint ellenőrzött anyagnak minősül – gyakran olyan gyógyszert, amely az otthoni országában teljesen szokásos –, és ilyenkor indulás előtti engedély szükséges, nem pedig a repülőtéri bejelentés.",
        },
        { h2: "Szokásos gyógyszerek saját használatra" },
        {
          ul: [
            `Legfeljebb ${F.medsBottles} doboz vagy legfeljebb ${F.medsMonths} havi adag az előírt adagolás szerint`,
            `Beleszámítanak a ${F.customsGoodsAllowance} értékű vámmentes keretbe – nem adódnak hozzá`,
            "Egyes gyógyszerek, amelyeket a vámhatóság visszaélés szempontjából kockázatosnak tart (például bizonyos merevedési zavar elleni szerek), csak koreai orvos receptjével vihetők be",
          ],
        },
        { source: { label: "Incheoni vámhivatal — gyógyszerek belépéskor (koreai nyelven)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Kábítószert vagy pszichotróp anyagot tartalmazó gyógyszerek" },
        {
          p: "Ha egy gyógyszer kábító vagy pszichotróp hatóanyagot tartalmaz, a koreai jog annak megfelelően kezeli – akkor is, ha az Ön országában vény nélkül kapható vagy orvos írta fel. Aki az Élelmiszer- és Gyógyszerbiztonsági Minisztérium (MFDS) előzetes engedélye nélkül viszi be, büntetőeljárás alá vonható.",
        },
        {
          p: "A koreai vámhatóság többek között a következő hatóanyagokat sorolja fel:",
        },
        {
          ul: [
            "Kodein, morfin, oxikodon, tapentadol, metadon",
            "Metilfenidát és amfetaminok – gyakori ADHD-gyógyszerek",
            "Zolpidem, alprazolam, diazepam, lorazepam, klonazepam – altatók és szorongásoldók",
            "Dextrometorfán – egyes köhögés- és megfázás elleni szerekben",
          ],
        },
        { h2: "Hogyan lehet engedélyt szerezni" },
        {
          ul: [
            "Indulás előtt, online kell kérelmezni az MFDS-nél, a nedrug.mfds.go.kr portálon (kábítószer behozatala személyes gyógykezelés céljára)",
            "Szükséges az úti okmányok másolata, a gyógyszert, a mennyiséget, a tartózkodás időtartamát és célját feltüntető dokumentum, valamint orvosi diagnózis (koreai vagy külföldi egészségügyi intézménytől) – vagy az indulási ország kormánya által kiadott kiviteli engedély",
            "A szabály egyformán vonatkozik a koreaiakra és a külföldiekre",
          ],
        },
        { source: { label: "Korea Customs Service — kábítószert tartalmazó gyógyszerek (koreai nyelven)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Élelmiszer- és Gyógyszerbiztonsági Minisztérium (MFDS) — kábítószer behozatala személyes gyógykezelés céljára", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Kannabisz és CBD" },
        {
          p: "Bármilyen kannabiszból készült termék – a CBD-olajat és az e-cigaretta-töltetet is beleértve – Koreába való bevitele bűncselekmény. Ez akkor is így van, ha ezek a termékek az Ön országában legálisak.",
        },
        {
          note: "Nem tudjuk, mennyi idő alatt bírálja el az MFDS a kérelmeket: ügyintézési határidőt nem tesz közzé. Javasoljuk, hogy a kérelmet minél előbb nyújtsa be, és ha kétséges, hogy egy hatóanyag ellenőrzött-e, indulás előtt érdeklődjön az MFDS-nél.",
        },
      ],
      faq: [
        {
          q: "Vihetek ADHD-gyógyszert Koreába?",
          a: "A metilfenidát és az amfetaminok Koreában ellenőrzött anyagok. Indulás előtt az Élelmiszer- és Gyógyszerbiztonsági Minisztérium engedélye szükséges, amelyet orvosi diagnózissal, online lehet kérelmezni.",
        },
        {
          q: "Megengedett a CBD-olaj Koreában?",
          a: "Nem. A koreai vámhatóság szerint bármilyen kannabiszból készült termék, a CBD-olajat és az e-cigaretta-töltetet is beleértve, bevitele bűncselekmény.",
        },
      ],
    },
    {
      slug: "dohanyzas-e-cigaretta-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Dohányzás, e-cigaretta és alkohol Koreában: ${F.customsAgeMin} éves kortól születési év szerint, ${F.smokingFine} bírság`,
      description: `Alkoholt és dohányt attól az évtől lehet vásárolni, amelyben az illető betölti a ${F.customsAgeMin}. életévét. Tilos helyen dohányozni vagy e-cigarettázni ${F.smokingFine} bírsággal jár. Véralkoholhatár: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "autovezetes-koreaban", "penz-es-borravalo"],
      blocks: [
        { h2: "Korhatár" },
        {
          p: `Alkohol és dohány ${F.customsAgeMin} évesnél fiatalabbaknak nem értékesíthető. Koreában az életkort e célból a születési év szerint számítják: annak az évnek január 1-jétől, amelyben valaki betölti a ${F.customsAgeMin}. életévét, nagykorúnak számít. Az eladóknak ellenőrizniük kell az életkort és a személyazonosságot, ezért érdemes az útlevelet magánál tartani.`,
        },
        { source: { label: "Ifjúságvédelmi törvény (Juvenile Protection Act) (koreai nyelven)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Hol tilos dohányozni" },
        {
          p: "A nyilvános terek nagy része törvény szerint füstmentes. Az egészségfejlesztési törvény (National Health Promotion Act) teljes épületeket nyilvánít füstmentes övezetté, többek között:",
        },
        {
          ul: [
            "Repülőterek, vasútállomások és buszpályaudvarok várótermei és peronjai, aluljárók és nagyobb közlekedési eszközök",
            "Szállodák és más turisztikai szálláshelyek",
            "Egy bizonyos alapterület feletti éttermek, kávézók és pékségek",
            "Kórházak, iskolák és nyilvános illemhelyek",
            "Az önkormányzatok által rendeletben kijelölt további helyek – gyakran parkok, buszmegállók és utcák",
          ],
        },
        {
          p: `Aki füstmentes övezetben dohányzik, ${F.smokingFine} bírságot fizet (az önkormányzatok által kijelölt övezetekben legfeljebb ennyit).`,
        },
        { h2: "Az e-cigaretta is" },
        {
          p: "2026. április 24-étől a koreai jog a természetes vagy szintetikus nikotint tartalmazó termékeket is dohánynak tekinti. Az egészségügyi minisztérium megerősíti, hogy a szintetikus nikotint tartalmazó e-cigarettákra ugyanazok a tilalmak vonatkoznak, mint a cigarettára.",
        },
        { source: { label: "Koreai Egészségügyi és Népjóléti Minisztérium — szintetikus nikotint tartalmazó e-cigaretták, 2026. június 23. (koreai nyelven)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Egészségfejlesztési törvény (National Health Promotion Act) (koreai nyelven)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkohol nyilvános helyen" },
        {
          p: "Országos tilalom a nyilvános alkoholfogyasztásra nincs. Az önkormányzatok azonban rendeletben kijelölhetnek olyan övezeteket, ahol az alkohol tilos, legfeljebb 100 000 won bírsággal, ezért parkokban és hasonló helyeken érdemes figyelni a táblákra.",
        },
        { h2: "Alkohol a volánnál" },
        {
          p: `A határérték ${BAC} véralkohol, és ugyanúgy vonatkozik a kerékpárra, mint a gépkocsira.`,
        },
        { source: { label: "Koreai közúti közlekedési törvény (Road Traffic Act) (koreai nyelven)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `A cigaretta és az alkohol Koreába való bevitelére vámmentesség vonatkozik (${F.customsCigarettes} szál cigaretta; alkohol legfeljebb ${F.customsAlcoholLitres} liter és ${F.customsAlcoholValue} értékig); a ${F.customsAgeMin} évesnél fiatalabb utazók egyikre sem jogosultak.`,
        },
      ],
      faq: [
        { q: "Hány éves kortól lehet alkoholt fogyasztani Koreában?", a: `${F.customsAgeMin} éves kortól, a születési év szerint számítva: annak az évnek január 1-jétől, amelyben valaki betölti a ${F.customsAgeMin}. életévét, vásárolhat alkoholt és dohányt.` },
        { q: "Lehet e-cigarettázni ott, ahol a dohányzás tilos?", a: "Nem. Az e-cigaretta, a szintetikus nikotint tartalmazó töltetekkel együtt, dohánynak minősül, és füstmentes övezetben nem használható." },
      ],
    },
    {
      slug: "utazas-gyerekekkel",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Utazás Koreába gyerekekkel: ${F.ketaChildMaxAge} éves korig K-ETA nélkül, de érkezési kártyával`,
      description: `A beutazás napján legfeljebb ${F.ketaChildMaxAge} éves kiskorúaknak nincs szükségük K-ETA-ra, érkezési kártyára azonban igen. Mi vonatkozik a családokra a határon és a repülőgépen.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["erkezes-koreaba", "erkezesi-kartya-es-e-kapuk", "folyadekok-es-powerbankok", "keta-mentesseg-2027"],
      blocks: [
        { h2: "K-ETA: életkor szerinti mentesség" },
        {
          p: `2023. július 3-ától azok az utazók, akik a Koreába való beutazás napján legfeljebb ${F.ketaChildMaxAge} évesek – vagy legalább ${F.ketaSeniorMinAge} évesek –, mentesek a K-ETA-kötelezettség alól. A beutazás napján betöltött életkor számít: aki az érkezés előtt betölti a 18. életévét, saját K-ETA-ra van szüksége, hacsak állampolgárságára nem vonatkozik a ${EXEMPT_UNTIL_IG} érvényes ideiglenes mentesség. A magyar útlevelekre ez nem vonatkozik: magyar útlevéllel a 18 éves utazónak saját K-ETA kell.`,
        },
        { source: { label: "K-ETA — közlemény az életkor szerinti mentességről (koreai nyelven)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Az érkezési kártya továbbra is kötelező" },
        {
          p: "Mivel a mentes kiskorúaknak nincs K-ETA-juk, érkezési kártyát kell bemutatniuk – online, az e-Arrival cardon keresztül, vagy papíron. Ez akkor is így van, ha a szülők K-ETA-val utaznak, és ezért ők nem töltenek ki kártyát. 14 évesnél fiatalabb gyermek nem lehet fő kérelmező, ezért a kártyát az egyik szülő tölti ki helyette; 9 főnél nagyobb csoportos regisztráció csak számítógépről lehetséges.",
        },
        {
          p: "A hivatalos K-ETA-közlemény szerint az életkoruk miatt mentes utazók ennek ellenére igényelhetnek K-ETA-t (és megfizethetik a díjat), ha élni kívánnak az előnyeivel, például az érkezési kártya alóli mentességgel.",
        },
        { source: { label: "Koreai Igazságügyi Minisztérium — kinek kell kitöltenie az e-Arrival cardot", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "A határellenőrzésnél" },
        {
          ul: [
            `A ${F.biometricsMinAge} évesnél fiatalabbak belépéskor nem adnak ujjlenyomatot és nem készül róluk arckép`,
            `Az érkezési e-kapuk csak a legalább ${F.egateMinAge} éves látogatók számára használhatók – a családok ezért gyakran szétválnak: a felnőttek az automatikus kapun, a gyerekek a hivatalnokkal működő pultnál haladnak át`,
          ],
        },
        { h2: "A hazaúton" },
        {
          p: `A ${F.babyItemsMaxAge} év alatti gyermekeknek szánt cikkek – tej, víz, gyümölcslé, bébiétel, nedves törlőkendő – a ${LIQUID_ML}-es határon felül is bevihetők a kabinba, a repüléshez szükséges mennyiségben.`,
        },
        {
          note: "Arra vonatkozó hivatalos koreai előírást, hogy egyedül vagy csak az egyik szülővel utazó kiskorú esetén szülői hozzájárulást kellene bemutatni, nem találtunk. A légitársaságok vagy az indulási ország hatóságai azonban megkövetelhetik, ezért javasoljuk, hogy ezt náluk ellenőrizze.",
        },
      ],
      faq: [
        { q: "Szüksége van a gyermekemnek K-ETA-ra Koreába?", a: `Nem, ha a beutazás napján legfeljebb ${F.ketaChildMaxAge} éves. Aki a beutazás napján már betöltötte a 18. életévét, saját K-ETA-ra van szüksége – magyar útlevéllel igen, mert Magyarország nem szerepel az ideiglenes mentesség listáján (amely ${EXEMPT_UNTIL_IG} más állampolgárságokra érvényes).` },
        { q: "Szüksége van a gyermekemnek érkezési kártyára?", a: "Igen. A K-ETA nélküli kiskorúak érkezési kártyát mutatnak be, akkor is, ha a szülőknek van K-ETA-juk; az egyik szülő kitöltheti helyettük az e-Arrival card oldalon." },
      ],
    },
    {
      slug: "kozlekedes-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Közlekedés Koreában: T-money, készpénz nélküli buszok és a szöuli Climate Card",
      description: "Egyetlen előre fizetett kártya szinte mindenhol működik. Sok busz nem fogad el készpénzt, és 2026. október 1-jétől a szöuli Climate Card csak Szöulon belül érvényes.",
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "penz-es-borravalo", "telefon-es-sim-kartya"],
      blocks: [
        {
          p: "Korea azon kevés országok egyike, ahol egyetlen előre fizetett kártyával szinte mindenhol lehet buszon, metrón és taxin utazni. A látogatók számára az a legcélszerűbb, ha már az első napon beszereznek egyet.",
        },
        { h2: "T-money és EZL kártyák" },
        {
          ul: [
            "A Korea Tourism Organization szerint a T-money és az EZL kártya gyakorlatilag Korea teljes tömegközlekedésében működik: metrón, városi buszokon, expressz- és helyközi buszokon, taxiban és vonaton",
            "Országszerte a kisboltokban (convenience store) és a szöuli metró (1–8-as vonal) információs pultjainál árusítják; maga a kártya 3000–5000 wonba kerül",
            "A metróban lévő automatáknál vagy a kisboltokban tölthető fel",
            "Aki kártyával fizet, kedvezményt kap a busz és a metró közötti átszálláskor; aki készpénzzel, az nem",
          ],
        },
        { source: { label: "Korea Tourism Organization — közlekedési kártyák", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Sok busz nem fogad el készpénzt" },
        {
          p: "A koreai városok áttérnek a készpénz nélküli buszközlekedésre. Szöul 183 készpénz nélküli vonalat tart nyilván (2026. január), miközben más szöuli buszokon még elfogadják a készpénzt. A Korea Tourism Organization szerint Incheonban, Teguban és Kvangdzsuban minden városi busz készpénz nélkül közlekedik. Az ingyenes átszállás szabályai is városonként eltérnek: Szöulban legfeljebb négy, Puszanban két ingyenes átszállás lehetséges.",
        },
        { source: { label: "Szöul Városháza — készpénz nélküli buszvonalak, 2026. január (koreai nyelven)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — városi buszok", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "A szöuli Climate Card rövid távú jegyei" },
        {
          ul: [
            "Korlátlan utazásra jogosító jegyek 1, 2, 3, 5 vagy 7 napra, 5000 és 20 000 won között, egy 3000 wonba kerülő fizikai kártyán",
            "A jegy érvényessége a feltöltéssel kezdődik – későbbi dátumra előre nem tölthető fel",
            "2026. október 1-jétől a Szöulon belüli metróban, a Szöulban nyilvántartott városi és helyi buszokon (az éjszakai és körjáratokat is beleértve), valamint az incheoni repülőtér 1-es és 2-es termináljánál való leszálláskor érvényes",
            "A korábban benne foglalt, Szöulon kívüli területek – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju és mások – már nem tartoznak bele",
            "2026. március 17-étől a szöuli metró 1–8-as vonalán az új automaták a jegy megvásárlásához és feltöltéséhez elfogadják a külföldi Visa és Mastercard kártyákat, átlagosan 3,7%-os díjjal",
          ],
        },
        { source: { label: "Szöul Városháza — a Climate Card jegyek érvényességi területe 2026. október 1-jétől (koreai nyelven)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Szöul Városháza — külföldi kártyák az automatáknál 2026. március 17-étől (koreai nyelven)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Egyes angol nyelvű oldalak, köztük hivatalosak is, még a Climate Card korábbi érvényességi területét ismertetik, és azt írják, hogy külföldi kártya nem használható. Az aktuális információkat Szöul Városháza fent hivatkozott, 2026 októberi közleményei tartalmazzák.",
        },
      ],
      faq: [
        { q: "A T-money Szöulon kívül is működik?", a: "Igen. A Korea Tourism Organization szerint a T-money és az EZL kártya gyakorlatilag az ország teljes tömegközlekedésében működik, taxiban és vonaton is." },
        { q: "Lehet Koreában készpénzzel fizetni a buszon?", a: "Nem mindig. Sok városi busz nem fogad el készpénzt – Szöulban 183 vonal, a Korea Tourism Organization szerint pedig Incheonban, Teguban és Kvangdzsuban minden városi busz. Javasoljuk, hogy először szerezzen be egy közlekedési kártyát." },
      ],
    },
    {
      slug: "telefon-es-sim-kartya",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM vagy eSIM Koreában: ne felejtse el az útlevelét",
      description: "A koreai mobilszolgáltatóknak ellenőrizniük kell a személyazonosságot – a látogatóknál útlevél alapján. Hol lehet előre fizetett SIM-kártyát és eSIM-et vásárolni, és mi változik 2026-ban.",
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "kozlekedes-t-money", "segelyhivo-szamok-korea"],
      blocks: [
        { h2: "Hol lehet vásárolni" },
        {
          ul: [
            "A koreai mobilszolgáltatók roamingközpontjai a fő nemzetközi repülőtereken – Incheon, Gimpo, Gimhae és Jeju – előre fizetett SIM-kártyákat (USIM) árusítanak, és kiadják az online rendelt kártyákat",
            "Az incheoni 1-es terminálon mindhárom szolgáltatónak van a nap 24 órájában nyitva tartó roamingközpontja az érkezési szinten",
            "Fizikai USIM-et a nagy kisbolthálózatok is árusítanak, a választék azonban üzletenként eltér",
            "Az eSIM-et online lehet megvásárolni és QR-kóddal aktiválni – előtte érdemes ellenőrizni, hogy a telefon támogatja-e az eSIM-et",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektromosság és kommunikáció", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — távközlési szolgáltatások", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "A személyazonosság ellenőrzése törvényi kötelezettség" },
        {
          p: "A koreai jog kötelezi a mobilszolgáltatókat, hogy ellenőrizzék a szolgáltatást igénybe vevő személy azonosságát – viszonteladókon és üzleteken keresztül is –, és lehetővé teszi számukra, hogy megtagadják a szerződéskötést, ha az ügyfél nem járul hozzá az ellenőrzéshez. Külföldiek esetében az útlevél az elfogadott okmányok egyike. SIM-kártya vásárlásakor ezért tartsa magánál.",
        },
        { source: { label: "A távközlési törvény végrehajtási rendelete, 37-7. cikk (koreai nyelven)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Mi változott 2026-ban" },
        {
          ul: [
            "Korea a csalások elleni küzdelem részeként szigorítja a mobilszolgáltatások aktiválását. 2026. július 6-ától fokozatosan bevezetik az arcazonosítást a koreai személyazonosító igazolvánnyal vagy jogosítvánnyal történő aktiválásoknál",
            "A Tudományos és IKT Minisztérium szerint az egy útlevélre aktiválható szolgáltatások számát kettőről egyre csökkentették",
            "A fénykép alapján történő ellenőrzést 2026 második félévében a külföldiek tartózkodási kártyáira, 2027-ben pedig az útlevelekre is ki kívánják terjeszteni",
          ],
        },
        { source: { label: "Koreai Tudományos és IKT Minisztérium — intézkedések a mobilszolgáltatásokkal való visszaélés ellen, 2026. június 30. (koreai nyelven)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Árakat nem közlünk, és szolgáltatót nem ajánlunk. Hogy egy adott adat-eSIM-hez kell-e útlevél, a terméktől függ; a törvényi személyazonosság-ellenőrzés a koreai mobilszolgáltatókkal kötött szerződésekre vonatkozik.",
        },
      ],
      faq: [
        { q: "Szükségem van útlevélre SIM-kártya vásárlásához Koreában?", a: "Igen. A koreai jog kötelezi a mobilszolgáltatókat az ügyfelek személyazonosságának ellenőrzésére, és külföldiek esetében az útlevél elfogadott okmány." },
        { q: "Lehet SIM-kártyát venni az incheoni repülőtéren?", a: "Igen. A szolgáltatók incheoni roamingközpontjai előre fizetett SIM-kártyákat árusítanak; az 1-es terminálon mindhárom szolgáltatónak van a nap 24 órájában nyitva tartó központja az érkezési szinten." },
      ],
    },
    {
      slug: "konnektorok-es-feszultseg",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Konnektorok és feszültség Koreában: 220 V, 60 Hz, két kerek érintkező",
      description: "Koreai konnektorok: két kerek érintkező, 220 volt, 60 hertz. A két kerek érintkezős európai dugók általában adapter nélkül illeszkednek – mit érdemes ellenőrizni a töltőn.",
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "telefon-es-sim-kartya"],
      blocks: [
        {
          p: "Koreában a szabványos feszültség 220 volt, 60 hertz, a háztartási konnektorokon két kerek nyílás van. Gangneung város turisztikai oldala ezeket C és F típusú konnektorként adja meg – ugyanolyanok, mint amelyek a kontinentális Európa nagy részén elterjedtek.",
        },
        { h2: "Mit jelent ez az Ön eszközei számára" },
        {
          ul: [
            "A kontinentális Európából származó dugók általában adapter nélkül illeszkednek",
            "A lapos érintkezős dugókhoz – mint az Egyesült Királyságban, az Egyesült Államokban, a kínai szárazföldön, Tajvanon és sok más országban – adapter szükséges",
            "Javasoljuk, hogy ellenőrizze a töltő címkéjét: ha INPUT 100–240V szerepel rajta, 220 V-on is működik. Ha csak 110 V vagy 120 V szerepel rajta, nem a koreai feszültségre készült",
            "A szállodák néha kölcsönöznek vagy árusítanak adaptert; a repülőtereken, a nagyobb üzletekben és a kisboltokban is kapható",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektromosság és kommunikáció", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "A villamosenergia-törvény végrehajtási rendelete, 3. melléklet – szabványos feszültség és frekvencia (koreai nyelven, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Milyen konnektorok vannak Koreában?", a: "Két kerek érintkezős dugókhoz való konnektorok (C és F típus) – mint a kontinentális Európa legtöbb országában. A feszültség 220 V, 60 Hz." },
        { q: "Szükségem van adapterre Koreában a magyar dugókhoz?", a: "Általában nem – a kontinentális Európából származó dugók általában adapter nélkül illeszkednek. Mindenképpen ellenőrizze azonban az INPUT értéket a töltő címkéjén: 100–240 V esetén 220 V-on is működik." },
      ],
    },
    {
      slug: "unnepnapok-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Munkaszüneti napok Koreában: 2026 hátralévő része és 2027",
      description: "Korea hivatalos munkaszüneti napjai 2026 végére és 2027 egészére, a Seollallal, a Chuseokkal és a pótszabadnapokkal – valamint a 2026-ban bevezetett két ünneppel.",
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "kozlekedes-t-money", "tartozkodas-hossza-korea"],
      blocks: [
        {
          p: "A koreai munkaszüneti napokat jogszabály határozza meg, és a holdnaptár szerinti ünnepek dátuma évről évre változik. A kormány minden évre a Hivatalos Közlönyben teszi közzé a hivatalos naptárt. 2026-ból két változás fontos: a munka ünnepe (május 1.) munkaszüneti nap lett, csakúgy, mint valamennyi nemzeti ünnep – ezért újra munkaszüneti nap az alkotmány napja (július 17.) is.",
        },
        { h2: "2026 hátralévő része" },
        { ul: ["December 25., péntek — Karácsony"] },
        { h2: "2027 (hivatalos naptár)" },
        {
          ul: [
            "Január 1. (p) — Újév",
            "Február 6–8. (szo–h) — Seollal (holdújév), február 9-i (k) pótszabadnappal",
            "Március 1. (h) — A függetlenségi mozgalom napja",
            "Május 1. (szo) — A munka ünnepe, pótszabadnap május 3. (h)",
            "Május 5. (sze) — Gyermeknap",
            "Május 13. (cs) — Buddha születésnapja",
            "Június 6. (v) — Hősök napja (pótszabadnap nélkül)",
            "Július 17. (szo) — Az alkotmány napja, pótszabadnap július 19. (h)",
            "Augusztus 15. (v) — A felszabadulás napja, pótszabadnap augusztus 16. (h)",
            "Szeptember 14–16. (k–cs) — Chuseok",
            "Október 3. (v) — Az államalapítás napja, pótszabadnap október 4. (h)",
            "Október 9. (szo) — A hangul napja, pótszabadnap október 11. (h)",
            "December 25. (szo) — Karácsony, pótszabadnap december 27. (h)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — a 2027-es hivatalos naptár, közlemény a Hivatalos Közlönyben 2026-0078 (koreai nyelven)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Rendelet a közhivatalok munkaszüneti napjairól (koreai nyelven)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Mire számíthat a Seollal és a Chuseok idején" },
        {
          p: "A holdnaptár mindkét nagy ünnepe három napig tart, és ilyenkor sokan hazautaznak a szülőhelyükre. Ha utazása erre az időszakra esik, javasoljuk, hogy a közlekedést és a szállást jó előre foglalja le. A jogszabály a közhivatalok munkaszüneti napjait határozza meg, a magáncégek munkanapjait a munkajogi szabályokra bízza; hogy egy adott üzlet vagy étterem nyitva lesz-e, az tehát magán a vállalkozáson múlik. Javasoljuk, hogy ezt előre ellenőrizze.",
        },
        {
          note: "A kormány kormányhatározattal további rendkívüli munkaszüneti napokat is elrendelhet, néha rövid határidővel. Ha 2027-re ilyet hirdetnek ki, ezt az oldalt frissítjük.",
        },
      ],
      faq: [
        { q: "Mikor van a Chuseok 2027-ben?", a: "2027. szeptember 14. és 16. között (keddtől csütörtökig), a Hivatalos Közlönyben közzétett hivatalos naptár szerint." },
        { q: "Mikor van a Seollal (holdújév) 2027-ben?", a: "2027. február 6. és 8. között, február 9-én, kedden pótszabadnappal, mivel az egyik nap vasárnapra esik." },
      ],
    },
    {
      slug: "autovezetes-koreaban",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Autóvezetés Koreában: nemzetközi vezetői engedéllyel, egy évig",
      description: `A nemzeti vezetői engedély önmagában nem elég: a látogatók nemzetközi vezetői engedéllyel vezethetnek, a belépéstől számított egy évig. Jobb oldali közlekedés, véralkoholhatár ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "dohanyzas-e-cigaretta-alkohol", "segelyhivo-szamok-korea"],
      blocks: [
        {
          p: "Egy szabály, amely sokakat meglep: Koreában a nemzeti vezetői engedély önmagában nem jogosít vezetésre. A koreai közúti közlekedésbiztonsági hatóság (Road Traffic Authority) ezt kifejezetten rögzíti.",
        },
        { h2: "Mire van szükség" },
        {
          ul: [
            "Az 1949-es genfi közúti közlekedési egyezmény vagy az 1968-as bécsi közúti közlekedési egyezmény szerint kiállított nemzetközi vezetői engedély (IDP), vagy",
            "Korea és a kiállító ország közötti kétoldalú megállapodás alapján elismert IDP vagy vezetői engedély",
            "A Koreába való belépés napjától számított egy évig érvényes, és csak a feltüntetett járműkategóriákra",
            "Autóbérlésre jogosít, kereső tevékenységgel járó járművezetésre, például taxi vagy bérelt teherautó vezetésére azonban nem",
          ],
        },
        {
          note: "Vezetői engedélye elismeréséről az Ön országának hatóságai pontosabb tájékoztatással szolgálhatnak: javasoljuk, hogy tekintse meg országa külügyminisztériumának utazási tanácsait is, és indulás előtt ellenőrizze a feltételeket az autókölcsönzőnél vagy a Road Traffic Authoritynél.",
        },
        { source: { label: "Koreai közúti közlekedési törvény, 96. cikk (koreai nyelven)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — külföldi vezetői engedélyek (koreai nyelven)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Autóbérlés" },
        {
          p: "A Korea Tourism Organization szerint az autókölcsönzők IDP-t, útlevelet és a vezető nevére szóló hitelkártyát kérnek, a vezetőnek pedig 21 évesnél idősebbnek kell lennie. Egyes kölcsönzők a nemzeti vezetői engedélyt is látni kívánják, ezért érdemes azt is magánál tartani. Ezek a kölcsönzők feltételei, nem törvényi előírások; javasoljuk, hogy ellenőrizze őket annál a cégnél, amelynél foglal.",
        },
        { source: { label: "Korea Tourism Organization — autóvezetés Koreában", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Közlekedési szabályok" },
        {
          ul: [
            "Jobb oldali közlekedés",
            "Minden ülésen minden utasnak be kell kapcsolnia a biztonsági övet; a kisgyermekeknek gyerekülés szükséges",
            `A véralkoholhatár ${BAC}, és a kerékpárra is vonatkozik. A rendőrség felszólítására kötelező alávetni magát a légalkoholszondás vizsgálatnak`,
            "A motorkerékpárosoknak és utasaiknak bukósisakot kell viselniük",
            "A távolságokat kilométerben, a sebességet km/h-ban adják meg",
          ],
        },
      ],
      faq: [
        { q: "Vezethetek Koreában a nemzeti vezetői engedélyemmel?", a: "Önmagában nem. A Road Traffic Authority szerint a külföldön kiállított vezetői engedély nem elegendő. A látogatóknak a genfi vagy a bécsi egyezmény szerinti nemzetközi vezetői engedélyre vagy kétoldalú megállapodás alapján elismert engedélyre van szükségük." },
        { q: "Meddig érvényes Koreában a nemzetközi vezetői engedély?", a: "A Koreába való belépés napjától számított egy évig (koreai közúti közlekedési törvény, 96. cikk)." },
      ],
    },
    {
      slug: "egeszsegugyi-ellatas-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Egészségügyi ellátás Koreában: a kezelést Ön fizeti, ezért biztosítás szükséges",
      description: "A turistákra nem terjed ki a koreai nemzeti egészségbiztosítás. Tolmáccsal rendelkező kórházak, a helyes hívószám, és miért fontos az utasbiztosítás.",
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "segelyhivo-szamok-korea", "gyogyszerek-utazaskor"],
      blocks: [
        { h2: "A turisták nem rendelkeznek közfinanszírozott ellátással" },
        {
          p: "A koreai nemzeti egészségbiztosítás (National Health Insurance) a külföldiekre csak a tartózkodási regisztráció (külföldiként való nyilvántartásba vétel) és bizonyos koreai tartózkodási idő után, vagy koreai munkáltatónál való foglalkoztatás esetén terjed ki. Aki vízum nélkül vagy K-ETA-val lép be, nem biztosított, és a kezelést maga fizeti.",
        },
        {
          p: "Olyan megállapodást, amely a turisták számára ingyenes vagy kedvezményes ellátást biztosítana Koreában, nem találtunk. Ezért nyomatékosan ajánljuk a hazaszállítást is fedező utasbiztosítást. Az Ön országából utazóknak szóló ajánlásokat országa külügyminisztériumának utazási tájékoztatójában találja.",
        },
        { source: { label: "Nemzeti egészségbiztosítási törvény, 109. cikk (koreai nyelven)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Tolmáccsal rendelkező kórházak" },
        {
          p: "Sok nagy koreai kórház működtet International Health Care Centert angolul és más nyelveken beszélő személyzettel, amely segít az időpontfoglalásban és a kezelés során. A Korea Tourism Organization közzéteszi ezek listáját, amelyen a Seoul Asan, a Severance, a Samsung Medical Center, a Seoul National University Hospital és a Seoul St. Mary's is szerepel. Ezek hétköznap munkaidőben működnek – este és hétvégén a sürgősségi osztályhoz kell fordulni.",
        },
        { source: { label: "Korea Tourism Organization — vészhelyzetek és nemzetközi klinikák", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Melyik számot kell hívni" },
        {
          ul: [
            "119 — mentők (és tűzoltóság)",
            "1339 — a Koreai Járványügyi és Megelőzési Ügynökség (KDCA) éjjel-nappali vonala betegségekkel kapcsolatos kérdésekhez és fertőző betegség gyanúja esetén. Ez nem a mentők hívószáma. Külföldiek az 1330-as vagy az 1345-ös vonallal folytatott háromoldalú híváson keresztül vehetik igénybe",
            "1330 — Korea Travel Helpline tolmácsoláshoz és turisztikai információkhoz (külföldről +82-2-1330)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — 1339-es ügyfélszolgálat (koreai nyelven)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "A magával vitt gyógyszerek külön kérdést jelentenek: egyes gyakori vényköteles gyógyszerekhez indulás előtti engedély szükséges. Lásd a gyógyszerekről szóló oldalt.",
        },
      ],
      faq: [
        { q: "Ingyenes a kezelés Koreában a turisták számára?", a: "Nem. A rövid távú látogatókra nem terjed ki a koreai nemzeti egészségbiztosítás, a kezelést maguk fizetik; ezért nyomatékosan ajánljuk az utasbiztosítást." },
        { q: "Az 1339 segélyhívó szám?", a: "A mentők számára nem. Az 1339 a járványügyi ügynökség vonala betegségekkel kapcsolatos kérdésekhez és fertőzés gyanúja esetén. A mentőket a 119-es számon kell hívni." },
      ],
    },
    {
      slug: "segelyhivo-szamok-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Segélyhívó számok Koreában: 112, 119 és segítség angol nyelven",
      description: "112 a rendőrség, 119 a tűzoltóság és a mentők. Mely vonalak kínálnak tolmácsolást (magyar nyelven nem érhető el), az Emergency Ready alkalmazás és a mobiltelefonos riasztások.",
      checked: CHECKED,
      practical: true,
      related: ["erkezes-koreaba", "egeszsegugyi-ellatas-korea", "telefon-es-sim-kartya"],
      blocks: [
        { h2: "Hívószámok" },
        {
          ul: [
            "112 — rendőrség",
            "119 — tűzoltóság és mentők",
            "1339 — fertőző betegségekkel kapcsolatos kérdések (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: turisztikai információ, tolmácsolás és panaszok, telefonon vagy csevegőn keresztül (külföldről +82-2-1330)",
            "1345 — a koreai Igazságügyi Minisztérium Immigration Contact Centere (külföldről +82-2-1345)",
          ],
        },
        { source: { label: "Korea Tourism Organization — vészhelyzetek", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Segítség az Ön nyelvén" },
        {
          ul: [
            "1345: koreai, kínai és angol nyelven 9:00 és 22:00 között; vietnámi, thai, japán, mongol, indonéz/maláj, francia, bengáli, urdu, orosz, nepáli, khmer, burmai, német, spanyol, filippínó, arab és szingaléz nyelven 9:00 és 18:00 között. A magyar nem szerepel az elérhető nyelvek között: az angol nyelvet ajánljuk. A hívások díjkötelesek",
            "112: 2024 márciusa óta a rendőrségi vonal a nap 24 órájában angol és kínai tolmácsolást kínál háromoldalú hívás formájában",
            "1330: a Korea Tourism Organization az angol, a japán, a kínai, az orosz, a vietnámi, a thai, a maláj és az indonéz nyelvet adja meg – a magyart nem",
            "A 119-es vonal SMS-ben, fényképpel vagy videóval is fogad bejelentést, ami hasznos, ha nehéz beszélni",
          ],
        },
        { source: { label: "Korean Culture and Information Service — éjjel-nappali tolmácsolás a 112-es vonalon (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (koreai nyelven)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Az Emergency Ready alkalmazás és a mobiltelefonos riasztások" },
        {
          p: "A koreai kormány Emergency Ready alkalmazása katasztrófariasztásokat, óvóhelyeket, a legközelebbi sürgősségi osztályokat és rendőrőrsöket, valamint elsősegély-útmutatókat jelenít meg. A Korea Tourism Organization szerint 22 nyelven érhető el, többek között angolul, kínaiul, németül és franciául. Ettől függetlenül 2024 februárja óta a legsürgősebb, az adott terület összes mobiltelefonjára kiküldött vészhelyzeti SMS-ek a katasztrófa típusát és a földrengés erősségét angolul is feltüntetik, nem csak koreaiul.",
        },
        { source: { label: "Korea Tourism Organization — hasznos alkalmazások és szolgáltatások", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Koreai Belügy- és Biztonsági Minisztérium — angol nyelv a vészhelyzeti riasztásokban, 2024. február 28. (koreai nyelven)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Polgári védelmi gyakorlatok" },
        {
          p: "Koreában rendszeresen tartanak polgári védelmi gyakorlatokat: megszólalnak a szirénák, a forgalom leáll, és az embereket óvóhelyekre irányítják, gyakran metróállomásokra vagy mélygarázsokba. Az utazóknak szóló ajánlásokat országa külügyminisztériumának utazási tájékoztatójában találja.",
        },
        {
          note: "Elveszett valamit? A rendőrség a lost112.go.kr talált tárgyak portált koreai, angol, japán és kínai nyelven működteti.",
        },
      ],
      faq: [
        { q: "Mi a segélyhívó szám Koreában?", a: "112 a rendőrség, 119 a tűzoltóság és a mentők." },
        { q: "Van Koreában magyar nyelvű segélyvonal?", a: "Nincs. Sem az 1345-ös Immigration Contact Center, sem az 1330-as Korea Travel Helpline nem kínál magyar nyelvet; az angol nyelvet ajánljuk. A 112-es rendőrségi vonal éjjel-nappali angol és kínai tolmácsolást kínál." },
      ],
    },
  ],
};
