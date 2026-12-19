import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "2027. december 31."; // = F.exemptionUntilExtended
const EXEMPT_UNTIL_I = "2027. december 31-i"; // = F.exemptionUntilExtended（-i 接尾辞つき）
const EXEMPT_UNTIL_IG = "2027. december 31-ig"; // = F.exemptionUntilExtended（-ig 接尾辞つき）
const DECISION = "72 óra"; // = F.decisionTypical
const DECISION_IN = "72 órán belül"; // = F.decisionTypical
const DECISION_BEFORE = "legalább 72 órával"; // = F.decisionTypical
const DECISION_WITH = "72 órával"; // = F.decisionTypical
const USD_APPROX = "kb. 7–8 amerikai dollár"; // = F.feeUsdApprox
const STAY_RANGE = "30–90 nap"; // = F.stayRange
const STAY_HU = "90 nap"; // = F.stayByCountry.hungary
const STAY_HU_ACC = "90 napot"; // = F.stayByCountry.hungary（tárgyrag）
const CHECKED = "2026. december 19.";

const SRC_EXTENSION = {
  label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
  url: F.exemptionExtensionNoticeUrl,
};
const SRC_LIST = {
  label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
  url: F.exemptionListUrl,
};
const SRC_STAY = {
  label: "K-ETA — Eligible countries and allowed period of stay",
  url: F.stayByCountryUrl,
};

/**
 * ハンガリー語（/hu/）。読者＝ハンガリーのパスポート保持者。
 *
 * ⚠️ ハンガリーは K-ETA 一時免除の22か国・地域に**入っていない**（韓国大使館の一覧・2026-12-19確認）。
 *    読者にとっての事実は「ハンガリー旅券なら搭乗前に K-ETA が必要」（17歳以下・65歳以上〔入国日基準〕、査証所持者を除く）。
 *    独・伊版の「いまは不要」を書き写さない。2027-12-31 の免除延長は読者には関係しない一般情報として扱う。
 * ⚠️ 滞在日数は F.stayByCountry.hungary（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体はハンガリー政府系渡航情報の丁寧な Ön 体（多くは非人称）。
 */
export const hu: LangContent = {
  code: "hu",
  htmlLang: "hu",
  label: "Magyar",
  audience: "Magyarország",
  meta: {
    title: "Magyar útlevéllel K-ETA szükséges a beszállás előtt — díj, határidők és kivételek",
    description: `Magyar útlevéllel Dél-Koreába utazva a beszállás előtt K-ETA szükséges: Magyarország nem szerepel az ideiglenes mentességet élvező országok listáján. Hivatalos díj: ${F.fee}, érvényesség: ${F.validYears} év, igénylés kizárólag a ${F.officialHost} oldalon.`,
  },
  header: {
    site: "K-ETA útmutató",
    tagline: "Dél-Korea · Elektronikus utazási engedély (K-ETA)",
    official: "Hivatalos oldal",
  },
  hero: {
    eyebrow: "Dél-Korea · Elektronikus utazási engedély · K-ETA",
    h1Before: "Magyar útlevéllel ",
    h1Highlight: "K-ETA szükséges",
    h1After: " már a beszállás előtt",
    lead: `Dél-Korea egyes országok és régiók számára ${EXEMPT_UNTIL_IG} felfüggesztette a K-ETA-kötelezettséget, Magyarország azonban nem szerepel ezen a listán. Magyar útlevéllel a beszállás előtt K-ETA-t kell szerezni, kivéve, ha a beutazás napján ${F.ketaChildMaxAge} éves vagy fiatalabb, illetve ${F.ketaSeniorMinAge} éves vagy idősebb, vagy ha vízummal utazik. Hivatalos díj: ${F.fee}; érvényesség: ${F.validYears} év.`,
    ctaPrimary: "Igénylés a hivatalos oldalon",
    ctaSecondary: "Valóban szükségem van K-ETA-ra?",
    disclaimer: "Független útmutató · nem kapcsolódik Dél-Korea kormányához · Frissítve",
    imageAlt: "Ívelt koreai palotatető, a háttérben Szöul városképével",
  },
  stats: [
    { v: "Kötelező", l: "a beszállás előtt", s: "magyar útlevél esetén" },
    { v: F.fee, l: "Hivatalos díj", s: USD_APPROX },
    { v: `${F.validYears} év`, l: "Érvényesség", s: "többszöri beutazás" },
    { v: DECISION, l: "Döntés", s: `igényelje ${DECISION_BEFORE} korábban` },
  ],
  whatIs: {
    h2: "Szükség van K-ETA-ra magyar útlevéllel? Igen vagy nem?",
    p1: `Igen. Dél-Korea a turizmus ösztönzése érdekében egyes országok és régiók számára felfüggesztette a K-ETA-kötelezettséget, és ezt a mentességet már többször meghosszabbította; a 2026. november 23-i hivatalos közlemény szerint ${EXEMPT_UNTIL_IG} érvényes. Magyarország azonban nem szerepel a Koreai Köztársaság nagykövetsége által közzétett mentességi listán. Magyar útlevéllel a beszállás előtt jóváhagyott K-ETA szükséges.`,
    p2: `Nincs szükség K-ETA-ra annak, aki a beutazás napján ${F.ketaChildMaxAge} éves vagy fiatalabb, illetve ${F.ketaSeniorMinAge} éves vagy idősebb, valamint annak, aki vízummal utazik. Az igénylés kizárólag a ${F.officialHost} oldalon vagy a hivatalos alkalmazásban nyújtható be. A döntő ellenőrzés az az értesítés, amely a hivatalos igénylés során az útlevél adatoldalának beolvasása után jelenik meg: a mentességet élvező útleveleket ott jelölik.`,
  },
  features: [
    {
      h: "Kivételek: életkor és vízum",
      p: `Nem kell K-ETA annak, aki a beutazás napján ${F.ketaChildMaxAge} éves vagy fiatalabb, illetve ${F.ketaSeniorMinAge} éves vagy idősebb, sem annak, aki vízummal lép be. Ők érkezési kártyát töltenek ki (elektronikus formában is elérhető).`,
    },
    {
      h: "A K-ETA nem határozza meg a tartózkodás hosszát",
      p: `Csak a beszállást engedélyezi. A tartózkodás időtartamát az adott állampolgárságra vonatkozó vízummentességi szabály határozza meg (általában ${STAY_RANGE}; magyar útlevél esetén ${STAY_HU}); a beléptetésről a határellenőrzés dönt.`,
    },
    {
      h: "Csak a hivatalos csatornák hitelesek",
      p: `Az igénylés kizárólag a ${F.officialHost} oldalon és a hivatalos alkalmazásban nyújtható be. A hivatalos díj ${F.fee}. Az ennél jóval magasabb összeget felszámító oldalak közvetítők.`,
    },
  ],
  eligibility: {
    h2: "Mi a teendő most",
    lead: `A válasz az útlevéltől, a beutazás napján betöltött életkortól és a beutazás módjától függ. A Koreai Köztársaság nagykövetsége közzétette azoknak az országoknak és régióknak a listáját, amelyek ${EXEMPT_UNTIL_IG} mentességet élveznek; Magyarország nem szerepel rajta. A végleges megerősítést az az értesítés adja, amely a hivatalos igénylésben (weboldalon vagy alkalmazásban) az útlevél beolvasása után jelenik meg.`,
    th: ["Az Ön helyzete", "Szükséges K-ETA?", "Teendő", "Költség"],
    rows: [
      [
        "Magyar útlevél, vízum nélküli beutazás",
        "Igen",
        `Igénylés a ${F.officialHost} oldalon vagy a hivatalos alkalmazásban, ${DECISION_BEFORE} az indulás előtt`,
        F.fee,
      ],
      [
        `Magyar útlevél, a beutazás napján ${F.ketaChildMaxAge} éves vagy fiatalabb, illetve ${F.ketaSeniorMinAge} éves vagy idősebb`,
        "Nem",
        "Érkezési kártya kitöltése (elektronikusan is); önkéntes igénylés lehetséges",
        "0 igénylés nélkül",
      ],
      [
        `Mentességet élvező ország útlevele (például Németország), beutazás ${EXEMPT_UNTIL_IG}`,
        "Nem",
        "Igénylés nélkül is utazhat; önkéntes igénylés lehetséges",
        "0 igénylés nélkül",
      ],
      ["Vízummentesség nélküli útlevél vagy vízummal történő utazás", "Nem alkalmazandó", "Vízum szükséges, nem K-ETA", "a vízum szerint"],
    ],
    note: `A mentességet élvező 22 ország és régió listáját a Koreai Köztársaság nagykövetsége tette közzé, és Magyarország nem szerepel rajta. A gyakran említett 67-es szám a hivatalos GYIK szerint azoknak a vízummentes országoknak és régióknak a száma, amelyekre a K-ETA vonatkozik, nem pedig a mentességet élvező országoké. A meghosszabbításról szóló hivatalos közlemény nem sorolja fel az országokat: a mentességet élvezők az útlevél adatoldalának beolvasása után értesítést kapnak a ${F.officialHost} oldalon történő igénylés során. Ellenőrizve: ${CHECKED}`,
  },
  steps: {
    h2: "Az eljárás menete",
    items: [
      {
        h: "Ellenőrizze, hogy szükséges-e az igénylés",
        p: `Magyar útlevéllel szükséges, az életkoron és vízumon alapuló kivételektől eltekintve. Ha a ${F.officialHost} oldalon vagy a hivatalos alkalmazásban megkezdi az igénylést és beolvassa az útlevél adatoldalát, az értesítés megmutatja, vonatkozik-e mentesség az útlevélre.`,
      },
      {
        h: "Használja a hivatalos weboldalt vagy a hivatalos alkalmazást",
        p: `Hiteles csatorna kizárólag a ${F.officialHost} oldal és a hivatalos alkalmazás. A hivatalos díj ${F.fee}; a magasabb árak az űrlapkitöltésért felszámított szolgáltatási díjat is tartalmazzák.`,
      },
      {
        h: "Töltse fel a fényképet és fizessen",
        p: "Adja meg az útlevéladatokat, töltse fel arcképét és az utazás adatait, majd fizessen bankkártyával. Minden adatnak pontosan egyeznie kell az útlevéllel.",
      },
      {
        h: "Csak a döntés kézhezvétele után induljon",
        p: `Az elbírálás általában ${DECISION_IN} megtörténik, garancia nélkül. Ne hagyja az igénylést az indulás napjára; a jóváhagyás ráadásul nem garantálja a beléptetést.`,
      },
    ],
    cta: `Tovább a ${F.officialHost} oldalra`,
  },
  rules: {
    h2: "Mi megengedett és mi nem",
    allowedH: "Megengedett",
    allowed: [
      "Turizmus, valamint családtagok és barátok meglátogatása",
      "Rövid üzleti utak, például tárgyalások és konferenciák",
      "Többszöri beutazás az érvényességi időn belül",
      "A K-ETA birtokosainak nem kell érkezési kártyát kitölteniük",
    ],
    deniedH: "Nem megengedett",
    denied: [
      "Kereső tevékenység Dél-Koreában",
      "A vízummentességi szabály által engedélyezett időtartamot meghaladó tartózkodás",
      "A K-ETA használata vízum helyett (vízummentesség hiányában továbbra is vízum szükséges)",
      "Igénylés nem hivatalos oldalakon azért, mert gyorsabbnak tűnnek",
    ],
  },
  border: {
    h2: "Érkezés után",
    p: "Ugyanazzal az útlevéllel utazzon, amelyet az igénylésben megadott: az engedély elektronikusan ehhez az okmányhoz kapcsolódik, semmit sem kell kinyomtatni. A tartózkodás időtartamát a vízummentességi szabály határozza meg; erről a határellenőrzés dönt, és a jóváhagyott K-ETA nem garantálja a beléptetést. A K-ETA birtokosainak nem kell érkezési kártyát kitölteniük; akinek nincs K-ETA-ja (például életkor miatti kivétel vagy vízummal történő utazás esetén), az kitölti, elektronikus formában is.",
  },
  faq: {
    h2: "Gyakori kérdések",
    items: [
      {
        q: "Szükségem van K-ETA-ra magyar útlevéllel?",
        a: `Igen. Magyar útlevéllel a beszállás előtt K-ETA szükséges, kivéve, ha a beutazás napján ${F.ketaChildMaxAge} éves vagy fiatalabb, illetve ${F.ketaSeniorMinAge} éves vagy idősebb, vagy ha vízummal utazik. Magyarország nem szerepel a Koreai Köztársaság nagykövetsége által közzétett mentességi listán; a döntő ellenőrzés az az értesítés, amely a ${F.officialHost} oldalon, a hivatalos igénylésben az útlevél beolvasása után jelenik meg.`,
      },
      {
        q: `Vonatkozik Magyarországra a ${EXEMPT_UNTIL_IG} meghosszabbított mentesség?`,
        a: "Nem. A meghosszabbítás csak azokra az országokra és régiókra vonatkozik, amelyek már eddig is mentességet élveztek, és Magyarország nem tartozik közéjük. Esetleges változással csak akkor számoljon, ha azt hivatalos közlemény tartalmazza.",
      },
      {
        q: "Mennyivel korábban kell benyújtani az igénylést?",
        a: `Amint az utazás biztos, de legkésőbb ${DECISION_WITH} az indulás előtt. A döntés általában ezen a határidőn belül megszületik, garancia nélkül, és gyorsított eljárás nem létezik.`,
      },
      {
        q: "Mennyibe kerül a K-ETA?",
        a: `A hivatalos díj ${F.fee} (${USD_APPROX}), amelyet az igényléskor bankkártyával kell megfizetni. A jóval magasabb árak közvetítőktől származnak.`,
      },
      {
        q: "Meddig érvényes?",
        a: `A kiállítástól számított ${F.validYears} évig, illetve az útlevél lejártáig, ha az korábbi. Ezen időszak alatt többszöri beutazás lehetséges.`,
      },
      {
        q: "Mennyi ideig tartózkodhatok?",
        a: `Ezt nem a K-ETA határozza meg, hanem az adott állampolgárságra vonatkozó vízummentességi szabály (általában ${STAY_RANGE}; magyar útlevél esetén a hivatalos oldal ${STAY_HU_ACC} tüntet fel). A tényleges tartózkodási időt a határellenőrzés állapítja meg.`,
      },
      {
        q: "A K-ETA vízum?",
        a: "Nem. Előzetes engedélyről van szó azok számára, akik egyébként is vízum nélkül léphetnek be. Vízummentesség hiányában vízum szükséges.",
      },
    ],
  },
  cta: {
    h2: "Igényelje a hivatalos oldalon",
    p: `Hiteles csatorna kizárólag a ${F.officialHost} oldal és a hivatalos alkalmazás. Ez az útmutató független, és nem fogad be igényléseket.`,
    button: `A ${F.officialHost} megnyitása`,
  },
  footer: {
    disclaimer: `Független útmutató. Semmilyen kapcsolatban nem áll Dél-Korea kormányával, a bevándorlási hatóságokkal vagy a ${F.officialHost} oldallal. Igényléseket nem fogadunk: az igénylést kizárólag a hivatalos csatornákon keresztül lehet benyújtani.`,
  },
  ui: {
    updated: "Frissítve",
    backToTop: "Vissza az oldal tetejére",
    languages: "Nyelv",
    articles: "További témák",
    readMore: "Tovább olvasom",
    updatedLabel: "2026. december 19.",
  },
  pages: [
    {
      slug: "keta-ar",
      title: "Mennyibe kerül a K-ETA, és hol kell fizetni?",
      description:
        "A hivatalos díj, ki köteles megfizetni magyar útlevéllel, és miért számítanak fel egyes oldalak jóval magasabb összeget.",
      blocks: [
        { h2: "A díj előtt: kötelező az igénylés?" },
        {
          p: `Magyar útlevéllel igen: Magyarország nem szerepel a mentességi listán, ezért a K-ETA és a díj is kötelező, kivéve azokat, akik a beutazás napján ${F.ketaChildMaxAge} évesek vagy fiatalabbak, illetve ${F.ketaSeniorMinAge} évesek vagy idősebbek, valamint a vízummal utazókat. Először ezt a kérdést tisztázza, és csak utána foglalkozzon a díjjal.`,
        },
        { h2: "A hivatalos díj" },
        {
          p: `A díj ${F.fee} (${USD_APPROX}). Ez a koreai hatóságoknak fizetett összeg. További kötelező költség nincs.`,
        },
        { h2: "Miért jelennek meg magasabb árak az interneten" },
        {
          p: `Azok az oldalak, amelyek jóval többet kérnek a ${F.fee} összegnél, általában közvetítők, amelyek az űrlap kitöltéséért számítanak fel díjat. Ettől az elbírálás nem lesz gyorsabb, és a jóváhagyás sem valószínűbb.`,
        },
        {
          ul: [
            `Hivatalos oldal: ${F.officialHost}`,
            "Fizetős gyorsított eljárás hivatalosan nem létezik",
            "A díjat minden kiállított K-ETA után egyszer kell megfizetni, és nem visszatéríthető",
          ],
        },
        {
          note: "A legdrágább hiba nem a rossz szolgáltató kiválasztása, hanem a közvetítőnek történő fizetés, illetve az, ha valaki K-ETA nélkül utazik, amikor az kötelező. Először ellenőrizze, majd a hivatalos oldalon fizessen.",
        },
      ],
    },
    {
      slug: "keta-dokumentumok",
      title: "Mi szükséges a K-ETA igényléséhez",
      description: "A ténylegesen kért adatok és a fényképpel szembeni követelmények.",
      blocks: [
        { h2: "Mi szükséges" },
        {
          ul: [
            "Érvényes útlevél (az útlevélszámot és a lejárati dátumot kell megadni)",
            "Digitális arckép (az igénylésben kell feltölteni)",
            "Elérhető e-mail-cím",
            "Szállás Koreában (név és cím)",
            "Fizetőeszköz (bankkártya)",
          ],
        },
        { h2: "A fényképpel szembeni követelmények" },
        {
          p: "A fényképnek frissnek, szemből készültnek és egyszínű hátterűnek kell lennie. A hivatalos GYIK szerint: színes, JPG formátumú, legfeljebb 20 MB, kalap, kendő és napszemüveg nélkül, szemből (az arc a kép kb. 75%-át tölti ki), nyitott, az objektívre néző szemmel. A legbiztosabb választás egy fehér fal és egyenletes megvilágítás.",
        },
        { h2: "Ha a szállás még nem végleges" },
        {
          p: "Adja meg a tervezett szállást. A későbbi változtatás nem érvényteleníti a már kiállított K-ETA-t. A lényeg, hogy a mezőt ne hagyja üresen, és ne adjon meg kitalált címet.",
        },
        {
          note: "A nevet pontosan úgy adja meg, ahogyan az útlevélben szerepel. Eltérés esetén előfordulhat, hogy a légitársaság az utasfelvételnél nem találja az engedélyt.",
        },
      ],
    },
    {
      slug: "keta-elbiralasi-ido",
      title: "Mennyi ideig tart a K-ETA elbírálása?",
      description:
        "Mit jelent a gyakorlatban az „általában 72 órán belül”, mi lassítja az elbírálást, és miért nincs gyorsított változat.",
      blocks: [
        { h2: "A hivatalos adat" },
        {
          p: `A hivatalos tájékoztatás szerint a döntés általában ${DECISION_IN} megszületik. Ez tájékoztató jellegű adat, nem kötelezettségvállalás. Nagyobb forgalmú időszakokban tovább tarthat.`,
        },
        { h2: "Mi lassítja az elbírálást" },
        {
          ul: [
            "Az útlevéllel nem egyező adatok",
            "Nem megfelelő fénykép, amelyet újra fel kell tölteni",
            "Korábbi beléptetés megtagadása vagy az engedélyezett tartózkodási idő túllépése",
            "Az igénylések számának növekedése szünidők és ünnepek előtt",
          ],
        },
        { h2: "Fizetős gyorsított eljárás nem létezik" },
        {
          p: "A hatóságok nem kínálnak gyorsított elbírálást. Aki ilyet hirdet, legfeljebb a saját űrlapkitöltését gyorsítja, az elbírálás sorrendjén azonban nem változtat.",
        },
        {
          note: `Ne az indulás előtti napon nyújtsa be az igénylést. Magyar útlevéllel a megfelelő időpont közvetlenül az utazás véglegesítése után van, de legkésőbb ${DECISION_WITH} az indulás előtt.`,
        },
      ],
    },
    {
      slug: "keta-ervenyesseg",
      title: "A K-ETA érvényessége, és mi történik új útlevél esetén",
      description:
        "Meddig használható a kiállított K-ETA, miért veszti érvényét új útlevéllel, és miben különbözik a tartózkodás hosszától.",
      blocks: [
        { h2: "Érvényességi idő" },
        {
          p: `A K-ETA a kiállítástól számított ${F.validYears} évig használható, és ezen idő alatt többszöri beutazást tesz lehetővé. Ha az útlevél korábban lejár, vele együtt a K-ETA is megszűnik.`,
        },
        { h2: "Új útlevél, új K-ETA" },
        {
          p: "Az engedély az útlevélszámhoz kötődik. Az útlevél cseréje, elvesztése vagy új útlevél kiállítása után az eredeti K-ETA már nem használható, és az új útlevéllel új igénylést kell benyújtani. Ezt a pontot könnyű figyelmen kívül hagyni.",
        },
        { h2: "Az érvényesség nem a tartózkodás hossza" },
        {
          p: `A kettőt gyakran összekeverik. A ${F.validYears} év azt jelzi, meddig használható az engedély, nem pedig azt, hogy egy-egy beutazás alkalmával mennyi ideig tartózkodhat. Ezt a vízummentességi szabály határozza meg, általában ${STAY_RANGE}.`,
        },
        {
          note: "A ténylegesen engedélyezett napok számát a határellenőrzés állapítja meg érkezéskor.",
        },
      ],
    },
    {
      slug: "keta-allapot",
      title: "A K-ETA állapotának ellenőrzése — ha nem érkezik e-mail",
      description:
        "Hogyan ellenőrizhető az igénylés állapota, és hol ne adja meg soha az útlevélszámát.",
      blocks: [
        { h2: "A döntésről e-mailben kap értesítést" },
        {
          p: "Az elbírálás befejezése után értesítést küldenek. A K-ETA elektronikusan kapcsolódik az útlevélhez, nem szükséges kinyomtatni. Egy képernyőkép azonban hasznos lehet.",
        },
        { h2: "Ha nem érkezik e-mail" },
        {
          ul: [
            "Először ellenőrizze a levélszemét- és a reklámmappát",
            "Ellenőrizze, hogy a megadott címben nincs-e elírás",
            `Kérdezze le az állapotot az igénylési számmal a ${F.officialHost} oldalon`,
          ],
        },
        { h2: "Útlevélszámát csak a hivatalos oldalon adja meg" },
        {
          p: `Az egyetlen hely, ahol útlevélszámát megadhatja, a ${F.officialHost}. A fizetős „állapot-ellenőrzést” kínáló harmadik felek szükségtelenek, és útlevéladatokat gyűjtenek.`,
        },
        {
          note: "Az utasfelvételnél a légitársaság közvetlenül a koreai rendszerben ellenőrzi az állapotot. A kinyomtatott példány hiánya ezért semmilyen hátrányt nem jelent.",
        },
      ],
    },
    {
      slug: "keta-kerdesek",
      title: "K-ETA: gyakori kérdések",
      description: "Tömör válaszok a magyar útlevéllel utazók leggyakoribb kérdéseire.",
      checked: CHECKED,
      blocks: [
        { h2: "Szükségem van K-ETA-ra, vagy nem?" },
        {
          p: `Magyar útlevéllel igen, mégpedig a beszállás előtt. Dél-Korea ${EXEMPT_UNTIL_IG} meghosszabbította az ideiglenes mentességet azon országok és régiók számára, amelyek már eddig is élvezték (2026. november 23-i közlemény; a mentességet korábban is meghosszabbították), Magyarország azonban nem szerepel a Koreai Köztársaság nagykövetsége által közzétett mentességi listán. Nincs szükség K-ETA-ra annak, aki a beutazás napján ${F.ketaChildMaxAge} éves vagy fiatalabb, illetve ${F.ketaSeniorMinAge} éves vagy idősebb, sem annak, aki vízummal utazik. A végleges megerősítést az az értesítés adja, amely a hivatalos igénylésben az útlevél beolvasása után jelenik meg.`,
        },
        { source: SRC_EXTENSION },
        { source: SRC_LIST },
        { h2: "A K-ETA vízum?" },
        {
          p: "Nem. Elektronikus előzetes engedélyről van szó. A beléptetésről az engedély birtokában is a határellenőrzés dönt.",
        },
        { h2: "Mennyi ideig tartózkodhatok?" },
        {
          p: `Ezt a vízummentességi szabály határozza meg, általában ${STAY_RANGE}; magyar útlevél esetén a hivatalos oldal ${STAY_HU_ACC} tüntet fel. Maga a K-ETA ezt az időtartamot nem állapítja meg.`,
        },
        { source: SRC_STAY },
        { h2: "Szükséges átszálláskor?" },
        {
          p: "Ha nem lép be az országba és nem hagyja el a tranzitterületet, általában nem. Aki elhagyja a repülőteret, belép az országba, ezért rá a beutazási feltételek vonatkoznak.",
        },
        { h2: "Dolgozhatok?" },
        {
          p: "Nem. Turizmus, látogatás és rövid üzleti utak megengedettek, kereső tevékenység nem.",
        },
      ],
    },
    {
      slug: "rolunk",
      title: "Rólunk és a weboldalról",
      description: "Ki üzemelteti ezt a dél-koreai K-ETA-ról szóló független útmutatót.",
      blocks: [
        { h2: "Üzemeltető" },
        {
          p: "Ez egy független útmutató Dél-Korea elektronikus utazási engedélyéről (K-ETA). Nem vagyunk hatóság, és semmilyen kapcsolatban nem állunk Dél-Korea kormányával vagy a bevándorlási hatóságokkal. Üzemeltető: MediaX Co., Ltd. (Japán). Kapcsolat: webmaster@mediax.biz",
        },
        { h2: "Amit nem végzünk" },
        {
          ul: [
            "Nem fogadunk be igényléseket.",
            "Nem számítunk fel igénylési díjat.",
            "Nem nyújtunk jogi vagy bevándorlási tanácsadást.",
          ],
        },
        { h2: "Az információk pontosságáról" },
        {
          p: "Minden információ a megjelölt időpontban érvényes hivatalos forrásokon alapul. A szabályok változnak; mindig a hivatalos oldal az irányadó. A hibákra vonatkozó jelzéseket szívesen fogadjuk, és kijavítjuk őket.",
        },
      ],
    },
    {
      slug: "adatvedelem",
      title: "Adatvédelmi tájékoztató",
      description: "Milyen adatokat kezel ez a weboldal, milyen célból, és milyen jogok illetik meg Önt.",
      blocks: [
        { h2: "Összefoglalás" },
        {
          p: "Ez a weboldal statikus tájékoztató oldalakból áll. Nincs regisztráció, nem értékesít semmit, és nem gyűjt útlevéladatokat. Személyes adatokat csak a technikailag szükséges mértékben kezelünk.",
        },
        { h2: "Szervernaplók" },
        {
          p: "A weboldal a Cloudflare Pages szolgáltatáson keresztül működik. Látogatáskor rögzítésre kerül az IP-cím, a dátum és az időpont, a lekért cím és a böngésző adatai a stabil működés és a támadások elleni védelem érdekében.",
        },
        { h2: "Sütik és statisztika" },
        {
          p: "Nem használunk reklámcélú sütiket és harmadik felektől származó követőszkripteket. Ha a jövőben látogatottságmérést vezetnénk be, azt előbb ebben a részben ismertetjük.",
        },
        { h2: "Külső hivatkozások" },
        {
          p: "Az oldalak hivatalos weboldalakra hivatkoznak, amelyekre a saját adatvédelmi tájékoztatójuk vonatkozik.",
        },
        { h2: "Kapcsolat" },
        { p: "Adatvédelemmel kapcsolatos kérdések: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "felhasznalasi-feltetelek",
      title: "Felhasználási feltételek",
      description: "A weboldalon található információk felhasználásának feltételei.",
      blocks: [
        { h2: "Cél" },
        {
          p: "A tartalom a dél-koreai K-ETA-val kapcsolatos általános tájékoztatást szolgálja. Nem minősül jogi vagy bevándorlási tanácsadásnak, és nem hoz létre szerződéses jogviszonyt.",
        },
        { h2: "Igénylések intézése nélkül" },
        {
          p: "Nem vagyunk közvetítő és nem vagyunk hatóság. Az igénylések kizárólag a hivatalos csatornákon nyújthatók be; nem fogadunk be űrlapokat, díjakat vagy útlevéladatokat.",
        },
        { h2: "Felelősség" },
        {
          p: "Törekszünk arra, hogy az információk naprakészek és helyesek legyenek, teljességüket és hibátlanságukat azonban nem tudjuk garantálni. A felhasználásukból eredő károkért csak szándékosság vagy súlyos gondatlanság esetén felelünk.",
        },
        { h2: "Szerzői jog" },
        {
          p: "A szövegek és a grafikai elemek szerzői jogi védelem alatt állnak. Engedély nélküli teljes átvételük nem megengedett; a forrás megjelölésével és hivatkozással ellátott rövid idézeteket szívesen vesszük.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "keta-mentesseg-2027",
      title: `A K-ETA-mentességet ${EXEMPT_UNTIL_IG} meghosszabbították — miért nem vonatkozik a magyar útlevelekre`,
      description:
        "Honnan ered a mentesség, meddig érvényes, miért nem tartozik bele Magyarország, és mit jelent ez a magyar útlevéllel utazók számára.",
      checked: CHECKED,
      blocks: [
        {
          p: `Dél-Korea egyes országok és régiók számára felfüggesztette a K-ETA-kötelezettséget. A 2026. november 23-i hivatalos közlemény szerint a felfüggesztést további egy évvel, 2027. január 1-jétől ${EXEMPT_UNTIL_IG} (koreai idő szerint) meghosszabbították azon országok és régiók számára, amelyek már eddig is mentességet élveztek. Magyarország nem tartozik közéjük: magyar útlevéllel a K-ETA az indulás előtt továbbra is kötelező.`,
        },
        { source: SRC_EXTENSION },
        { h2: "Miért létezik a mentesség" },
        {
          p: "Azzal a céllal vezették be, hogy több látogatót vonzzon, és azóta már többször meghosszabbították. Ideiglenes intézkedésről van szó: magát a rendszert nem szüntették meg.",
        },
        { h2: "Magyarország nem szerepel a mentességi listán" },
        {
          p: "A meghosszabbításról szóló közlemény a jelenleg mentességet élvező országokra és régiókra vonatkozik, de nem sorolja fel őket. A Koreai Köztársaság nagykövetsége által közzétett lista 22 tételt tartalmaz: Ausztrália, Ausztria, Belgium, Dánia, az Egyesült Királyság, az Egyesült Államok (Guammal együtt), Finnország, Franciaország, Hollandia, Hongkong, Japán, Kanada, Lengyelország, Makaó, Németország, Norvégia, Olaszország, Spanyolország, Svédország, Szingapúr, Tajvan és Új-Zéland. Magyarország nem szerepel rajta. A gyakran említett 67-es szám azoknak a vízummentes országoknak és régióknak a száma, amelyekre a K-ETA vonatkozik, nem pedig a mentességet élvező országoké.",
        },
        { source: SRC_LIST },
        {
          note: `A döntő ellenőrzés az az értesítés, amely a ${F.officialHost} oldalon az útlevél adatoldalának beolvasása után jelenik meg: ha az útlevélre mentesség vonatkozik, azt ekkor jelzik.`,
        },
        { h2: "Mit jelent ez a magyar útlevéllel utazók számára" },
        {
          ul: [
            "Vízum nélküli beutazás: a beszállás előtt jóváhagyott K-ETA szükséges",
            `Kivételek: a beutazás napján ${F.ketaChildMaxAge} éves vagy fiatalabb, illetve ${F.ketaSeniorMinAge} éves vagy idősebb személyek, valamint a vízummal utazók`,
            `A ${EXEMPT_UNTIL_I} határidő a magyar útlevelek helyzetén nem változtat`,
          ],
        },
        {
          note: `A lista esetleges változásával csak akkor számoljon, ha azt hivatalos közlemény tartalmazza. Ne támaszkodjon régebbi blogbejegyzésekre; röviddel az indulás előtt ellenőrizze a helyzetet a ${F.officialHost} oldalon.`,
        },
        { h2: "Ha mentességet élvező ország útlevelével utazik" },
        {
          p: `A mentességet élvező országok útlevelének birtokosai önkéntesen is igényelhetnek K-ETA-t. Ennek előnye, hogy nem kell érkezési kártyát kitölteniük; a ${F.fee} díjat azonban ebben az esetben is felszámítják, és az nem visszatéríthető. A már kiállított K-ETA-k lejáratukig érvényesek maradnak.`,
        },
      ],
    },
    {
      slug: "keta-igenyles",
      title: "A K-ETA igénylése: lépések és gyakori hibák",
      description: `Hivatalos csatornák, ${F.fee} díj, az elbírálás ideje és azok a hibák, amelyek ténylegesen akadályozzák az igénylést.`,
      blocks: [
        {
          p: `Magyar útlevéllel az igénylés kötelező, és kizárólag a ${F.officialHost} oldalon vagy a hivatalos alkalmazásban nyújtható be. A hivatalos díj ${F.fee} (${USD_APPROX}), a döntés pedig általában ${DECISION_IN} megszületik.`,
        },
        { h2: "Mit készítsen elő" },
        {
          ul: [
            "Érvényes útlevél",
            "A követelményeknek megfelelő arckép",
            "A szállás és az utazás tervezett időpontjai",
            "Bankkártya az online fizetéshez",
          ],
        },
        { h2: "Gyakori hibák" },
        {
          ul: [
            "A név másképp szerepel, mint az útlevélben",
            "A fénykép nem felel meg a követelményeknek, ezért elutasítják",
            "A közvetítő oldalát összetévesztik a hivatalossal, és szolgáltatási díjat fizetnek",
            "Az igénylést csak egy-két nappal az indulás előtt nyújtják be: kézi elbírálás esetén a határidő szorossá válik",
          ],
        },
        {
          note: `A hivatalos cím: ${F.officialHost}. A találati listában a közvetítők hirdetései gyakran előrébb jelennek meg: mielőtt személyes adatokat adna meg, ellenőrizze a címet.`,
        },
        { h2: "A jóváhagyás után" },
        {
          p: "Az engedély elektronikusan kapcsolódik az útlevélhez, nem szükséges kinyomtatni. Ugyanazzal az útlevéllel utazzon; útlevélcsere után új igénylés szükséges.",
        },
      ],
    },
    {
      slug: "tartozkodas-hossza-korea",
      title: "Mennyi ideig lehet Dél-Koreában tartózkodni — nem a K-ETA dönt róla",
      description:
        "A tartózkodás hosszát a vízummentességi szabály határozza meg, nem a K-ETA. Hogyan függ össze a kettő, és miért fontos megkülönböztetni őket.",
      blocks: [
        {
          p: "Sok összefoglaló azt írja: „K-ETA-val 90 nap”. Ez két dolgot kever össze. A K-ETA a beszállásra jogosító előzetes engedély; a tartózkodás hosszát az adott állampolgárságra vonatkozó vízummentességi szabály határozza meg.",
        },
        { h2: "A különbség" },
        {
          ul: [
            `A K-ETA érvényessége: ${F.validYears} év, többszöri beutazás`,
            `Egy tartózkodás engedélyezett hossza: a vízummentességi szabály szerint, általában ${STAY_RANGE}; magyar útlevél esetén a hivatalos oldal ${STAY_HU_ACC} tüntet fel`,
            "A ténylegesen engedélyezett időtartam: érkezéskor a határellenőrzés állapítja meg",
          ],
        },
        { source: SRC_STAY },
        { h2: "Miért kell megkülönböztetni őket" },
        {
          p: "Mert a vízummentességi szabályokat az egyes államok határozzák meg és módosítják. Aki azért tervez hosszú utat, mert „valaki 90 napig maradhatott”, a kockázatot maga viseli. Foglalás előtt ellenőrizze, mi vonatkozik az Ön útlevelére.",
        },
        {
          note: "A jóváhagyott K-ETA nem garantálja a beléptetést. Érkezéskor továbbra is kérhetik a visszaútra szóló jegyet, a szállás igazolását és az utazás céljának megjelölését.",
        },
      ],
    },
  ],
};
