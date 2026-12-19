import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31. prosince 2027"; // = F.exemptionUntilExtended
const DECISION = "72 hodin"; // = F.decisionTypical
const USD_APPROX = "přibližně 7–8 amerických dolarů"; // = F.feeUsdApprox
const STAY_RANGE = "30 až 90 dní"; // = F.stayRange
const STAY_CZ = "90 dní"; // = F.stayByCountry.czechia
const CHECKED = "19. prosince 2026";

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
 * チェコ語（/cs/）。読者＝チェコのパスポート保持者。
 *
 * ⚠️ チェコは K-ETA 一時免除の22か国・地域に**入っていない**（韓国大使館の一覧・2026-12-19確認）。
 *    読者にとっての事実は「チェコ旅券なら搭乗前に K-ETA が必要」（17歳以下・65歳以上〔入国日基準〕、査証所持者を除く）。
 *    独・伊版の「いまは不要」を書き写さない。2027-12-31 の免除延長は読者には関係しない一般情報として扱う。
 * ⚠️ 滞在日数は F.stayByCountry.czechia（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体はチェコ政府系渡航情報の丁寧な vykání。
 */
export const cs: LangContent = {
  code: "cs",
  htmlLang: "cs",
  label: "Čeština",
  audience: "Česko",
  meta: {
    title: "S českým pasem potřebujete K-ETA před odletem — poplatek, lhůty a výjimky",
    description: `S českým pasem potřebujete před odletem do Jižní Koreje K-ETA: Česko není na seznamu zemí s dočasnou výjimkou. Úřední poplatek ${F.fee}, platnost ${F.validYears} roky, žádost pouze na ${F.officialHost}.`,
  },
  header: {
    site: "Průvodce K-ETA",
    tagline: "Jižní Korea · Elektronické cestovní povolení (K-ETA)",
    official: "Oficiální stránky",
  },
  hero: {
    eyebrow: "Jižní Korea · Elektronické cestovní povolení · K-ETA",
    h1Before: "S českým pasem ",
    h1Highlight: "potřebujete K-ETA",
    h1After: " ještě před odletem",
    lead: `Jižní Korea dočasně pozastavila povinnost K-ETA pro některé země a regiony do ${EXEMPT_UNTIL}, Česko však na tomto seznamu není. S českým pasem je nutné získat K-ETA před nástupem do letadla, pokud vám v den vstupu není ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, nebo pokud necestujete na vízum. Úřední poplatek: ${F.fee}; platnost: ${F.validYears} roky.`,
    ctaPrimary: "Požádat na oficiálních stránkách",
    ctaSecondary: "Potřebuji K-ETA opravdu?",
    disclaimer: "Nezávislý průvodce · bez vazby na vládu Jižní Koreje · Aktualizováno",
    imageAlt: "Zahnutá střecha korejského paláce s panoramatem Soulu v pozadí",
  },
  stats: [
    { v: "Povinná", l: "před odletem", s: "pro české pasy" },
    { v: F.fee, l: "Úřední poplatek", s: USD_APPROX },
    { v: `${F.validYears} roky`, l: "Platnost", s: "opakované vstupy" },
    { v: DECISION, l: "Rozhodnutí", s: `žádejte nejméně ${DECISION} předem` },
  ],
  whatIs: {
    h2: "Potřebuji s českým pasem K-ETA? Ano, nebo ne?",
    p1: `Ano. Jižní Korea v rámci podpory cestovního ruchu pozastavila povinnost K-ETA pro některé země a regiony a tato výjimka byla prodloužena již vícekrát; podle oficiálního oznámení z 23. listopadu 2026 platí do ${EXEMPT_UNTIL}. Česko však není na seznamu zemí s výjimkou, který zveřejnilo velvyslanectví Korejské republiky. S českým pasem potřebujete před nástupem do letadla schválenou K-ETA.`,
    p2: `K-ETA nepotřebují osoby, kterým je v den vstupu ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, ani osoby cestující na vízum. Žádost se podává pouze na ${F.officialHost} nebo v oficiální aplikaci. Rozhodující kontrolou je upozornění, které se v oficiální žádosti zobrazí po naskenování datové stránky pasu: pasy s výjimkou jsou zde označeny.`,
  },
  features: [
    {
      h: "Výjimky: věk a vízum",
      p: `K-ETA se nevyžaduje od osob, kterým je v den vstupu ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, ani od osob vstupujících na vízum. Tyto osoby vyplňují příletovou kartu (k dispozici i v elektronické podobě).`,
    },
    {
      h: "K-ETA neurčuje délku pobytu",
      p: `Povoluje pouze nástup do letadla. Délka pobytu se řídí bezvízovým režimem pro danou státní příslušnost (obvykle ${STAY_RANGE}; pro české pasy ${STAY_CZ}); o vstupu rozhoduje hraniční kontrola.`,
    },
    {
      h: "Pravé jsou jen oficiální kanály",
      p: `Žádost se podává výhradně na ${F.officialHost} a v oficiální aplikaci. Úřední poplatek činí ${F.fee}. Stránky, které účtují výrazně vyšší částky, jsou zprostředkovatelé.`,
    },
  ],
  eligibility: {
    h2: "Co dělat nyní",
    lead: `Odpověď závisí na pasu, na věku v den vstupu a na způsobu vstupu. Velvyslanectví Korejské republiky zveřejnilo seznam zemí a regionů s výjimkou do ${EXEMPT_UNTIL}; Česko na něm není. Definitivním potvrzením je upozornění, které se zobrazí v oficiální žádosti (na webu nebo v aplikaci) po naskenování pasu.`,
    th: ["Vaše situace", "Potřebujete K-ETA?", "Co udělat", "Náklady"],
    rows: [
      [
        "Český pas, vstup bez víza",
        "Ano",
        `Požádat na ${F.officialHost} nebo v oficiální aplikaci, nejméně ${DECISION} před odletem`,
        F.fee,
      ],
      [
        `Český pas, v den vstupu ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více`,
        "Ne",
        "Vyplnit příletovou kartu (i v elektronické podobě); dobrovolná žádost je možná",
        "0 bez žádosti",
      ],
      [
        `Pas země s výjimkou (například Německo), vstup do ${EXEMPT_UNTIL}`,
        "Ne",
        "Lze cestovat bez žádosti; dobrovolná žádost je možná",
        "0 bez žádosti",
      ],
      ["Pas bez bezvízového režimu nebo cesta na vízum", "Nevztahuje se", "Potřebujete vízum, nikoli K-ETA", "podle víza"],
    ],
    note: `Seznam 22 zemí a regionů s výjimkou zveřejnilo velvyslanectví Korejské republiky a Česko na něm není. Často uváděné číslo 67 je podle oficiálních častých dotazů počet bezvízových zemí a regionů, na které se K-ETA vztahuje, nikoli počet zemí s výjimkou. Oficiální oznámení o prodloužení země nevyjmenovává: osoby s výjimkou dostanou upozornění po naskenování datové stránky pasu v žádosti na ${F.officialHost}. Ověřeno ${CHECKED}.`,
  },
  steps: {
    h2: "Postup",
    items: [
      {
        h: "Ověřit, zda je žádost nutná",
        p: `S českým pasem nutná je, s výjimkou případů podle věku a víza. Když na ${F.officialHost} nebo v oficiální aplikaci zahájíte žádost a naskenujete datovou stránku pasu, upozornění ukáže, zda se na pas vztahuje výjimka.`,
      },
      {
        h: "Použít oficiální web nebo oficiální aplikaci",
        p: `Pravými kanály jsou pouze ${F.officialHost} a oficiální aplikace. Úřední poplatek činí ${F.fee}; vyšší ceny obsahují poplatek za vyplnění formuláře.`,
      },
      {
        h: "Nahrát fotografii a zaplatit",
        p: "Zadejte údaje z pasu, fotografii obličeje a informace o cestě a zaplaťte kartou. Všechny údaje se musí přesně shodovat s pasem.",
      },
      {
        h: "Odletět až po obdržení rozhodnutí",
        p: `Posouzení obvykle trvá až ${DECISION}, bez záruky. Nenechávejte žádost na den odletu; schválení navíc nezaručuje vstup do země.`,
      },
    ],
    cta: `Přejít na ${F.officialHost}`,
  },
  rules: {
    h2: "Co je povoleno a co ne",
    allowedH: "Povoleno",
    allowed: [
      "Turistika a návštěvy rodiny a přátel",
      "Krátké pracovní cesty, například jednání a konference",
      "Opakované vstupy během platnosti",
      "Držitelé K-ETA nevyplňují příletovou kartu",
    ],
    deniedH: "Nepovoleno",
    denied: [
      "Výdělečná činnost v Jižní Koreji",
      "Pobyt nad rámec doby povolené bezvízovým režimem",
      "Použití K-ETA místo víza (bez bezvízového režimu je vízum stále nutné)",
      "Podání žádosti na neoficiálních stránkách, protože se zdají rychlejší",
    ],
  },
  border: {
    h2: "Po příletu",
    p: "Cestujte se stejným pasem, který jste uvedli v žádosti: povolení je s tímto dokladem spojeno elektronicky a nic není třeba tisknout. Délka pobytu se řídí bezvízovým režimem; rozhoduje o ní hraniční kontrola a schválená K-ETA vstup nezaručuje. Držitelé K-ETA nevyplňují příletovou kartu; ti, kdo ji nemají (například kvůli výjimce podle věku nebo při cestě na vízum), ji vyplňují, i v elektronické podobě.",
  },
  faq: {
    h2: "Časté dotazy",
    items: [
      {
        q: "Potřebuji s českým pasem K-ETA?",
        a: `Ano. S českým pasem potřebujete K-ETA před nástupem do letadla, pokud vám v den vstupu není ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, nebo pokud necestujete na vízum. Česko není na seznamu zemí s výjimkou, který zveřejnilo velvyslanectví Korejské republiky; rozhodující kontrolou je upozornění, které se zobrazí po naskenování pasu v oficiální žádosti na ${F.officialHost}.`,
      },
      {
        q: `Vztahuje se výjimka prodloužená do ${EXEMPT_UNTIL} na Česko?`,
        a: "Ne. Prodloužení platí pouze pro země a regiony, které již výjimku měly, a Česko mezi ně nepatří. S případnou změnou počítejte až tehdy, když bude uvedena v oficiálním oznámení.",
      },
      {
        q: "Jak dlouho předem mám žádost podat?",
        a: `Jakmile je cesta jistá, a nejpozději ${DECISION} před odletem. Rozhodnutí obvykle přichází v této lhůtě, bez záruky, a zrychlené řízení neexistuje.`,
      },
      {
        q: "Kolik K-ETA stojí?",
        a: `Úřední poplatek činí ${F.fee} (${USD_APPROX}) a platí se kartou při podání žádosti. Výrazně vyšší ceny pocházejí od zprostředkovatelů.`,
      },
      {
        q: "Jak dlouho platí?",
        a: `${F.validYears} roky od vydání, nebo do konce platnosti pasu, pokud skončí dříve. Během této doby jsou povoleny opakované vstupy.`,
      },
      {
        q: "Jak dlouho mohu zůstat?",
        a: `Neurčuje to K-ETA, ale bezvízový režim pro danou státní příslušnost (obvykle ${STAY_RANGE}; pro české pasy uvádí oficiální web ${STAY_CZ}). Skutečnou délku pobytu stanoví hraniční kontrola.`,
      },
      {
        q: "Je K-ETA vízum?",
        a: "Ne. Jde o předběžné povolení pro osoby, které již mohou vstoupit bez víza. Bez bezvízového režimu je nutné vízum.",
      },
    ],
  },
  cta: {
    h2: "Požádejte na oficiálních stránkách",
    p: `Pravými kanály jsou pouze ${F.officialHost} a oficiální aplikace. Tento průvodce je nezávislý a žádosti nepřijímá.`,
    button: `Otevřít ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Nezávislý průvodce. Bez jakékoli vazby na vládu Jižní Koreje, imigrační úřady nebo ${F.officialHost}. Žádosti nepřijímáme: žádost je nutné podat výhradně prostřednictvím oficiálních kanálů.`,
  },
  ui: {
    updated: "Aktualizováno",
    backToTop: "Zpět na začátek",
    languages: "Jazyk",
    articles: "Další témata",
    readMore: "Číst dále",
    updatedLabel: "19. prosince 2026",
  },
  pages: [
    {
      slug: "cena-keta",
      title: "Kolik stojí K-ETA — a kde se platí?",
      description:
        "Úřední poplatek, kdo jej s českým pasem musí zaplatit a proč některé stránky účtují mnohem vyšší částky.",
      blocks: [
        { h2: "Před poplatkem: je žádost povinná?" },
        {
          p: `S českým pasem ano: Česko není na seznamu zemí s výjimkou, a proto jsou K-ETA i poplatek povinné, s výjimkou osob, kterým je v den vstupu ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, a osob cestujících na vízum. Nejprve si ujasněte tuto otázku a teprve potom řešte poplatek.`,
        },
        { h2: "Úřední poplatek" },
        {
          p: `Poplatek činí ${F.fee} (${USD_APPROX}). Je to částka placená korejským úřadům. Žádné další povinné náklady neexistují.`,
        },
        { h2: "Proč se na internetu objevují vyšší ceny" },
        {
          p: `Stránky, které účtují výrazně více než ${F.fee}, jsou zpravidla zprostředkovatelé, kteří si účtují vyplnění formuláře. Posouzení tím není rychlejší ani schválení pravděpodobnější.`,
        },
        {
          ul: [
            `Oficiální web: ${F.officialHost}`,
            "Placené zrychlené řízení oficiálně neexistuje",
            "Poplatek se platí jednou za každou vydanou K-ETA a je nevratný",
          ],
        },
        {
          note: "Nejdražší chybou není výběr nesprávného poskytovatele, ale platba zprostředkovateli nebo cesta bez K-ETA, když je povinná. Nejprve si to ověřte, poté zaplaťte na oficiálním webu.",
        },
      ],
    },
    {
      slug: "doklady-keta",
      title: "Co je potřeba k žádosti o K-ETA",
      description: "Údaje, které se skutečně vyžadují, a požadavky na fotografii.",
      blocks: [
        { h2: "Co je potřeba" },
        {
          ul: [
            "Platný cestovní pas (zadává se číslo a datum platnosti)",
            "Digitální fotografie obličeje (nahrává se v žádosti)",
            "Dostupná e-mailová adresa",
            "Ubytování v Koreji (název a adresa)",
            "Platební prostředek (kreditní karta)",
          ],
        },
        { h2: "Požadavky na fotografii" },
        {
          p: "Fotografie musí být aktuální, zepředu a s jednobarevným pozadím. Podle oficiálních častých dotazů: barevná, ve formátu JPG, nejvýše 20 MB, bez klobouku, šátku či slunečních brýlí, obličej zepředu (přibližně 75 % snímku), oči otevřené a směřující do objektivu. Nejbezpečnější volbou je bílá stěna a rovnoměrné osvětlení.",
        },
        { h2: "Pokud ubytování ještě není rozhodnuté" },
        {
          p: "Uveďte plánované ubytování. Pozdější změna neruší již vydanou K-ETA. Důležité je nenechávat pole prázdné a neuvádět smyšlenou adresu.",
        },
        {
          note: "Jméno zadejte přesně tak, jak je uvedeno v pasu. Při rozdílech nemusí letecká společnost povolení při odbavení najít.",
        },
      ],
    },
    {
      slug: "doba-vyrizeni-keta",
      title: "Jak dlouho trvá vyřízení K-ETA?",
      description:
        "Co v praxi znamená „obvykle do 72 hodin“, co posouzení zdržuje a proč neexistuje zrychlená varianta.",
      blocks: [
        { h2: "Oficiální údaj" },
        {
          p: `Podle oficiálních informací přichází rozhodnutí obvykle do ${DECISION}. Jde o orientační údaj, nikoli o závazek. V obdobích vyšší poptávky může trvat déle.`,
        },
        { h2: "Co posouzení zdržuje" },
        {
          ul: [
            "Údaje, které neodpovídají pasu",
            "Nevyhovující fotografie, kterou je nutné nahrát znovu",
            "Dřívější odepření vstupu nebo překročení povolené doby pobytu",
            "Nárůst počtu žádostí před prázdninami a svátky",
          ],
        },
        { h2: "Placené zrychlené řízení neexistuje" },
        {
          p: "Úřady zrychlené posouzení nenabízejí. Kdo jej inzeruje, urychlí nanejvýš vlastní vyplnění formuláře, pořadí posuzování však nezmění.",
        },
        {
          note: `Nepodávejte žádost den před odletem. S českým pasem je správný okamžik ihned poté, co je cesta jistá, a nejpozději ${DECISION} před odletem.`,
        },
      ],
    },
    {
      slug: "platnost-keta",
      title: "Platnost K-ETA a co se stane s novým pasem",
      description:
        "Jak dlouho lze vydanou K-ETA používat, proč s novým pasem pozbývá platnosti a čím se liší od délky pobytu.",
      blocks: [
        { h2: "Doba platnosti" },
        {
          p: `K-ETA lze používat ${F.validYears} roky od vydání a během této doby umožňuje opakované vstupy. Pokud pas skončí dříve, končí s ním i K-ETA.`,
        },
        { h2: "Nový pas, nová K-ETA" },
        {
          p: "Povolení je vázáno na číslo pasu. Po výměně, ztrátě nebo vydání nového pasu již původní K-ETA použít nelze a je nutné podat novou žádost s novým pasem. Tento bod se snadno přehlédne.",
        },
        { h2: "Platnost neznamená délku pobytu" },
        {
          p: `Obojí se často zaměňuje. ${F.validYears} roky udávají, jak dlouho lze povolení používat, nikoli jak dlouho můžete při každém vstupu zůstat. To se řídí bezvízovým režimem a obvykle činí ${STAY_RANGE}.`,
        },
        {
          note: "Počet dní, který vám bude skutečně povolen, stanoví hraniční kontrola při příletu.",
        },
      ],
    },
    {
      slug: "stav-keta",
      title: "Ověření stavu K-ETA — když e-mail nepřijde",
      description:
        "Jak zjistit stav žádosti a kde nikdy nezadávat číslo pasu.",
      blocks: [
        { h2: "Rozhodnutí přichází e-mailem" },
        {
          p: "Po dokončení posouzení je odesláno oznámení. K-ETA je s pasem spojena elektronicky a není nutné ji tisknout. Snímek obrazovky však může být užitečný.",
        },
        { h2: "Pokud e-mail nepřijde" },
        {
          ul: [
            "Nejprve zkontrolujte složky nevyžádané pošty a reklam",
            "Ověřte, že zadaná adresa neobsahuje překlep",
            `Zjistěte stav pomocí čísla žádosti na ${F.officialHost}`,
          ],
        },
        { h2: "Číslo pasu zadávejte jen na oficiálním webu" },
        {
          p: `Jediným místem, kde byste měli zadávat číslo pasu, je ${F.officialHost}. Třetí strany nabízející placené „ověření stavu“ jsou zbytečné a získávají údaje z vašeho pasu.`,
        },
        {
          note: "Při odbavení ověřuje letecká společnost stav přímo v korejském systému. Absence vytištěné kopie proto nepředstavuje žádnou nevýhodu.",
        },
      ],
    },
    {
      slug: "otazky-keta",
      title: "K-ETA: časté dotazy",
      description: "Stručné odpovědi na nejčastější otázky cestujících s českým pasem.",
      checked: CHECKED,
      blocks: [
        { h2: "Potřebuji K-ETA, nebo ne?" },
        {
          p: `S českým pasem ano, a to před nástupem do letadla. Jižní Korea prodloužila do ${EXEMPT_UNTIL} dočasnou výjimku pro země a regiony, které ji již měly (oznámení z 23. listopadu 2026; výjimka byla prodloužena již dříve), Česko však není na seznamu zemí s výjimkou, který zveřejnilo velvyslanectví Korejské republiky. K-ETA nepotřebují osoby, kterým je v den vstupu ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, ani osoby cestující na vízum. Definitivním potvrzením je upozornění, které se zobrazí po naskenování pasu v oficiální žádosti.`,
        },
        { source: SRC_EXTENSION },
        { source: SRC_LIST },
        { h2: "Je K-ETA vízum?" },
        {
          p: "Ne. Jde o elektronické předběžné povolení. I s povolením rozhoduje o vstupu hraniční kontrola.",
        },
        { h2: "Jak dlouho mohu zůstat?" },
        {
          p: `Určuje to bezvízový režim, obvykle ${STAY_RANGE}; pro české pasy uvádí oficiální web ${STAY_CZ}. Samotná K-ETA tuto dobu nestanoví.`,
        },
        { source: SRC_STAY },
        { h2: "Potřebuji ji při přestupu?" },
        {
          p: "Pokud nevstoupíte do země a neopustíte tranzitní prostor, zpravidla ne. Kdo opustí letiště, vstupuje do země, a proto se na něj vztahují podmínky vstupu.",
        },
        { h2: "Mohu pracovat?" },
        {
          p: "Ne. Povolena je turistika, návštěvy a krátké pracovní cesty, nikoli výdělečná činnost.",
        },
      ],
    },
    {
      slug: "o-nas",
      title: "O nás a informace o webu",
      description: "Kdo provozuje tohoto nezávislého průvodce jihokorejskou K-ETA.",
      blocks: [
        { h2: "Provozovatel" },
        {
          p: "Jde o nezávislého průvodce elektronickým cestovním povolením Jižní Koreje (K-ETA). Nejsme úřad a nemáme žádnou vazbu na vládu Jižní Koreje ani na imigrační úřady. Provozovatel: MediaX Co., Ltd. (Japonsko). Kontakt: webmaster@mediax.biz",
        },
        { h2: "Co neděláme" },
        {
          ul: [
            "Nepřijímáme žádosti.",
            "Neúčtujeme poplatky za žádosti.",
            "Neposkytujeme právní ani imigrační poradenství.",
          ],
        },
        { h2: "O přesnosti informací" },
        {
          p: "Veškeré informace vycházejí z oficiálních zdrojů k uvedenému datu. Pravidla se mění; vždy platí oficiální web. Upozornění na chyby uvítáme a opravíme je.",
        },
      ],
    },
    {
      slug: "ochrana-soukromi",
      title: "Zásady ochrany osobních údajů",
      description: "Jaké údaje tento web zpracovává, za jakým účelem a jaká máte práva.",
      blocks: [
        { h2: "Shrnutí" },
        {
          p: "Tento web tvoří statické informační stránky. Nemá registraci, nic neprodává a neshromažďuje údaje z pasů. Osobní údaje se zpracovávají pouze v technicky nezbytném rozsahu.",
        },
        { h2: "Záznamy serveru" },
        {
          p: "Web je provozován prostřednictvím služby Cloudflare Pages. Při návštěvě se zaznamenává IP adresa, datum a čas, požadovaná adresa a údaje o prohlížeči, aby byl zajištěn stabilní provoz a ochrana před útoky.",
        },
        { h2: "Soubory cookie a statistiky" },
        {
          p: "Nepoužíváme reklamní soubory cookie ani sledovací skripty třetích stran. Pokud bude v budoucnu zavedeno měření návštěvnosti, bude nejprve popsáno v této části.",
        },
        { h2: "Externí odkazy" },
        {
          p: "Stránky odkazují na oficiální weby, na které se vztahují jejich vlastní zásady ochrany osobních údajů.",
        },
        { h2: "Kontakt" },
        { p: "Dotazy k ochraně osobních údajů: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "podminky",
      title: "Podmínky užívání",
      description: "Podmínky, za nichž lze informace na tomto webu používat.",
      blocks: [
        { h2: "Účel" },
        {
          p: "Obsah slouží k obecné informovanosti o jihokorejské K-ETA. Nepředstavuje právní ani imigrační poradenství a nezakládá žádný smluvní vztah.",
        },
        { h2: "Bez vyřizování žádostí" },
        {
          p: "Nejsme zprostředkovatel ani úřad. Žádosti se podávají výhradně prostřednictvím oficiálních kanálů; nepřijímáme formuláře, poplatky ani údaje z pasů.",
        },
        { h2: "Odpovědnost" },
        {
          p: "Snažíme se udržovat informace aktuální a správné, nemůžeme však zaručit jejich úplnost a bezchybnost. Za škody vzniklé jejich použitím odpovídáme pouze v případě úmyslu nebo hrubé nedbalosti.",
        },
        { h2: "Autorská práva" },
        {
          p: "Texty a grafické prvky jsou chráněny autorským právem. Úplné převzetí bez svolení není dovoleno; krátké citace s uvedením zdroje a odkazem jsou vítány.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "vyjimka-keta-2027",
      title: `Výjimka z K-ETA prodloužena do ${EXEMPT_UNTIL} — proč se nevztahuje na české pasy`,
      description:
        "Odkud výjimka pochází, do kdy platí, proč Česko není zahrnuto a co to znamená pro cestující s českým pasem.",
      checked: CHECKED,
      blocks: [
        {
          p: `Jižní Korea pozastavila povinnost K-ETA pro některé země a regiony. Podle oficiálního oznámení z 23. listopadu 2026 bylo pozastavení prodlouženo o další rok, od 1. ledna 2027 do ${EXEMPT_UNTIL} (korejského času), pro země a regiony, které výjimku již měly. Česko mezi ně nepatří: s českým pasem zůstává K-ETA před odletem povinná.`,
        },
        { source: SRC_EXTENSION },
        { h2: "Proč výjimka existuje" },
        {
          p: "Byla zavedena s cílem přilákat více návštěvníků a od té doby byla prodloužena již vícekrát. Jde o dočasné opatření: samotný systém zrušen nebyl.",
        },
        { h2: "Česko není na seznamu zemí s výjimkou" },
        {
          p: "Oznámení o prodloužení se vztahuje na země a regiony, které výjimku v současnosti mají, ale nevyjmenovává je. Seznam zveřejněný velvyslanectvím Korejské republiky obsahuje 22 položek: Austrálie, Belgie, Dánsko, Finsko, Francie, Hongkong, Itálie, Japonsko, Kanada, Macao, Německo, Nizozemsko, Norsko, Nový Zéland, Polsko, Rakousko, Singapur, Spojené království, Spojené státy (včetně Guamu), Španělsko, Švédsko a Tchaj-wan. Česko na něm není. Často uváděné číslo 67 je počet bezvízových zemí a regionů, na které se K-ETA vztahuje, nikoli počet zemí s výjimkou.",
        },
        { source: SRC_LIST },
        {
          note: `Rozhodující kontrolou je upozornění, které se na ${F.officialHost} zobrazí po naskenování datové stránky pasu: pokud se na pas výjimka vztahuje, bude to v tu chvíli uvedeno.`,
        },
        { h2: "Co to znamená pro cestující s českým pasem" },
        {
          ul: [
            "Vstup bez víza: před nástupem do letadla je nutná schválená K-ETA",
            `Výjimky: v den vstupu ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, nebo cesta na vízum`,
            `Datum ${EXEMPT_UNTIL} na situaci českých pasů nic nemění`,
          ],
        },
        {
          note: `S případnou změnou seznamu počítejte až tehdy, když bude uvedena v oficiálním oznámení. Nespoléhejte na starší články na blozích; krátce před odletem si situaci ověřte na ${F.officialHost}.`,
        },
        { h2: "Pokud cestujete s pasem země s výjimkou" },
        {
          p: `Držitelé pasu země s výjimkou mohou přesto požádat dobrovolně. Výhodou je, že nemusí vyplňovat příletovou kartu; poplatek ${F.fee} se však účtuje i v tomto případě a je nevratný. Již vydané K-ETA zůstávají platné až do konce své platnosti.`,
        },
      ],
    },
    {
      slug: "jak-zadat-o-keta",
      title: "Jak požádat o K-ETA: postup a časté chyby",
      description: `Oficiální kanály, poplatek ${F.fee}, doba posouzení a chyby, které žádosti skutečně blokují.`,
      blocks: [
        {
          p: `S českým pasem je žádost povinná a podává se výhradně na ${F.officialHost} nebo v oficiální aplikaci. Úřední poplatek činí ${F.fee} (${USD_APPROX}) a rozhodnutí přichází obvykle do ${DECISION}.`,
        },
        { h2: "Co mít připraveno" },
        {
          ul: [
            "Platný cestovní pas",
            "Fotografii obličeje splňující požadavky",
            "Ubytování a plánované termíny cesty",
            "Kreditní kartu pro online platbu",
          ],
        },
        { h2: "Časté chyby" },
        {
          ul: [
            "Jméno je zapsáno jinak než v pasu",
            "Fotografie nesplňuje požadavky a je zamítnuta",
            "Stránka zprostředkovatele je zaměněna za oficiální a zaplatí se servisní poplatek",
            "Žádost je podána až den či dva před odletem: při ručním posouzení se lhůta stává těsnou",
          ],
        },
        {
          note: `Oficiální adresa je ${F.officialHost}. Ve výsledcích vyhledávání se reklamy zprostředkovatelů často zobrazují výše: před zadáním osobních údajů adresu zkontrolujte.`,
        },
        { h2: "Po schválení" },
        {
          p: "Povolení je s pasem spojeno elektronicky a není nutné jej tisknout. Cestujte se stejným pasem; po výměně pasu je nutná nová žádost.",
        },
      ],
    },
    {
      slug: "delka-pobytu-korea",
      title: "Jak dlouho lze v Jižní Koreji zůstat — nerozhoduje o tom K-ETA",
      description:
        "Délka pobytu se řídí bezvízovým režimem, nikoli K-ETA. Jak spolu obě věci souvisejí a proč je důležité je rozlišovat.",
      blocks: [
        {
          p: "Mnoho přehledů uvádí „s K-ETA 90 dní“. Tím se zaměňují dvě věci. K-ETA je předběžné povolení k nástupu do letadla; délka pobytu se řídí bezvízovým režimem pro danou státní příslušnost.",
        },
        { h2: "Rozdíl" },
        {
          ul: [
            `Platnost K-ETA: ${F.validYears} roky, opakované vstupy`,
            `Povolená délka jednoho pobytu: podle bezvízového režimu, obvykle ${STAY_RANGE}; pro české pasy uvádí oficiální web ${STAY_CZ}`,
            "Skutečně povolená délka: stanoví ji hraniční kontrola při příletu",
          ],
        },
        { source: SRC_STAY },
        { h2: "Proč je třeba je rozlišovat" },
        {
          p: "Protože bezvízové režimy sjednávají a mění jednotlivé státy. Kdo plánuje dlouhou cestu, protože „někdo mohl zůstat 90 dní“, nese riziko sám. Před rezervací si ověřte, co platí pro váš pas.",
        },
        {
          note: "Schválená K-ETA nezaručuje vstup. Při příletu mohou být i nadále vyžadovány zpáteční letenka, ubytování a účel cesty.",
        },
      ],
    },
  ],
};
