import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * 英語ページの横展開（hu 版・2026-12-19）。構成は de-guides.ts / cs-guides.ts / pt-guides.ts と同じ。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ハンガリー旅券。一時免除の対象外（在ベルギー韓国大使館の22か国・地域一覧に無い）。
 *    搭乗前にK-ETAが必要（入国日に17歳以下・65歳以上、またはビザ所持者を除く）。「申請不要」に書き換えない。
 * ⚠️ 免除の期限は F.exemptionUntilExtended（2027-12-31）。最終確認は申請時のポップアップ。
 * ⚠️ ハンガリー語は格語尾が付くため、期限の日付は語尾付きの定数も用意（いずれも = F.exemptionUntilExtended）。
 */

/** Honosított írásmódok. ⚠️ Az értékek megfelelnek a FACTS adatainak (más számot nem szabad bevezetni). */
const EXEMPT_UNTIL = "2027. december 31."; // = F.exemptionUntilExtended
const EXEMPT_UNTIL_IG = "2027. december 31-ig"; // = F.exemptionUntilExtended
const EXEMPT_UNTIL_ON = "2027. december 31-én"; // = F.exemptionUntilExtended
const DECISION = "72 óra"; // = F.decisionTypical
const DECISION_VAL = "72 órával"; // = F.decisionTypical
const USD_APPROX = "körülbelül 7–8 amerikai dollár"; // = F.feeUsdApprox
const STAY_RANGE = "30–90 nap"; // = F.stayRange
const STAY_HUNGARY = "90 nap"; // = F.stayByCountry.hungary
const QUARANTINE_MAX_FINE = "5 millió won (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `az állatok fertőző betegségeinek megelőzéséről szóló törvény (${F.quarantineLaw})`;

/** A hivatalos oldalakon ellenőrizve 2026. november 15-én (= az angol oldalak NEW_CHECKED dátuma) */
const CHECKED = "2026. november 15.";
/** A meghosszabbított mentesség dátumát említő oldalak (ellenőrizve 2026. december 19-én) */
const CHECKED_EXEMPTION = "2026. december 19.";
const ADDED = "2026-12-19";

/** Szabványmondat a magyar útlevéllel utazók számára (rájuk a mentesség nem vonatkozik). */
const HU_REQUIRED = `Magyar útlevéllel a K-ETA a beszállás előtt kötelező. Kivételt csak azok képeznek, akik a beutazás napján legfeljebb ${F.ketaChildMaxAge} évesek vagy legalább ${F.ketaSeniorMinAge} évesek, illetve akik vízummal utaznak.`;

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

export const huGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "mi-a-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Mi a K-ETA? A koreai utazási engedély közérthetően",
    description:
      "A K-ETA Dél-Korea elektronikus utazási engedélye a vízum nélkül utazók számára: mi ez, kire vonatkozik, és miért kötelező magyar útlevéllel.",
    related: ["erkezes-koreaba", "kell-nekem-keta", "tartozkodas-hossza-korea"],
    blocks: [
      {
        p: `A K-ETA (Korea Electronic Travel Authorization) olyan online engedély, amelyet a vízummentességet élvező utazók a Dél-Koreába való indulás előtt intéznek el. Díja ${F.fee} (${USD_APPROX}), érvényessége ${F.validYears} év.`,
      },
      { h2: "Magyar útlevéllel a K-ETA szükséges" },
      {
        p: `Ezen a ponton számos útmutató félrevezető. Dél-Korea ideiglenesen felfüggesztette a K-ETA-kötelezettséget országok és régiók egy csoportja számára ${EXEMPT_UNTIL_IG}, Magyarország azonban nincs közöttük. ${HU_REQUIRED}`,
      },
      {
        note: `Az ideiglenes mentességet élvező 22 ország és régió listáját a Koreai Köztársaság belgiumi nagykövetsége tette közzé, és Magyarország nem szerepel rajta. A mentesség meghosszabbításáról szóló hivatalos közlemény nem sorolja fel az országokat: a mentességet élvező utazók a ${F.officialHost} oldalon benyújtott kérelemben, az útlevél adatoldalának beolvasásakor kapnak értesítést a képernyőn. Ez az értesítés a döntő ellenőrzés.`,
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Nem vízum" },
      {
        p: "A K-ETA nem jogosít fel az országba való belépésre. Csupán azt igazolja, hogy Ön beszállhat a repülőgépre. A belépésről érkezéskor a határrendészeti hatóság dönt, amely azt meg is tagadhatja.",
      },
      { h2: "Nem határozza meg, meddig maradhat" },
      {
        p: `Az engedélyezett tartózkodás időtartama a Korea és az Ön országa közötti vízummentességi rendből következik, általában ${STAY_RANGE}. A jogosult országok hivatalos oldala szerint magyar útlevéllel ez ${STAY_HUNGARY}. Két utas ugyanazon a járaton, azonos K-ETA-val is eltérő tartózkodási időt kaphat, a végső döntés pedig a határrendészeti tisztviselőé.`,
      },
      { source: SRC_STAY },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "kell-nekem-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Szükségem van K-ETA-ra? Magyar útlevéllel igen",
    description:
      `Számos ország ${EXEMPT_UNTIL_IG} mentességet kapott a K-ETA alól, Magyarország nem. Kinek kell K-ETA-t kérelmeznie, ki mentesül a kötelezettség alól, és hogyan ellenőrizhető a saját útlevél.`,
    related: ["erkezesi-kartya-es-e-kapuk", "utazas-gyerekekkel", "keta-mentesseg-2027"],
    blocks: [
      {
        p: `Elsőként egy kérdést kell tisztázni: vonatkozik-e jelenleg mentesség az Ön útlevelére? Az ideiglenes mentesség ${EXEMPT_UNTIL_IG} érvényes, és az állampolgárságtól függ, nem a lakóhelytől és nem a légitársaságtól. A magyar útlevelekre nem vonatkozik. ${HU_REQUIRED}`,
      },
      { h2: "Teendők" },
      {
        ul: [
          `Kizárólag a hivatalos oldalon (${F.officialHost}) vagy a K-ETA alkalmazásban nyújtsa be a kérelmet. A hivatalos közlemény szerint a mentességet élvező utazóknak az útlevél adatoldalának beolvasásakor értesítés jelenik meg; magyar útlevél esetén ez az értesítés várhatóan nem jelenik meg.`,
          "Az az útlevél számít, amellyel ténylegesen utazik, nem az esetleges második állampolgárság.",
          `A kérelmet az indulás előtt, legalább ${DECISION_VAL} korábban fejezze be.`,
          `Ha a beutazás napján legfeljebb ${F.ketaChildMaxAge} éves vagy legalább ${F.ketaSeniorMinAge} éves, vagy ha vízummal utazik, nincs szüksége K-ETA-ra; ebben az esetben érkezési kártyát kell kitöltenie.`,
        ],
      },
      { h2: "Mit tartalmaz a hivatalos lista" },
      {
        p: "A mentességet több alkalommal is meghosszabbították és módosították, és a különböző médiumok eltérő számú országot említenek. A Koreai Köztársaság belgiumi nagykövetsége közzétette a mentességet élvező 22 ország és régió listáját: Magyarország nem szerepel rajta. A legutóbbi meghosszabbításról szóló hivatalos közlemény nem sorolja fel az országokat, hanem a hivatalos kérelemben az útlevél beolvasásakor megjelenő értesítésre utal. Ez az értesítés a döntő ellenőrzés; egy útmutatóba átvett lista elavulhat anélkül, hogy bárki észrevenné.",
      },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_EXTENSION },
      { h2: "A K-ETA mellett más dolgokat is elő kell készíteni" },
      {
        p: "Szükség van az utazás teljes időtartamára érvényes útlevélre, továbbutazási vagy visszautazási jegyre, valamint koreai címre. Egyes utazóktól ezen felül érkezési nyilatkozatot is kérnek.",
      },
      {
        note: "Ha vízummal utazik (munkavállalás, tanulmányok, hosszú távú tartózkodás), a K-ETA Önre nem vonatkozik. Kizárólag a vízummentes beutazásra szolgál.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "utlevel-es-adatok",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "A K-ETA egyetlen útlevélhez kötődik",
    description:
      "A K-ETA ahhoz az útlevélhez kapcsolódik, amelyre kiadták. Az új útlevél idő előtt megszünteti az érvényességét, az eltérő adatok pedig már az utasfelvételnél megakadályozhatják a beszállást.",
    related: ["erkezes-koreaba", "erkezesi-kartya-es-e-kapuk", "gyakori-hibak"],
    blocks: [
      {
        p: `A K-ETA ${F.validYears} évig érvényes, de egy olyan feltétellel, amelyet sokan figyelmen kívül hagynak: ahhoz az útlevélhez kötődik, amellyel a kérelmet benyújtották. Ha ezt az útlevelet lecserélik, az engedély már nem használható, még ha a ${F.validYears} év nem is telt el.`,
      },
      { h2: "Mikor kell új kérelmet benyújtani" },
      {
        ul: [
          "Megújította vagy lecserélte az útlevelét",
          "Elvesztés vagy sérülés miatt új útlevelet kapott",
          "Más állampolgárság útlevelével utazik",
        ],
      },
      { h2: "Az adatokat pontosan úgy adja meg, ahogyan nyomtatva szerepelnek" },
      {
        ul: [
          "A neveket úgy, ahogyan a géppel olvasható zónában szerepelnek, nem úgy, ahogyan általában írja őket",
          "Az útlevélszámot karakterről karakterre: 0 és O, 1 és I",
          "Az útlevélben feltüntetett állampolgárságot, nem a lakóhely szerinti országot",
          "A követelményeknek megfelelő fényképet",
        ],
      },
      { h2: "Az egyetlen hivatalos csatorna" },
      {
        p: `A kérelmet kizárólag a ${F.officialHost} oldalon lehet benyújtani. A díj ${F.fee}. A többet felszámító oldalak saját felárral dolgozó közvetítők, és az útlevélszámot máshol megadni felesleges kockázat.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Magyar útlevéllel a K-ETA kötelező: Magyarország nem tartozik a ${EXEMPT_UNTIL_IG} mentességet élvező országok közé. Ez az oldal tehát közvetlenül Önre vonatkozik. A befizetett díjat az eredménytől függetlenül nem térítik vissza.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-mentes-mi-a-teendo",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Mentesség a K-ETA alól ${EXEMPT_UNTIL_IG}: mit jelent (és miért nem vonatkozik Magyarországra)`,
    description:
      "Egyes állampolgárságoknak egyelőre nincs szükségük K-ETA-ra; Magyarország nem szerepel a listán. A mentességet élvezők számára a kérelem önkéntes és díjköteles. Mi marad továbbra is érvényben.",
    related: ["erkezes-koreaba", "erkezesi-kartya-es-e-kapuk", "keta-mentesseg-2027"],
    blocks: [
      {
        p: `Számos ország ${EXEMPT_UNTIL_IG} ideiglenes mentességet kapott a K-ETA-kötelezettség alól. Magyarország nem szerepel a mentességet élvező országok listáján: ${HU_REQUIRED} A magyar útlevéllel utazók számára ez az oldal csak tájékoztató jellegű, például ha olyan útitársakkal utaznak, akiknek az országára a mentesség vonatkozik. Akinek mentessége van, annak nem kell kérelmeznie, de megteheti: a hivatalos közlemény szerint a mentességet élvező utazók, akik élni kívánnak a K-ETA előnyeivel, például azzal, hogy nem kell érkezési kártyát benyújtaniuk, kérelmezhetik azt; ebben az esetben díjat számítanak fel.`,
      },
      { h2: "Először ellenőrizni, utána fizetni" },
      {
        p: "A meghosszabbításról szóló hivatalos közlemény nem sorolja fel a mentességet élvező országokat és régiókat; a mentességet élvező utazóknak a kérelemben, az útlevél adatoldalának beolvasásakor értesítés jelenik meg. A mentességet élvező 22 ország és régió listáját a Koreai Köztársaság belgiumi nagykövetségének közleménye tette közzé, és Magyarország nem szerepel rajta. A médiában eltérő számok jelentek meg a mentességet élvező országokról. Az egyes cikkekben szereplő 67-es szám a hivatalos gyakori kérdések szerint azoknak a vízummentes országoknak és régióknak a száma, amelyekre a K-ETA vonatkozik, nem pedig a K-ETA alól mentesített országok száma. Ne hagyatkozzon egy cikkben olvasott számra: ellenőrizze saját útlevelét a hivatalos kérelemben.",
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Ha mentességet élvez, és mégis kérelmezi a K-ETA-t" },
      {
        ul: [
          `${F.fee} összeget fizet valamiért, amire nincs szüksége`,
          "A díjat nem térítik vissza",
          "Előny a hivatalos közlemény szerint: nem kell érkezési kártyát benyújtania",
        ],
      },
      { h2: "Ami a mentesség idején is érvényes" },
      {
        ul: [
          "Az adott ország vízummentességi rendje szerint engedélyezett tartózkodási idő",
          "A karanténnyilatkozat és a kapcsolódó szankciók",
          "A vámmentes keretek",
          "A határrendészeti ellenőrzés érkezéskor",
        ],
      },
      {
        p: "A mentesség tehát egy lépést takarít meg az indulás előtt. Azon, ami a leszállás után történik, semmit sem változtat.",
      },
      { h2: "Amikor a mentesség lejár" },
      {
        p: `A mentességet több alkalommal is meghosszabbították, és jelenleg ${EXEMPT_UNTIL_IG} érvényes. Ha nem hosszabbítják meg újra, ezeknek az országoknak az utazói 2028. január 1-jétől ismét K-ETA-ra lesz szükségük. A magyar útlevéllel utazók számára semmi sem változik: a K-ETA már ma is szükséges.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_FAQ },
      {
        note: "A K-ETA esetében a legnagyobb veszteség nem a díjból adódik, hanem abból, ha valaki egy közvetítő oldalnak fizet egy olyan kérelemért, amelyet közvetlenül a hivatalos oldalon is benyújthatott volna, vagy amelyre egyáltalán nem volt szükség.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "mentesseg-vege",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Mi történik, amikor a mentesség ${EXEMPT_UNTIL_ON} lejár?`,
    description: `Számos ország ${EXEMPT_UNTIL_IG} mentességet kapott a K-ETA alól; Magyarország nem. Mit jelent ez a dátum, és miért nem változtat semmit a magyar útlevelek esetében.`,
    related: ["keta-hirek", "keta-mentes-mi-a-teendo", "keta-mentesseg-2027"],
    blocks: [
      {
        p: `A jelenlegi mentesség ideiglenes, a bejelentett lejárati dátum ${EXEMPT_UNTIL} Magyarország nem szerepel a mentességet élvező országok listáján: magyar útlevéllel a K-ETA már most is szükséges, és ez a dátum ezen nem változtat. Ez az oldal azoknak szól, akik mentességet élvező országok állampolgáraival utaznak, vagy szeretnék megérteni az időkeretet. Ha ezeknek az utazóknak az útja közel esik ehhez a dátumhoz, célszerű 2028. január 1-jétől a kötelezettség visszaállításával számolni, nem pedig újabb meghosszabbítással.`,
      },
      { h2: "Melyik dátum a döntő" },
      {
        p: "A Koreába való megérkezés napja a döntő, nem a foglalás napja és nem a hazai indulás napja. Az a járat, amely a mentesség lejárta után száll le, engedélyt igényel, még ha korábban indult is.",
      },
      { h2: "Ha a lejárati dátumhoz közel utazik" },
      {
        ul: [
          `Ha az érkezés közel esik a lejárati dátumhoz, a mentességet élvező ország utazójának ennek ellenére érdemes K-ETA-t kérelmeznie. Az engedély ${F.validYears} évig érvényes, így egy szükségtelennek bizonyuló kérelem sem vész kárba. Magyar útlevéllel a kérelem a dátumtól függetlenül mindig szükséges.`,
          "Ne hagyatkozzon a légitársaság értesítésére. Az ellenőrzés az indulás napján történik, amikor már késő bármin változtatni.",
          "Röviddel az utazás előtt tekintse át a hivatalos portált: a meghosszabbításokat és a változásokat először ott teszik közzé.",
        ],
      },
      {
        note: "A mentességet már több alkalommal módosították. A Koreai Köztársaság belgiumi nagykövetsége közzétette a mentességet élvező országok listáját, a legutóbbi meghosszabbításról szóló közlemény azonban nem ismétli meg: hogy a mentesség vonatkozik-e egy útlevélre, azt a hivatalos kérelemben az adatoldal beolvasásakor megjelenő értesítés mutatja meg. A máshol található listákat, beleértve az ehhez hasonló összefoglalókat is, a hivatalos oldalra mutató hivatkozásnak tekintse, ne annak helyettesítőjének.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "gyakori-hibak",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Gyakori hibák a K-ETA-kérelemben, és amit a hivatalos gyakori kérdések mondanak",
    description:
      "Beküldés után nincs javítás, új útlevélhez új K-ETA kell, az utazás változásait frissíteni kell: hibák, amelyekre a K-ETA hivatalos oldalai figyelmeztetnek.",
    related: ["keta-igenyles", "keta-ervenyesseg", "keta-elutasitas", "keta-dokumentumok"],
    blocks: [
      {
        p: "A K-ETA hivatalos oldala nem tesz közzé listát a leggyakoribb hibákról, és a K-ETA Center nem közli a kérelmezőkkel az elutasítás pontos okát, mivel a szempontok bizalmasak. Részletes gyakori kérdéseket és számos közleményt azonban közzétesz. A hivatalos oldalak kifejezetten figyelmeztetnek az alábbi pontok mindegyikére.",
      },
      {
        note: "Magyar útlevéllel a K-ETA kötelező, így ez az oldal közvetlenül Önre vonatkozik.",
      },
      { h2: "1. Arra számítani, hogy az adatok beküldés után javíthatók" },
      {
        p: "Beküldés előtt minden adat javítható. Utána már nem. A hivatalos gyakori kérdések szerint az útlevéladatok (személyes adatok) beküldés után az eredménytől függetlenül nem módosíthatók; ilyenkor új kérelmet kell benyújtani a helyes adatokkal. A már befizetett díjat az eredménytől függetlenül nem térítik vissza.",
      },
      { h2: "2. Hibás adatokkal kiadott engedélyt érvényesnek tekinteni" },
      {
        p: "Ha a kiadott K-ETA adatai nem egyeznek az útlevéllel (útlevélszám, állampolgárság, születési dátum stb.), előfordulhat, hogy nem szállhat fel a Koreába tartó repülőgépre vagy hajóra, illetve megtagadhatják a belépést. A hivatalos ajánlás szerint fizetés előtt minden adat helyességét ellenőrizni kell.",
      },
      { h2: "3. A nevet a megszokott módon írni" },
      {
        ul: [
          "A neveket latin betűkkel (angol karakterekkel) kell megadni; különleges karakterek, például kötőjel (-) nem adhatók meg",
          "A gyakori kérdések szerint az útlevél adatoldalának alján található géppel olvasható zóna (MRZ) első sorát kell használni",
          "Ha az útlevél nem különíti el a vezeték- és utónevet, a teljes név pontosan az MRZ-ben szereplő formában is megadható",
          "Ha az útlevélben csak a születési év szerepel (például 1999-XX-XX), 1999-00-00 formában kell megadni",
        ],
      },
      { h2: "4. Más útlevéllel utazni" },
      {
        p: "A beszállókártyán szereplő útlevélnek, a Koreába való belépéshez használt útlevélnek és annak az útlevélnek, amelyre a K-ETA-t kiadták, azonosnak kell lennie. Ha névváltozás, elvesztés vagy megújítás miatt új útlevelet kap, új kérelmet kell benyújtania, még akkor is, ha a korábbi útlevelére volt engedélye. Új kérelem szükséges akkor is, ha megváltozik az állampolgárság, a név, a nem, a születési dátum, az útlevélszám, az útlevél érvényességi ideje, a fertőző betegségekre vonatkozó adatok vagy a büntetett előélet. A foglalkozás megváltozása önmagában nem tesz szükségessé új kérelmet.",
      },
      { h2: "5. Az utazási adatok frissítésének elmulasztása" },
      {
        p: "Ha az engedély kiadása után megváltozik a beutazás célja, a szálláscím, az elérhetőség, a tervezett érkezési vagy indulási dátum vagy az útitársak köre, a hivatalos útmutatás szerint ezeket a K-ETA oldal [Update Travel Information] felületén frissíteni kell. Ellenkező esetben a belépés megtagadása vagy egyéb nehézség fordulhat elő.",
      },
      { h2: "6. Túl későn kérelmezni" },
      {
        ul: [
          "A beszállás után vagy már Koreában benyújtott kérelem a K-ETA elutasításához vagy a belépés korlátozásához vezethet",
          "Az egyik K-ETA-közlemény azt javasolja, hogy a kérelmet a tervezett beutazás előtt 1–2 hónappal nyújtsák be",
          `Az elbírálás általában legfeljebb ${DECISION}, és nagy számú kérelem esetén ennél tovább is tarthat`,
          "A kérelmeket a beérkezés sorrendjében bírálják el; gyorsított eljárás nincs",
          "A félbehagyott űrlap automatikusan törlődik, ha 7 napon belül nem nyitják meg újra",
        ],
      },
      { h2: "7. Elutasítás után ismételten kérelmezni" },
      {
        p: "Aki 6 hónapon belül 3 vagy több kérelmet nyújt be, csak az első kérelem eredményéről szóló értesítéstől számított 6 hónap elteltével kérelmezhet újra. Ez a szabály nem vonatkozik a hibásan megadott személyes adatok miatt benyújtott új kérelemre: útlevélszám, név, születési dátum, nem, állampolgárság, fénykép stb. Ha a tiltás ideje alatt kell utaznia, a hivatalos közlemény a Koreai Köztársaság nagykövetségén vagy konzulátusán benyújtandó vízumkérelemre utal.",
      },
      { h2: "8. A követelményeknek nem megfelelő fénykép" },
      {
        ul: [
          "Színes, JPG formátumú, legfeljebb 20 MB",
          "Kiegészítők, például kalap, kendő vagy napszemüveg nélkül",
          "A teljes arc szemből, a kép körülbelül 75%-át kitöltve, nyitott szemmel, egyenesen az objektívbe nézve",
          "Vallási öltözet megengedett, de az arcnak a homloktól az állig jól láthatónak kell lennie",
        ],
      },
      { h2: "9. Olyan e-mail-cím, amelyre az eredmény esetleg nem érkezik meg" },
      {
        p: "Az egyik K-ETA-közlemény késésekről számol be a Gmail-felhasználóknak küldött üzenetek kézbesítésében, és más cím használatát kéri. Hozzáteszi, hogy hasonló késések amerikai szolgáltatásokat, például az outlook.com és a hotmail.com címeket is érinthetik.",
      },
      { h2: "10. Sikertelen fizetés" },
      {
        p: "Ha 3DS-hiba (kártyabirtokos-hitelesítés) jelenik meg, a gyakori kérdések szerint a kártyakibocsátóhoz kell fordulni. A díjakról szóló oldal szerint a fizetés meghiúsulhat, ha a kártyán a külföldi fizetés le van tiltva.",
      },
      { h2: "11. Azt feltételezni, hogy a jogosultságról a lakóhely dönt" },
      {
        p: "Az útlevél adatoldalán feltüntetett állampolgárság a döntő. A lakóhely, az indulás helye, egy harmadik ország vízuma vagy az oltási státusz nem számít.",
      },
      { h2: "Két dolog, amely nem formai hiba" },
      {
        ul: [
          "Valótlan adatok: a valótlan adatokat tartalmazó kérelmet bármikor elutasíthatják vagy visszavonhatják, az engedély kiadása után is, és ez szankciókhoz vagy a belépés korlátozásához vezethet",
          "A K-ETA munkavégzésre vagy tanulásra való felhasználása: a munkavállaláshoz, a tanulmányokhoz és bármely más keresőtevékenységhez a Koreai Köztársaság nagykövetsége vagy konzulátusa által kiadott vízum szükséges",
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
      { q: "Javítható a K-ETA a beküldés után?", a: "Nem. Az adatok csak beküldés előtt javíthatók. Ha az útlevéladatok hibásak, a hivatalos gyakori kérdések szerint új kérelmet kell benyújtani a helyes adatokkal." },
      { q: "Szükségem van új K-ETA-ra, ha munkahelyet váltok?", a: "Nem. A hivatalos gyakori kérdések szerint a foglalkozás megváltozása nem tesz szükségessé új kérelmet. Az új útlevél, az új név vagy a más állampolgárság viszont igen." },
      { q: "Miért utasították el a K-ETA-mat?", a: "A K-ETA Center a pontos okot nem közli, mivel a szempontok bizalmasak. Ha Koreába kíván beutazni, a gyakori kérdések a Koreai Köztársaság nagykövetségén vagy konzulátusán benyújtandó vízumkérelemre utalnak." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "hivatalos-keta-alkalmazas",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "A hivatalos K-ETA alkalmazás: honnan tölthető le, és mire használható",
    description:
      "A kérelmet kizárólag a k-eta.go.kr oldalon vagy a Koreai Köztársaság Igazságügyi Minisztériumának hivatalos K-ETA alkalmazásában lehet benyújtani. Mire használható az alkalmazás, és min nem változtat.",
    related: ["hivatalos-keta-oldal", "keta-igenyles", "keta-allapot", "gyakori-hibak"],
    blocks: [
      {
        p: "A K-ETA hivatalos oldala szerint a kérelmet kizárólag a www.k-eta.go.kr oldalon vagy a K-ETA nevű mobilalkalmazásban lehet benyújtani. Az alkalmazás ugyanannak a rendszernek egy második hozzáférési pontja, nem önálló szolgáltatás.",
      },
      {
        note: `Magyar útlevéllel a K-ETA kötelező, és ebben az alkalmazásban is kérelmezhető. Magyarország nem tartozik a ${EXEMPT_UNTIL_IG} mentességet élvező országok közé.`,
      },
      { h2: "Honnan tölthető le az alkalmazás" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Keressen rá a „K-ETA” kifejezésre",
          "A Google Playen fejlesztőként a 법무부 (Igazságügyi Minisztérium), az App Store-ban szolgáltatóként a Ministry of Justice szerepel",
          "Az áruházi leírás a Koreai Köztársaság kormányának hivatalos alkalmazásaként mutatja be, és hivatalos oldalként a www.k-eta.go.kr címet adja meg",
          `A letöltés ingyenes. A K-ETA személyenkénti díját (${F.fee}) a kérelem benyújtásakor kell megfizetni`,
        ],
      },
      {
        note: "Telepítés előtt ellenőrizze a szolgáltató nevét. A hivatalos alkalmazás a Koreai Köztársaság Igazságügyi Minisztériumától származik.",
      },
      { h2: "Mit könnyít meg az alkalmazás" },
      {
        p: "A weboldalon fel kell tölteni egy arcképet és az útlevél adatoldaláról készült képet, mindkettőt JPG formátumban, legfeljebb 20 MB méretben. A hivatalos gyakori kérdések szerint az alkalmazás a méreteket és a fájlméretet automatikusan beállítja.",
      },
      { h2: "Mi mást lehet még az alkalmazásban intézni" },
      {
        ul: [
          "Az eredmény megtekintése a [K-ETA Application Results] menüpontban",
          "Az utazási adatok módosítása az [Application Results] lapon található [Update Travel Information] menüpontban",
          "A kérelem állapotának ellenőrzése, a gyakori kérdések szerint a weboldalon vagy az alkalmazásban",
        ],
      },
      { h2: "Ha valami nem működik" },
      {
        ul: [
          "Fizetési hibák számítógépes böngészőben: a hivatalos közlemény a K-ETA alkalmazás vagy a weboldal mobilverziójának kipróbálását javasolja mobileszközön",
          "Hibák az alkalmazásban: a hivatalos közlemény szerint távolítsa el, majd telepítse újra a K-ETA alkalmazást",
          "3DS-hiba (kártyabirtokos-hitelesítés): a gyakori kérdések szerint forduljon a kártyakibocsátóhoz",
        ],
      },
      { h2: "Min nem változtat az alkalmazás" },
      {
        ul: [
          `A kérelem díja személyenként ${F.fee} (${USD_APPROX}); ehhez online fizetési díj is járulhat, általában körülbelül 3%. A hivatalos oldalak az alkalmazásra nem adnak meg eltérő árat`,
          `Az elbírálás általában legfeljebb ${DECISION}, és gyorsított eljárás egyik kérelem esetében sincs`,
          `A kiadott K-ETA ${F.validYears} évig érvényes, függetlenül attól, hogy milyen úton nyújtották be a kérelmet`,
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
      { q: "Ingyenes a K-ETA alkalmazás?", a: `A letöltés ingyenes. A K-ETA-kérelem személyenkénti díját (${F.fee}) a kérelem benyújtásakor számítják fel.` },
      { q: "Gyorsabb az alkalmazáson keresztül, mint a weboldalon?", a: "A hivatalos oldalak erről nem nyilatkoznak. A kérelmeket a beérkezés sorrendjében bírálják el, és gyorsított eljárás nincs." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "hivatalos-keta-oldal",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "A K-ETA hivatalos oldala, és hogyan ismerhető fel",
    description: `A K-ETA-t kizárólag a www.k-eta.go.kr oldalon vagy a hivatalos K-ETA alkalmazásban kérelmezze. Korea egyetlen közvetítőt sem bízott meg a kérelmek benyújtásával. Díj: személyenként ${F.fee}.`,
    related: ["hivatalos-keta-alkalmazas", "keta-ar", "keta-igenyles", "erkezesi-kartya-es-e-kapuk"],
    blocks: [
      {
        p: "A kérelem benyújtására két hivatalos út létezik: a www.k-eta.go.kr weboldal és a K-ETA nevű mobilalkalmazás. A hivatalos oldal óva int a hasonló megjelenésű közvetítőktől és adathalász oldalaktól, amelyek a K-ETA-kérelem vagy a gyorsított ügyintézés ürügyén magas díjakat számítanak fel.",
      },
      { h2: "Megbízott közvetítők nincsenek" },
      {
        p: "A K-ETA közleménye szerint a Koreai Köztársaság kormánya a K-ETA-kérelmek benyújtását egyetlen közvetítőre sem bízta, és olyan nem hivatalos oldalakat azonosítottak, amelyek magasabb kérelmezési díjat számítanak fel. A koreai bevándorlási hivatal 2025 augusztusában megismételte ezt a figyelmeztetést: egyetlen közvetítőt sem bíztak meg, és a kérelmeket a hivatalos K-ETA oldalon vagy alkalmazásban kell benyújtani.",
      },
      { h2: "Mit számít fel a hivatalos oldal" },
      {
        ul: [
          `Személyenként ${F.fee} (${USD_APPROX})`,
          "Online fizetési díj is járulhat hozzá, általában körülbelül 3%",
          "A befizetett díjat az eredménytől függetlenül nem térítik vissza",
          "Elfogadott kártyák: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay és Alipay+",
          "A 2023. július 3-án 9:00 (koreai idő) után benyújtott kérelmek esetében a fizetési igazolást automatikusan elküldik a kérelmező e-mail-címére",
        ],
      },
      { h2: "Mennyi ideig tart" },
      {
        p: `A hivatalos oldal szerint az elbírálás általában legfeljebb ${DECISION}, és tovább tarthat, ha váratlanul nagy számú kérelem érkezik. A kérelmeket a beérkezés sorrendjében bírálják el; gyorsított eljárás nincs.`,
      },
      { h2: "Ki üzemelteti az oldalt, és hogyan lehet segítséget kérni" },
      {
        ul: [
          "Az oldalt a Koreai Köztársaság Igazságügyi Minisztériumának Korea Electronic Travel Authorization (K-ETA) Centere üzemelteti",
          "A K-ETA Center főszabály szerint nem nyújt telefonos vagy személyes ügyfélszolgálatot. Kérdéseket az [Ask Us] felületen lehet feltenni koreai, angol, thai vagy orosz nyelven",
          "A kérelemhez tartozó űrlap és a fontos közlemények 10 nyelven érhetők el, a kérelem mezői azonban csak angol nyelvű bevitelt fogadnak el",
          "A weboldalon a regisztráció nélküli felhasználók legfeljebb 9 további személyt, a regisztrált felhasználók legfeljebb 1000 személyt foglalhatnak bele egy kérelembe",
        ],
      },
      { h2: "Az elektronikus érkezési kártyának saját hivatalos oldala van" },
      {
        p: `A koreai bevándorlási hivatal óva int az elektronikus érkezési kártya (e-Arrival card) hamis oldalaitól. Erre a célra az egyetlen hivatalos oldal a www.e-arrivalcard.go.kr; minden olyan oldal, amely e célból fizetési adatokat kér, nem hivatalos szolgáltatás. Magyar útlevéllel és kiadott K-ETA-val nem kell érkezési kártyát benyújtania. Azoknak a magyar utazóknak azonban, akik K-ETA nélkül lépnek be, mert legfeljebb ${F.ketaChildMaxAge} évesek vagy legalább ${F.ketaSeniorMinAge} évesek, vagy mert vízummal utaznak, be kell nyújtaniuk: online ezen az oldalon vagy papíralapon.`,
      },
      {
        note: `Ez az útmutató független, és nem hivatalos oldal. Kérelmeket és befizetéseket nem fogadunk. A K-ETA-t kizárólag a ${F.officialHost} oldalon vagy a K-ETA alkalmazásban kérelmezze.`,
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
      { q: "Létezik hivatalosan megbízott K-ETA-közvetítő?", a: "Nem. A koreai kormány közlése szerint a K-ETA-kérelmek ügyintézését egyetlen közvetítőre sem bízta." },
      { q: "Felhívhatom telefonon a K-ETA Centert?", a: "A K-ETA Center főszabály szerint nem nyújt telefonos vagy személyes ügyfélszolgálatot. Használja a hivatalos oldal [Ask Us] felületét." },
    ],
  },

  /* ── news ── */
  {
    slug: "keta-hirek",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `K-ETA hírek: a mentességet ${EXEMPT_UNTIL_IG} meghosszabbították, korábbi változások`,
    description: `2026. november 23-án bejelentették a K-ETA alóli mentesség ${EXEMPT_UNTIL_IG} történő meghosszabbítását; Magyarországot ez nem érinti. Hivatalos változások 2021 óta.`,
    related: ["keta-mentesseg-2027", "keta-kerdesek", "erkezesi-kartya-es-e-kapuk"],
    blocks: [
      {
        p: "Ez az oldal a K-ETA-val kapcsolatos, a koreai kormány hivatalos oldalain közzétett változásokat foglalja össze, mindig a hivatalos oldalon megadott dátummal. Az oldalt e hivatalos oldalak minden felülvizsgálatakor frissítjük; a legutóbbi felülvizsgálat dátuma fent olvasható.",
      },
      { h2: `2026. november 23.: a mentességet ${EXEMPT_UNTIL_IG} meghosszabbították` },
      {
        ul: [
          `Az ideiglenes mentességet további egy évvel meghosszabbították. A meghosszabbított időszak 2027. január 1-jétől ${EXEMPT_UNTIL_IG} tart (koreai idő szerint)`,
          "A meghosszabbítás a jelenleg mentességet élvező országokra és régiókra vonatkozik. A közlemény nem sorolja fel őket; a mentességet élvező utazóknak a kérelemben, az útlevél adatoldalának beolvasásakor értesítés jelenik meg",
          "A mentességet élvező utazók ennek ellenére kérelmezhetik a K-ETA-t és megfizethetik a díjat, például azért, hogy ne kelljen érkezési kártyát benyújtaniuk",
          "A már kiadott K-ETA-k érvényességük végéig érvényesek maradnak. A befizetett díjakat nem térítik vissza",
        ],
      },
      {
        note: "A magyar útlevéllel utazók számára ez a meghosszabbítás semmit sem változtat: Magyarország nem szerepel a mentességet élvező országok listáján, és a K-ETA továbbra is kötelező.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "2025. december 23.: a mentességet a teljes 2026-os évre meghosszabbították" },
      {
        ul: [
          "Az Igazságügyi Minisztérium az idegenforgalom támogatása érdekében további egy évvel meghosszabbította az ideiglenes mentességet; a meghosszabbított időszak a teljes 2026-os évet felölelte (koreai idő szerint)",
          "Azok a mentességet élvező utazók, akik élni kívántak a K-ETA előnyeivel, például azzal, hogy nem kell érkezési kártyát benyújtaniuk, kérelmezhették azt, és megfizethették a díjat",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `${EXEMPT_UNTIL} után` },
      {
        p: "A 2026. november 23-i közlemény 2027 végéig terjedő időszakra vonatkozik, és nem tér ki arra, mi következik ezután. Ha nem kerül sor újabb meghosszabbításra, a mentességet élvező országok utazóinak 2028. január 1-jétől ismét K-ETA-ra lesz szükségük. Aki ekkor vagy ezt követően utazik, röviddel az indulás előtt tekintse át a K-ETA közleményeit.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Korábbi változások" },
      {
        ul: [
          "2021. szeptember 1.: a K-ETA bevezetése",
          "2022. szeptember 1.: az akkor 112, K-ETA-ra jogosult ország utazóinak K-ETA szükséges a külföldről Csedzsu (Jeju) szigetére tartó repülőgépre vagy hajóra való beszállás előtt",
          "2023. január 9.: a diplomata- és szolgálati útlevelek birtokosai mentesülnek a K-ETA alól",
          `2023. július 3.: mentesülnek a K-ETA alól a legfeljebb ${F.ketaChildMaxAge} éves és a legalább ${F.ketaSeniorMinAge} éves vízummentes utazók, az érvényesség pedig 2 évről ${F.validYears} évre nő. Az aznap 9:00-tól (koreai idő) benyújtott kérelmek esetében a fizetési igazolást automatikusan e-mailben küldik meg`,
          "2024. március 18.: a beutazás céljai közé felkerül a „Tour (Incentive Travel)”, a vállalat által finanszírozott, 10 vagy több fős utazásokhoz és találkozókhoz",
          "2025. augusztus 31.: a koreai bevándorlási hivatal az incsoni (Incheon) repülőtéren decemberig ideiglenesen külön belépési pultot nyit a külföldi üzleti utazók számára",
          "2026 (2026. március 11-i közlemény): a K-ETA Center késésekről tájékoztat a Gmail-felhasználóknak küldött üzenetek kézbesítésében, és más cím használatát kéri",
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
        note: "Az ideiglenes mentesség kezdő dátumát és a 2025 előtti meghosszabbítások dátumait itt nem tüntetjük fel. A régebbi közlemények már nem érhetők el a k-eta.go.kr oldalon, és ezeket a dátumokat egyetlen hivatalos oldalon sem lehetett ellenőrizni.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "c3-rovid-tavu-vizum",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Koreai rövid távú vízum (C-3): mikor van szükség vízumra a K-ETA helyett",
    description:
      "Elutasított K-ETA, kérelmezési tilalom, munkavállalás vagy tanulmányok: ezekben az esetekben a vízum a járható út. A C-3 rövid távú vízum kategóriái.",
    related: ["keta-elutasitas", "tartozkodas-hossza-korea", "gyakori-hibak"],
    blocks: [
      {
        p: "A K-ETA kizárólag azoknak az utazóknak szól, akik vízum nélkül léphetnek be Koreába. Számos helyzetben a K-ETA hivatalos oldalai ehelyett a Koreai Köztársaság nagykövetségén vagy konzulátusán kérelmezhető vízumra utalnak.",
      },
      { h2: "Mikor van szükség vízumra" },
      {
        ul: [
          "A K-ETA-ját elutasították: a gyakori kérdések szerint ilyenkor a legközelebbi koreai nagykövetségen vagy konzulátuson kell vízumot kérelmezni",
          "Kérelmezési tilalom hatálya alatt áll (6 hónapon belül 3 vagy több kérelem), és ezalatt utaznia kell",
          "Munkát kíván vállalni, tanulni szeretne, vagy más keresőtevékenységet folytatna",
          "Az Ön állampolgársága nem élvez vízummentességet: a K-ETA-jogosultság az útlevél adatoldalán feltüntetett állampolgárságtól függ. Ez nem vonatkozik a magyar útlevelekre, amelyek vízummentességet élveznek, ezért a K-ETA-t használják",
        ],
      },
      { h2: "Ha már rendelkezik vízummal" },
      {
        p: "Akinek érvényes koreai vízuma van, annak nincs szüksége K-ETA-ra. A hivatalos útmutatás szerint érvényes vízum esetén a tartózkodási jogállást és annak időtartamát ez a vízum határozza meg, függetlenül attól, hogy rendelkezik-e K-ETA-val is.",
      },
      { h2: "A C-3 rövid távú vízum kategóriái" },
      {
        p: "A Korea Visa Portalon a „Short Term Visit” 90 napig terjedő tartózkodásra szerepel, és a következő kategóriákra oszlik:",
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
        p: "A Visa Navigator a Short-Term General (C-3-1) kategóriát rokonlátogatásra, barátságos mérkőzésekre, rendezvényeken és találkozókon való részvételre, kulturális és művészeti célokra, általános képzésre, tanfolyamokra, vallási szertartásokra, tudományos anyaggyűjtésre és hasonló célokra szolgáló kategóriaként írja le. Keresőtevékenység és munkavállalás nem engedélyezett.",
      },
      {
        p: "Az APEC Business Travel Card birtokosai belépéskor Short-Term Business (C-3-4) jogállást kapnak, és legfeljebb 90 napig tartózkodhatnak.",
      },
      { h2: "Hogyan lehet kérelmezni" },
      {
        p: "A Visa Navigator három utat említ: kérelem a Koreai Köztársaság külföldi képviseletén, elektronikus vízumkérelem, valamint a vízumkiadási igazolás (Confirmation of Visa Issuance) iránti kérelem. Az elérhető út, a szükséges dokumentumok, a díj és az ügyintézési idő az állampolgárságtól és az illetékes nagykövetségtől vagy konzulátustól függ. A kérelem benyújtása előtt tájékozódjon náluk vagy a Visa Navigatorban.",
      },
      {
        note: "Az Immigration Contact Center a +82-1345 telefonszámon érhető el. A magyar nyelv nem szerepel a kínált nyelvek között; az angol nyelvű szolgáltatást javasoljuk, amely 9:00 és 22:00 óra között (koreai idő) érhető el.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Szükségem van K-ETA-ra, ha koreai vízumom van?", a: "Nem. A hivatalos gyakori kérdések szerint az érvényes koreai vízummal rendelkezőknek nincs szükségük K-ETA-ra." },
      { q: "Milyen dokumentumok szükségesek a C-3 vízumhoz?", a: "Ez az állampolgárságtól és az illetékes koreai nagykövetségtől vagy konzulátustól függ. Tájékozódjon náluk vagy a Korea Visa Portalon." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-elutasitas",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "Elutasított K-ETA: mi a teendő?",
    description:
      "Az elutasítás nem jelenti automatikusan, hogy nem utazhat, az online út azonban lezárul. Mi a következő lépés a gyakorlatban.",
    related: ["c3-rovid-tavu-vizum", "gyakori-hibak"],
    blocks: [
      {
        p: `A kérelmek többségéről ${DECISION} alatt döntés születik. Ha az eredmény elutasítás, a gyakorlatban nem léphet be vízum nélkül, és helyette vízumot kell kérelmeznie.`,
      },
      {
        note: "Magyar útlevéllel a K-ETA kötelező, így az elutasítás közvetlenül érinti Önt: K-ETA vagy vízum nélkül nem tud Koreába repülni.",
      },
      { h2: "Az ismételt kérelem ritkán segít" },
      {
        p: "Aki ugyanazokkal az adatokkal újra kérelmez, általában ugyanazt az eredményt kapja. Ha valamit hibásan adtak meg, például az útlevélszámot, a születési dátumot vagy az útlevéltől eltérően írt nevet, azt érdemes kijavítani. Ellenkező esetben a Koreai Köztársaság külföldi képviseletén benyújtott vízumkérelem a járható út.",
      },
      { h2: "Ne utazzon vaktában" },
      {
        p: "A légitársaságok beszállás előtt ellenőrzik az állapotot. Aki a rendszerben rögzített elutasítással érkezik a repülőtérre, azt már az utasfelvételnél visszautasítják, nem csak a határon.",
      },
      {
        note: "Az elutasítás egy adott kérelemről szóló döntés, nem végleges tilalom. A vízumkérelmet külön, a saját dokumentumai alapján bírálják el.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "atszallas-koreaban",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Átszállás Koreában: szükség van K-ETA-ra?",
    description:
      "Az, hogy átszálláskor szükség van-e K-ETA-ra, attól függ, hogy áthalad-e a belépési ellenőrzésen. A tranzitzónában való tartózkodás és az országba való belépés két különböző dolog.",
    related: ["erkezes-koreaba", "folyadekok-es-powerbankok", "repuloterek-korea"],
    blocks: [
      {
        p: "Az incsoni (Incheon) átszállás az egyik leggyakoribb oka ennek a kérdésnek, és a válasz egyetlen ponton múlik: elhagyja-e a nemzetközi tranzitzónát?",
      },
      { h2: "Ha a tranzitzónában marad" },
      {
        p: "Aki a nemzetközi tranzitzónában marad, és csatlakozó járatra száll, nem lép be Koreába. Így belépési engedélyre sincs szüksége, hiszen belépés nem történik.",
      },
      { h2: "Ha elhagyja a repülőteret" },
      {
        p: "Aki áthalad a belépési ellenőrzésen, hogy átvegye feladott poggyászát, a repülőtéren kívül szálljon meg, vagy két járat között megnézze a várost, belép az országba. Ilyenkor a K-ETA (vagy a mentességet élvező országok esetében a hatályos mentesség) a döntő, ugyanúgy, mint egy nyaralásnál.",
      },
      { h2: "Hosszú átszállásnál a helyzet bonyolultabb" },
      {
        ul: [
          "A végső célállomásig nem átcímkézett poggyász miatt be kell lépnie az országba",
          "Az éjszakai átszállás repülőtéren kívüli szállodában belépésnek minősül",
          "Az a terminálváltás, amely a belépési ellenőrzésen való ismételt áthaladással jár, belépésnek minősül",
        ],
      },
      {
        note: `Ezt a foglalás előtt tisztázza, ne az átszállási pultnál. Magyar útlevéllel, ha fennáll a lehetősége, hogy elhagyja a repülőteret, kérelmezze előre a K-ETA-t, és tartsa magánál az engedélyt: ${F.validYears} évig érvényes, így nem vész kárba.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "hatarellenorzes-erkezeskor",
    enSlug: "border-questions",
    added: ADDED,
    title: "Mi vár Önre a Koreába érkezés után",
    description:
      "A belépési ellenőrzés, a karantén és a vám három külön ellenőrzés. Aki tudja, mire kérdez rá mindegyik, tíz perc alatt jut át egy óra helyett.",
    related: ["erkezes-koreaba", "erkezesi-kartya-es-e-kapuk", "gyogyszerek-utazaskor"],
    blocks: [
      {
        p: "Az érkező utasok három ellenőrzésen haladnak át, amelyekért három különböző hatóság felel. Mindegyik másra kérdez rá, és mindegyiknek saját nyomtatványai vannak.",
      },
      { h2: "1. Belépési ellenőrzés" },
      {
        ul: [
          "Mennyi ideig és hol tartózkodik",
          "Van-e továbbutazási vagy visszautazási jegye",
          "A látogatás célja",
          "Ujjlenyomat és arckép, az érkező utasok többségénél",
        ],
      },
      {
        p: "Itt határozzák meg az engedélyezett tartózkodási időt. Az érvényes K-ETA, amely magyar útlevéllel kötelező, eljuttatja Önt ehhez a pulthoz; az eredményről nem dönt.",
      },
      { h2: "2. Karantén" },
      {
        p: `Korea ellenőrzi az érkező utasokat az állati és növényi eredetű termékek miatt. Ez nem formalitás: aki nem jelenti be őket, ${QUARANTINE_LAW} szerint legfeljebb ${QUARANTINE_MAX_FINE} összegű bírságot kockáztat.`,
      },
      { h2: "3. Vám" },
      {
        p: `Minden utas nyilatkozatot tesz a személyes tárgyairól. A ${F.customsGoodsAllowance} értékhatárt meghaladó árukat el kell vámoltatni.`,
      },
      { h2: "Mit készítsen elő a leszállás előtt" },
      {
        ul: [
          "A koreai szállás teljes címét",
          "A csatlakozó járat adatait",
          "Őszinte választ a poggyászban lévő élelmiszerekre és növényekre vonatkozó kérdésre",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Ha nem biztos abban, hogy valamit be kell-e jelenteni, jelentse be. Aki olyasmit jelent be, ami végül megengedettnek bizonyul, semmilyen szankciótól nem kell tartania.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "karanten-elelmiszer",
    enSlug: "quarantine",
    added: ADDED,
    title: "Karantén Koreában: hús, növények és a be nem jelentés bírsága",
    description: `Aki Koreába érkezéskor nem jelenti be az állati vagy növényi eredetű termékeket, legfeljebb ${QUARANTINE_MAX_FINE} összegű bírságot kockáztat.`,
    related: ["erkezes-koreaba", "gyogyszerek-utazaskor", "vamkedvezmenyek-korea"],
    blocks: [
      {
        p: "Korea az afrikai sertéspestis és más állatbetegségek miatt jelentősen szigorította a határon végzett karanténellenőrzést. A poggyászban szállított hústermékek e betegségek terjedésének egyik útját jelentik, és a szabályokat érkezéskor alkalmazzák.",
      },
      { h2: "Szankció" },
      {
        p: `Aki nem nyújt be karanténnyilatkozatot, ${QUARANTINE_LAW} szerint legfeljebb ${QUARANTINE_MAX_FINE} összegű bírsággal sújtható. A bírság magára a be nem jelentésre vonatkozik, nem csak a tiltottnak bizonyuló árukra.`,
      },
      { h2: "Mit kell bejelenteni" },
      {
        ul: [
          "Mindenféle húst és hústerméket, beleértve a füstölt, szárított vagy tartósított termékeket is",
          "Tejtermékeket és tojást",
          "Friss gyümölcsöt, zöldséget, magvakat és dióféléket",
          "Növényeket, földet és földdel szennyezett tárgyakat",
          "Élő állatokat és mindent, amit állatokkal használtak",
        ],
      },
      { h2: "Amit az utazók ártalmatlannak tartanak, pedig nem az" },
      {
        ul: [
          "Az indulási repülőtéren vásárolt felvágott vagy szárított hús",
          "A család által készített házi étel",
          "Az instant tésztás csomagokban található szárított hús",
          "A repülőgépen kapott gyümölcs",
        ],
      },
      { h2: "Az Önt védő szabály" },
      {
        p: "A bejelentés semmibe sem kerül. Ha az áru megengedett, megtarthatja; ha nem, megsemmisítik, és az ügy le van zárva. A bírság azt sújtja, aki nem tesz bejelentést, így a hallgatás soha nem a legjobb választás.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "vamkedvezmenyek-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Vámmentes keretek a Koreába való belépéskor",
    description: `Az általános keret ${F.customsGoodsAllowance}, külön keretekkel az alkoholra, a dohányra és a parfümre. A ${F.customsAgeMin} évesnél fiatalabbak nem jogosultak az alkohol- és dohánykeretre.`,
    related: ["erkezes-koreaba", "penz-es-borravalo", "adovisszaterites-korea", "dohanyzas-e-cigaretta-alkohol"],
    blocks: [
      {
        p: "A vám és a karantén két különböző dolog. A karantén azt vizsgálja, hogy az áru jelent-e egészségügyi kockázatot; a vám azt, hogy kell-e vámot fizetni. Mindkettőt érkezéskor kell bejelenteni, és az egyik ellenőrzésen való áthaladás nem jelenti a másik teljesítését.",
      },
      { h2: "A keretek" },
      {
        ul: [
          `Általános áruk: összesen ${F.customsGoodsAllowance} értékben`,
          `Alkohol: összesen legfeljebb ${F.customsAlcoholLitres} liter és ${F.customsAlcoholValue} értékben, az általános kerettől elkülönítve számítva`,
          `Dohány: ${F.customsCigarettes} szál cigaretta`,
          `Parfüm: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Korhatár" },
      {
        p: `A ${F.customsAgeMin} évesnél fiatalabb utazók, a születési év és nem a születésnap alapján számítva, nem jogosultak az alkohol- és dohánykeretre. Éppen ezen a ponton hibáznak azok a családok, amelyek a kamaszkorú gyermek keretének felhasználásával számolnak.`,
      },
      { h2: "Ha túllépi a keretet" },
      {
        p: "Jelentse be. A vámot és az adókat a kereten felüli összeg után számítják ki. A kereten felüli áruk be nem jelentése az adótól független, külön probléma, és többe kerül.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "A Korea felé vezető úton vámmentes üzletekben vásárolt áruk is beleszámítanak a keretbe. A biztonsági zónában történő vásárlás nem mentesíti őket a keret alól.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "kiutazas-es-visszateres",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Kiutazás Koreából és visszatérés ugyanazzal a K-ETA-val",
    description: `A K-ETA ${F.validYears} évig érvényes, többszöri beutazásra; nem kell minden utazás előtt újra kérelmezni. A tartózkodási időt minden beutazáskor újra meghatározzák.`,
    related: ["erkezes-koreaba", "adovisszaterites-korea", "folyadekok-es-powerbankok"],
    blocks: [
      {
        p: `A K-ETA ${F.validYears} évig érvényes, és többszöri beutazásra jogosít. A Koreából tett rövid, visszatéréssel járó kiutazások ezért nem igényelnek új kérelmet. Minden beutazást azonban külön bírálnak el, és a határrendészeti hatóság minden alkalommal meghatározza az engedélyezett tartózkodási időt.`,
      },
      {
        note: `Magyar útlevéllel ezekhez az utazásokhoz is K-ETA szükséges, és ugyanazt az engedélyt többször is használhatja, amíg érvényes. A jogosult országok hivatalos oldala szerint magyar útlevéllel a tartózkodási idő ${STAY_HUNGARY}.`,
      },
      { source: SRC_STAY },
      { h2: "Ami nem nullázódik" },
      {
        ul: [
          "Maga a vízummentesség: egy 30 napos rend az ismételt beutazásokkal sem válik tartós tartózkodássá",
          "A K-ETA érvényessége: továbbra is az eredeti dátummal jár le",
          "Az eddigi felhasználásáról szóló nyilvántartás",
        ],
      },
      { h2: "Az ismételt látogatások felkeltik a figyelmet" },
      {
        p: "A legtöbb országhoz hasonlóan Korea a vízummentes beutazást látogatási célú beutazásnak tekinti. Aki néhány napra kiutazik, és minden alkalommal visszatér, amikor az engedélyezett tartózkodási idő lejár, azt a rendszer rögzíti, és a határrendészeti hatóság érvényes K-ETA mellett is megtagadhatja a belépést.",
      },
      { h2: "Mit készítsen elő az ismételt beutazáshoz" },
      {
        ul: [
          "Továbbutazási vagy visszautazási jegyet",
          "A koreai szállás címét",
          "Annak igazolását, hogy hazatér: munka, tanulmányok, család",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "utazasi-engedelyek-osszehasonlitasa",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Milyen utazási engedélyre van szüksége? Az NZeTA, az eVisitor, a K-ETA, az ESTA és a többi összehasonlítása",
    description:
      "Hasonló nevek, nagyon eltérő szabályok. Melyik rendszer melyik úti célra vonatkozik, mennyibe kerül, és milyen hibák származnak az összekeverésükből.",
    related: ["keta-ar", "tartozkodas-hossza-korea", "hivatalos-keta-oldal"],
    blocks: [
      {
        p: "Kívülről az elektronikus utazási engedélyek felcserélhetőnek tűnnek. Nem azok. Minden ország saját rendszert működtet, saját jogosult országlistával, saját árral és saját felfogással arról, hogy mi maga a dokumentum: egyes engedélyek vízumok, mások kifejezetten nem.",
      },
      {
        p: `Ez az oldal bemutatja, mi micsoda. Dél-Korea esetében ez a K-ETA, amelynek díja ${F.fee}.`,
      },
      {
        note: "Egy szabály mindenhol érvényes: a kérelmet az illetékes kormány oldalán kell benyújtani, és egyetlen közvetítő sem tudja meggyorsítani a döntést. A hivatalos díj többszörösét felszámító oldalak ugyanazt az űrlapot töltik ki Ön helyett.",
      },
      { h2: "Dél-Korea: K-ETA" },
      {
        p: `Díja ${F.fee}, érvényessége ${F.validYears} év. Egyes állampolgárságok ${EXEMPT_UNTIL_IG} ideiglenes mentességet élveznek, Magyarország azonban nincs közöttük: magyar útlevéllel a K-ETA szükséges. Azt, hogy mennyi ideig maradhat, az állampolgárságára vonatkozó vízummentességi rend határozza meg, nem maga a K-ETA: általában ${STAY_RANGE}.`,
      },
      { h2: "Új-Zéland: NZeTA" },
      {
        p: "Előzetes engedély vízummentes útlevelek számára, nem vízum. Ára két részből áll: a kérelmezési díjból és egy külön természetvédelmi és idegenforgalmi hozzájárulásból. Ezért a teljes összegek forrásonként eltérnek.",
      },
      { h2: "Ausztrália: eVisitor vagy ETA" },
      {
        p: "Ausztrália az útlevéltől függően két rendszert alkalmaz. Az eVisitor (subclass 651) vízum, és ingyenes. Az ETA (subclass 601) a díjköteles alternatíva, amelyet a hivatalos alkalmazásban kell kérelmezni.",
      },
      { h2: "Egyesült Királyság: ETA" },
      {
        p: "Az Egyesült Királyságba, Jersey-re, Guernsey-re és a Man-szigetre tett, legfeljebb 6 hónapos látogatásokra vonatkozik. A GOV.UK szerint ára 20 £. A hivatalos szolgáltatáson keresztül kell kérelmezni.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Egyesült Államok: ESTA, Kanada: eTA" },
      {
        p: "Mindkét ország hasonló rendszert működtet a vízummentes utazók számára. Díjaikat itt nem tüntetjük fel, mivel az oldal írásakor az aktuális összegeket nem lehetett hivatalos forrásokban ellenőrizni, és egy elavult ár rosszabb, mint ha nincs ár. Ellenőrizze őket közvetlenül a hivatalos oldalakon, és csak ott.",
      },
      {
        ul: [
          "Egyesült Államok: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Hibák, amelyek valóban pénzbe kerülnek" },
      {
        ul: [
          "Azt feltételezni, hogy egy engedély több országot érintő utazásra is kiterjed. Minden úti célt külön kell megvizsgálni, beleértve azt az átszállást is, amelynél elhagyja a repülőteret.",
          "Azt feltételezni, hogy vízumról van szó. Egyes engedélyek vízumok, mások nem, és ez a különbség határozza meg, mit tehet a célországban.",
          "Azt feltételezni, hogy az ár végleges. Több rendszer kiegészítő hozzájárulást vagy a kérelmezés módjától függően eltérő összeget számít fel.",
          "Díjköteles közvetítőn keresztül kérelmezni abban a hitben, hogy így gyorsabb lesz. Ugyanarról az űrlapról és ugyanarról a döntésről van szó.",
        ],
      },
      { h2: "A saját útlevelét ellenőrizze, ne egy összefoglalót" },
      {
        p: "A jogosult országok listái változnak, és akinek két útlevele van, gyakran két különböző választ kap. A felsorolt rendszerek mindegyike kínál hivatalos ellenőrzési lehetőséget. Használja azt annak az útlevélnek az esetében, amellyel ténylegesen utazik.",
      },
    ],
  },
];
