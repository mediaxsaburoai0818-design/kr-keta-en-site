import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * 英語ページの横展開（cs 版・2026-12-19）。構成は de-guides.ts / pt-guides.ts と同じ。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝チェコ旅券。一時免除の対象外（在ベルギー韓国大使館の22か国・地域一覧に無い）。
 *    搭乗前にK-ETAが必要（入国日に17歳以下・65歳以上、またはビザ所持者を除く）。「申請不要」に書き換えない。
 * ⚠️ 免除の期限は F.exemptionUntilExtended（2027-12-31）。最終確認は申請時のポップアップ。
 */

/** Lokalizované zápisy. ⚠️ Hodnoty odpovídají FACTS (nezavádět jiná čísla). */
const EXEMPT_UNTIL = "31. prosince 2027"; // = F.exemptionUntilExtended
const DECISION = "72 hodin"; // = F.decisionTypical
const USD_APPROX = "přibližně 7–8 amerických dolarů"; // = F.feeUsdApprox
const STAY_RANGE = "30 až 90 dní"; // = F.stayRange
const STAY_CZECHIA = "90 dní"; // = F.stayByCountry.czechia
const QUARANTINE_MAX_FINE = "5 milionů wonů (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `zákona o prevenci nakažlivých nemocí zvířat (${F.quarantineLaw})`;

/** Ověřeno na oficiálních stránkách 15. 11. 2026 (= NEW_CHECKED anglických stránek) */
const CHECKED = "15. listopadu 2026";
/** Stránky, které uvádějí datum prodloužené výjimky (ověřeno 19. 12. 2026) */
const CHECKED_EXEMPTION = "19. prosince 2026";
const ADDED = "2026-12-19";

/** Standardní věta pro čtenáře s českým pasem (nevztahuje se na ně výjimka). */
const CZ_REQUIRED = `S českým cestovním pasem je K-ETA před nástupem do letadla povinná. Výjimku mají pouze cestující, kterým je v den vstupu ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, a cestující s vízem.`;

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

export const csGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "co-je-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Co je K-ETA? Cestovní povolení do Koreje srozumitelně",
    description:
      "K-ETA je elektronické cestovní povolení Jižní Koreje pro cestující bez víza: co to je, na koho se vztahuje a proč je s českým pasem povinné.",
    related: ["prilet-do-koreje", "potrebuji-keta", "delka-pobytu-korea"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) je online povolení, které si cestující osvobození od vízové povinnosti vyřizují před odletem do Jižní Koreje. Stojí ${F.fee} (${USD_APPROX}) a platí ${F.validYears} roky.`,
      },
      { h2: "S českým pasem je K-ETA nutná" },
      {
        p: `V tomto bodě bývá řada průvodců zavádějící. Jižní Korea dočasně pozastavila povinnost K-ETA pro skupinu zemí a regionů do ${EXEMPT_UNTIL}, Česká republika však mezi nimi není. ${CZ_REQUIRED}`,
      },
      {
        note: `Seznam 22 zemí a regionů s dočasnou výjimkou zveřejnilo velvyslanectví Korejské republiky v Belgii a Česká republika v něm uvedena není. Oficiální oznámení o prodloužení výjimky země nevyjmenovává: cestující, na které se výjimka vztahuje, uvidí upozornění na obrazovce při skenování datové stránky pasu v žádosti na ${F.officialHost}. Toto upozornění je rozhodující kontrolou.`,
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Nejde o vízum" },
      {
        p: "K-ETA nezakládá nárok na vstup do země. Potvrzuje pouze, že můžete nastoupit do letadla. O vstupu rozhoduje hraniční orgán po příletu, který jej může odmítnout.",
      },
      { h2: "Neurčuje, jak dlouho můžete zůstat" },
      {
        p: `Povolená délka pobytu vyplývá z bezvízového režimu mezi Koreou a vaší zemí, obvykle ${STAY_RANGE}. Podle oficiální stránky způsobilých zemí činí pro držitele českých pasů ${STAY_CZECHIA}. Dva cestující ve stejném letadle se stejnou K-ETA mohou dostat různou délku pobytu a konečné rozhodnutí přísluší hraničnímu úředníkovi.`,
      },
      { source: SRC_STAY },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "potrebuji-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Potřebuji K-ETA? S českým pasem ano",
    description:
      `Řada zemí má výjimku z K-ETA do ${EXEMPT_UNTIL}, Česká republika nikoli. Kdo musí o K-ETA požádat, kdo je od povinnosti osvobozen a jak ověřit svůj pas.`,
    related: ["prichozi-karta-a-e-gate", "cestovani-s-detmi", "vyjimka-keta-2027"],
    blocks: [
      {
        p: `Nejprve je třeba vyjasnit jednu otázku: vztahuje se na váš pas v tuto chvíli výjimka? Dočasná výjimka platí do ${EXEMPT_UNTIL} a závisí na státní příslušnosti, nikoli na místě bydliště ani na letecké společnosti. Na české pasy se nevztahuje. ${CZ_REQUIRED}`,
      },
      { h2: "Jak postupovat" },
      {
        ul: [
          `Žádejte pouze na oficiálním webu (${F.officialHost}) nebo v aplikaci K-ETA. Podle oficiálního oznámení se cestujícím s výjimkou při skenování datové stránky pasu zobrazí upozornění; u českého pasu by se toto upozornění zobrazit nemělo.`,
          "Rozhoduje pas, se kterým skutečně cestujete, nikoli případné druhé státní občanství.",
          `Žádost dokončete před odjezdem, a to nejméně ${DECISION} předem.`,
          `Pokud je vám v den vstupu ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, nebo pokud cestujete s vízem, K-ETA nepotřebujete; v takovém případě vyplňujete příletovou kartu.`,
        ],
      },
      { h2: "Co uvádí oficiální seznam" },
      {
        p: "Výjimka byla prodloužena a měněna více než jednou a různá média uvádějí různé počty zemí. Velvyslanectví Korejské republiky v Belgii zveřejnilo seznam 22 zemí a regionů s výjimkou: Česká republika v něm není. Oficiální oznámení o posledním prodloužení země nevyjmenovává a odkazuje na upozornění, které se zobrazí při skenování pasu v oficiální žádosti. Toto upozornění je rozhodující kontrolou; seznam převzatý do průvodce může zastarat, aniž by si toho kdokoli všiml.",
      },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_EXTENSION },
      { h2: "Kromě K-ETA je třeba připravit i další věci" },
      {
        p: "Potřebujete také cestovní pas platný po dobu cesty, letenku pro další cestu nebo zpáteční letenku a adresu v Koreji. Po některých cestujících se navíc požaduje příletové prohlášení.",
      },
      {
        note: "Pokud cestujete s vízem (práce, studium, dlouhodobý pobyt), K-ETA se vás netýká. Existuje pouze pro bezvízový vstup.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "pas-a-udaje",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "Vaše K-ETA je vázána na jeden cestovní pas",
    description:
      "K-ETA je spojena s pasem, na který byla vydána. Nový pas ukončí její platnost předčasně a nesouhlasící údaje znemožní nástup do letadla již při odbavení.",
    related: ["prilet-do-koreje", "prichozi-karta-a-e-gate", "caste-chyby"],
    blocks: [
      {
        p: `K-ETA platí ${F.validYears} roky, avšak s podmínkou, kterou mnozí přehlížejí: je vázána na pas, se kterým byla žádost podána. Pokud je tento pas nahrazen, povolení již nelze použít, přestože ${F.validYears} roky ještě neuplynuly.`,
      },
      { h2: "Kdy je nutné podat novou žádost" },
      {
        ul: [
          "Obnovili jste nebo vyměnili cestovní pas",
          "Byl vám vydán nový pas z důvodu ztráty nebo poškození",
          "Cestujete na jiné státní občanství",
        ],
      },
      { h2: "Zadávejte údaje přesně tak, jak jsou vytištěny" },
      {
        ul: [
          "Jména tak, jak jsou uvedena ve strojově čitelné zóně, nikoli tak, jak je běžně píšete",
          "Číslo pasu znak po znaku: 0 a O, 1 a I",
          "Státní příslušnost uvedenou v pasu, nikoli zemi bydliště",
          "Fotografii, která splňuje požadavky",
        ],
      },
      { h2: "Jediný oficiální kanál" },
      {
        p: `Žádost se podává pouze na ${F.officialHost}. Poplatek činí ${F.fee}. Weby, které účtují více, jsou zprostředkovatelé s vlastní přirážkou, a zadávat číslo pasu jinde je zbytečné riziko.`,
      },
      { source: SRC_PORTAL },
      {
        note: `S českým pasem je K-ETA povinná: Česká republika nepatří mezi země s výjimkou do ${EXEMPT_UNTIL}. Tato stránka se vás tedy přímo týká. Zaplacený poplatek se nevrací bez ohledu na výsledek.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-vyjimka-co-delat",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Výjimka z K-ETA do ${EXEMPT_UNTIL}: co znamená (a proč se netýká České republiky)`,
    description:
      "Některé státní příslušnosti K-ETA zatím nepotřebují; Česká republika na seznamu není. Pro osvobozené cestující je žádost dobrovolná a zpoplatněná. Co platí i nadále.",
    related: ["prilet-do-koreje", "prichozi-karta-a-e-gate", "vyjimka-keta-2027"],
    blocks: [
      {
        p: `Řada zemí má do ${EXEMPT_UNTIL} dočasnou výjimku z povinnosti K-ETA. Česká republika na seznamu zemí s výjimkou není: ${CZ_REQUIRED} Pro cestující s českým pasem má tato stránka pouze informativní povahu, například pokud cestují se spolucestujícími ze země, na kterou se výjimka vztahuje. Kdo má výjimku, žádat nemusí, ale může: podle oficiálního oznámení mohou cestující s výjimkou, kteří chtějí využít výhod povolení K-ETA, například nemuset předkládat příletovou kartu, o ni požádat; v takovém případě se účtuje poplatek.`,
      },
      { h2: "Nejprve ověřit, potom platit" },
      {
        p: "Oficiální oznámení o prodloužení nevyjmenovává země a regiony s výjimkou; cestujícím s výjimkou se při skenování datové stránky pasu v žádosti zobrazí upozornění. Seznam 22 zemí a regionů s výjimkou byl zveřejněn v oznámení velvyslanectví Korejské republiky v Belgii a Česká republika v něm není. Média uváděla různé počty zemí s výjimkou. Číslo 67, které se objevuje v některých článcích, je podle oficiálních častých dotazů počet bezvízových zemí a regionů, na které se K-ETA vztahuje, nikoli počet zemí s výjimkou z K-ETA. Nespoléhejte na číslo z článku: ověřte svůj vlastní pas v oficiální žádosti.",
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Pokud máte výjimku a přesto o K-ETA požádáte" },
      {
        ul: [
          `Platíte ${F.fee} za něco, co nepotřebujete`,
          "Poplatek se nevrací",
          "Výhoda podle oficiálního oznámení: nemusíte předkládat příletovou kartu",
        ],
      },
      { h2: "Co platí i během výjimky" },
      {
        ul: [
          "Délka pobytu povolená bezvízovým režimem dané země",
          "Karanténní prohlášení a související sankce",
          "Celní limity",
          "Kontrola hraničním orgánem po příletu",
        ],
      },
      {
        p: "Výjimka tedy ušetří jeden krok před odjezdem. Na tom, co se děje po přistání, nic nemění.",
      },
      { h2: "Až výjimka skončí" },
      {
        p: `Výjimka byla prodloužena více než jednou a v současnosti platí do ${EXEMPT_UNTIL}. Pokud nebude znovu prodloužena, budou cestující z těchto zemí od 1. ledna 2028 opět potřebovat K-ETA. Pro cestující s českým pasem se nic nemění: K-ETA je nutná již dnes.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_FAQ },
      {
        note: "U K-ETA nevzniká největší ztráta z poplatku, ale z platby zprostředkovatelskému webu za žádost, kterou bylo možné podat přímo na oficiálním webu, nebo která vůbec nebyla potřeba.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "konec-vyjimky",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Co se stane, až výjimka ${EXEMPT_UNTIL} skončí?`,
    description: `Řada zemí má výjimku z K-ETA do ${EXEMPT_UNTIL}; Česká republika nikoli. Co toto datum znamená a proč pro české pasy nic nemění.`,
    related: ["novinky-keta", "keta-vyjimka-co-delat", "vyjimka-keta-2027"],
    blocks: [
      {
        p: `Současná výjimka je dočasná a ohlášené datum jejího konce je ${EXEMPT_UNTIL}. Česká republika na seznamu zemí s výjimkou není: s českým pasem je K-ETA nutná již nyní a toto datum na tom nic nemění. Tato stránka je určena těm, kdo cestují s občany zemí s výjimkou nebo chtějí porozumět časovému rámci. Pokud se cesta těchto cestujících blíží k tomuto datu, je vhodné počítat s obnovením povinnosti od 1. ledna 2028, nikoli s dalším prodloužením.`,
      },
      { h2: "Které datum rozhoduje" },
      {
        p: "Rozhoduje den příletu do Koreje, nikoli den rezervace ani den odletu z vaší země. Let, který přistane po skončení výjimky, vyžaduje povolení, i když odstartoval dříve.",
      },
      { h2: "Pokud cestujete blízko konečného data" },
      {
        ul: [
          `Pokud se přílet blíží konečnému datu, měl by cestující ze země s výjimkou o K-ETA přesto požádat. Platí ${F.validYears} roky, takže zbytečná žádost nepřijde nazmar. S českým pasem je žádost nutná vždy, bez ohledu na datum.`,
          "Nespoléhejte na upozornění od letecké společnosti. Kontrola probíhá v den odletu, kdy už je příliš pozdě cokoli měnit.",
          "Krátce před cestou si prohlédněte oficiální portál: prodloužení a změny se oznamují nejdříve tam.",
        ],
      },
      {
        note: "Výjimka již byla několikrát změněna. Velvyslanectví Korejské republiky v Belgii zveřejnilo seznam zemí s výjimkou, oznámení o posledním prodloužení jej však neopakuje: zda se výjimka na pas vztahuje, ukáže upozornění na obrazovce při skenování datové stránky v oficiální žádosti. Seznamy, které najdete jinde, včetně shrnutí, jako je toto, považujte za odkaz na oficiální stránku, nikoli za její náhradu.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "caste-chyby",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Časté chyby v žádosti o K-ETA a co uvádějí oficiální časté dotazy",
    description:
      "Žádné opravy po odeslání, nový pas vyžaduje novou K-ETA, změny cesty je nutné aktualizovat: chyby, před kterými varují oficiální stránky K-ETA.",
    related: ["jak-zadat-o-keta", "platnost-keta", "keta-zamitnuta", "doklady-keta"],
    blocks: [
      {
        p: "Oficiální web K-ETA nezveřejňuje seznam nejčastějších chyb a K-ETA Center žadatelům nesděluje přesný důvod zamítnutí, protože kritéria jsou důvěrná. Zveřejňuje však podrobné časté dotazy a řadu oznámení. Oficiální stránky výslovně varují před každým z následujících bodů.",
      },
      {
        note: "S českým pasem je K-ETA povinná a tato stránka se vás přímo týká.",
      },
      { h2: "1. Spoléhat na možnost opravit údaje po odeslání" },
      {
        p: "Před odesláním můžete opravit všechny údaje. Poté už ne. Podle oficiálních častých dotazů nelze údaje z pasu (osobní údaje) po odeslání změnit bez ohledu na výsledek; v takovém případě je nutné podat novou žádost se správnými údaji. Již zaplacený poplatek se nevrací bez ohledu na výsledek.",
      },
      { h2: "2. Považovat povolení s chybnými údaji za platné" },
      {
        p: "Pokud údaje udělené K-ETA neodpovídají pasu (číslo pasu, státní příslušnost, datum narození atd.), nemusí vám být umožněn nástup do letadla nebo na loď směřující do Koreje, případně může být odmítnut vstup. Oficiální doporučení zní ověřit správnost všech údajů před zaplacením.",
      },
      { h2: "3. Psát jméno tak, jak jste zvyklí" },
      {
        ul: [
          "Jména je nutné zadat latinkou (anglickými znaky); speciální znaky, jako je spojovník (-), zadat nelze",
          "Podle častých dotazů použijte první řádek strojově čitelné zóny (MRZ) ve spodní části datové stránky pasu",
          "Pokud pas neodděluje příjmení a jméno, je přípustné zadat celé jméno přesně tak, jak je uvedeno v MRZ",
          "Pokud pas uvádí pouze rok narození (například 1999-XX-XX), zadejte 1999-00-00",
        ],
      },
      { h2: "4. Cestovat s jiným pasem" },
      {
        p: "Pas uvedený na palubní vstupence, pas, se kterým vstupujete do Koreje, a pas, na který bylo vydáno povolení K-ETA, musí být tentýž. Pokud získáte nový pas z důvodu změny jména, ztráty nebo obnovy, musíte podat novou žádost, i když jste měli povolení na předchozí pas. Nová žádost je nutná také při změně státní příslušnosti, jména, pohlaví, data narození, čísla pasu, data platnosti pasu, údajů o infekčních onemocněních nebo trestního rejstříku. Samotná změna povolání novou žádost nevyžaduje.",
      },
      { h2: "5. Neaktualizovat údaje o cestě" },
      {
        p: "Pokud se po udělení povolení změní účel vstupu, adresa pobytu, kontaktní údaje, předpokládané datum příletu nebo odletu či spolucestující, je podle oficiálních pokynů nutné je aktualizovat na stránce [Update Travel Information] webu K-ETA. V opačném případě hrozí odmítnutí vstupu nebo jiné komplikace.",
      },
      { h2: "6. Žádat příliš pozdě" },
      {
        ul: [
          "Žádost podaná po nástupu do letadla nebo až v Koreji může vést k zamítnutí K-ETA nebo k omezení vstupu",
          "Jedno z oznámení K-ETA doporučuje podat žádost 1 až 2 měsíce před plánovaným datem vstupu",
          `Posouzení obvykle trvá nejvýše ${DECISION} a při velkém počtu žádostí se může prodloužit`,
          "Žádosti se vyřizují v pořadí, v jakém byly přijaty; urychlené vyřízení neexistuje",
          "Rozpracovaný formulář se automaticky smaže, pokud jej do 7 dnů znovu neotevřete",
        ],
      },
      { h2: "7. Opakovaně žádat po zamítnutí" },
      {
        p: "Kdo podá 3 nebo více žádostí během 6 měsíců, může znovu žádat až 6 měsíců ode dne, kdy mu byl oznámen výsledek první žádosti. Toto pravidlo se nevztahuje na novou žádost podanou kvůli chybně zadaným osobním údajům: číslu pasu, jménu, datu narození, pohlaví, státní příslušnosti, fotografii atd. Pokud musíte cestovat během doby zablokování, oficiální oznámení odkazuje na žádost o vízum na velvyslanectví nebo konzulátu Korejské republiky.",
      },
      { h2: "8. Fotografie, která nesplňuje požadavky" },
      {
        ul: [
          "Barevná, ve formátu JPG, nejvýše 20 MB",
          "Bez doplňků, jako je klobouk, šátek nebo sluneční brýle",
          "Celý obličej zepředu, zabírající přibližně 75 % snímku, oči otevřené a pohled přímo do objektivu",
          "Náboženský oděv je povolen, obličej však musí být dobře viditelný od čela po bradu",
        ],
      },
      { h2: "9. E-mailová adresa, na kterou výsledek nemusí dorazit" },
      {
        p: "Jedno z oznámení K-ETA uvádí zpoždění při doručování zpráv uživatelům Gmailu a žádá o použití jiné adresy. Dodává, že stejná zpoždění mohou postihnout i americké služby, jako jsou outlook.com a hotmail.com.",
      },
      { h2: "10. Platba, která neproběhne" },
      {
        p: "Pokud se zobrazí chyba 3DS (ověření držitele karty), je podle častých dotazů nutné kontaktovat vydavatele karty. Stránka s poplatky uvádí, že platba může selhat, pokud má karta zablokované platby v zahraničí.",
      },
      { h2: "11. Předpokládat, že o způsobilosti rozhoduje místo bydliště" },
      {
        p: "Rozhoduje státní příslušnost uvedená na datové stránce pasu. Místo bydliště, místo odletu, vízum třetí země ani očkovací status nemají vliv.",
      },
      { h2: "Dvě věci, které nejsou formálními chybami" },
      {
        ul: [
          "Nepravdivé údaje: žádost s nepravdivými údaji může být kdykoli zamítnuta nebo zrušena, i po udělení povolení, a může vést k sankcím nebo omezení vstupu",
          "Využití K-ETA k práci nebo studiu: zaměstnání, studium a jakákoli jiná výdělečná činnost vyžadují vízum vydané velvyslanectvím nebo konzulátem Korejské republiky",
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
      { q: "Mohu K-ETA po odeslání opravit?", a: "Ne. Údaje lze opravit pouze před odesláním. Pokud jsou údaje z pasu chybné, je podle oficiálních častých dotazů nutné podat novou žádost se správnými údaji." },
      { q: "Potřebuji novou K-ETA, pokud změním zaměstnání?", a: "Ne. Podle oficiálních častých dotazů změna povolání novou žádost nevyžaduje. Nový pas, nové jméno nebo jiná státní příslušnost ji naopak vyžadují." },
      { q: "Proč byla moje K-ETA zamítnuta?", a: "K-ETA Center přesný důvod nesděluje, protože kritéria jsou důvěrná. Pokud chcete do Koreje vstoupit, časté dotazy odkazují na žádost o vízum na velvyslanectví nebo konzulátu Korejské republiky." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "oficialni-aplikace-keta",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Oficiální aplikace K-ETA: kde ji získat a co umožňuje",
    description:
      "Žádost se podává pouze na k-eta.go.kr nebo v oficiální aplikaci K-ETA Ministerstva spravedlnosti Korejské republiky. Co aplikace umožňuje a co nemění.",
    related: ["oficialni-web-keta", "jak-zadat-o-keta", "stav-keta", "caste-chyby"],
    blocks: [
      {
        p: "Podle oficiálního webu K-ETA lze žádost podat pouze na www.k-eta.go.kr nebo v mobilní aplikaci s názvem K-ETA. Aplikace je druhým přístupem do téhož systému, nikoli samostatnou službou.",
      },
      {
        note: `S českým pasem je K-ETA povinná a můžete o ni požádat v této aplikaci. Česká republika nepatří mezi země s výjimkou do ${EXEMPT_UNTIL}.`,
      },
      { h2: "Kde aplikaci získat" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Vyhledejte „K-ETA“",
          "V Google Play je jako vývojář uveden 법무부 (Ministerstvo spravedlnosti), v App Store je poskytovatelem Ministry of Justice",
          "Popis v obchodě ji představuje jako oficiální aplikaci vlády Korejské republiky a uvádí www.k-eta.go.kr jako oficiální web",
          `Stažení je zdarma. Poplatek za K-ETA ve výši ${F.fee} za osobu se platí při podání žádosti`,
        ],
      },
      {
        note: "Před instalací ověřte název poskytovatele. Oficiální aplikace pochází od Ministerstva spravedlnosti Korejské republiky.",
      },
      { h2: "Co aplikace usnadňuje" },
      {
        p: "Na webu je nutné nahrát fotografii obličeje a snímek datové stránky pasu, každý ve formátu JPG o velikosti do 20 MB. Podle oficiálních častých dotazů aplikace rozměry a velikost souboru upraví automaticky.",
      },
      { h2: "Co dalšího lze v aplikaci dělat" },
      {
        ul: [
          "Zobrazit výsledek v sekci [K-ETA Application Results]",
          "Změnit údaje o cestě v sekci [Update Travel Information] na kartě [Application Results]",
          "Zkontrolovat stav žádosti, podle častých dotazů na webu nebo v aplikaci",
        ],
      },
      { h2: "Pokud něco nefunguje" },
      {
        ul: [
          "Chyby platby v prohlížeči počítače: oficiální oznámení doporučuje zkusit aplikaci K-ETA nebo mobilní verzi webu v mobilním zařízení",
          "Chyby v aplikaci: podle oficiálního oznámení aplikaci K-ETA odinstalujte a znovu nainstalujte",
          "Chyba 3DS (ověření držitele karty): podle častých dotazů kontaktujte vydavatele karty",
        ],
      },
      { h2: "Co aplikace nemění" },
      {
        ul: [
          `Poplatek za žádost činí ${F.fee} za osobu (${USD_APPROX}); může být připočten poplatek za online platbu, obvykle přibližně 3 %. Oficiální stránky pro aplikaci neuvádějí jinou cenu`,
          `Posouzení obvykle trvá nejvýše ${DECISION} a urychlené vyřízení neexistuje u žádné žádosti`,
          `Udělená K-ETA platí ${F.validYears} roky bez ohledu na to, jakou cestou byla žádost podána`,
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
      { q: "Je aplikace K-ETA zdarma?", a: `Stažení je zdarma. Poplatek za žádost o K-ETA ve výši ${F.fee} za osobu se účtuje při podání žádosti.` },
      { q: "Je to přes aplikaci rychlejší než přes web?", a: "Oficiální stránky o tom nic neuvádějí. Žádosti se vyřizují v pořadí, v jakém byly přijaty, a urychlené vyřízení neexistuje." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "oficialni-web-keta",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Oficiální web K-ETA a jak jej rozpoznat",
    description: `O K-ETA žádejte pouze na www.k-eta.go.kr nebo v oficiální aplikaci K-ETA. Korea podávání žádostí žádným zprostředkovatelům nesvěřila. Poplatek: ${F.fee} za osobu.`,
    related: ["oficialni-aplikace-keta", "cena-keta", "jak-zadat-o-keta", "prichozi-karta-a-e-gate"],
    blocks: [
      {
        p: "Existují dvě oficiální cesty, jak žádost podat: web www.k-eta.go.kr a mobilní aplikace s názvem K-ETA. Oficiální web varuje před podobně vypadajícími zprostředkovateli a phishingovými weby, které pod záminkou žádosti o K-ETA nebo urychleného vyřízení účtují vysoké poplatky.",
      },
      { h2: "Žádní pověření zprostředkovatelé neexistují" },
      {
        p: "Podle oznámení K-ETA vláda Korejské republiky službu podávání žádostí o K-ETA nesvěřila žádnému zprostředkovateli a byly zjištěny neoficiální weby, které účtují vyšší poplatek za žádost. Korejská imigrační služba toto varování zopakovala v srpnu 2025: žádný zprostředkovatel nebyl pověřen a žádosti je nutné podávat prostřednictvím oficiálního webu nebo aplikace K-ETA.",
      },
      { h2: "Co oficiální web účtuje" },
      {
        ul: [
          `${F.fee} za osobu (${USD_APPROX})`,
          "Může být připočten poplatek za online platbu, obvykle přibližně 3 %",
          "Zaplacený poplatek se nevrací bez ohledu na výsledek",
          "Přijímané karty: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay a Alipay+",
          "U žádostí podaných po 3. červenci 2023 v 9:00 (korejského času) je na e-mailovou adresu žadatele automaticky zasíláno potvrzení o platbě",
        ],
      },
      { h2: "Jak dlouho to trvá" },
      {
        p: `Podle oficiálního webu posouzení obvykle trvá nejvýše ${DECISION} a může se prodloužit, pokud je přijat neočekávaně vysoký počet žádostí. Žádosti se vyřizují v pořadí, v jakém byly přijaty; urychlené vyřízení neexistuje.`,
      },
      { h2: "Kdo web provozuje a jak se obrátit na podporu" },
      {
        ul: [
          "Web provozuje Korea Electronic Travel Authorization (K-ETA) Center Ministerstva spravedlnosti Korejské republiky",
          "K-ETA Center zpravidla neposkytuje telefonickou ani osobní podporu. Dotazy se zasílají prostřednictvím [Ask Us] v korejštině, angličtině, thajštině nebo ruštině",
          "Formulář žádosti a důležitá oznámení jsou k dispozici v 10 jazycích, pole žádosti však přijímají pouze angličtinu",
          "Na webu mohou neregistrovaní uživatelé zahrnout do jedné žádosti až 9 dalších osob, registrovaní až 1000",
        ],
      },
      { h2: "Elektronická příletová karta má vlastní oficiální web" },
      {
        p: `Korejská imigrační služba varuje před falešnými weby elektronické příletové karty (e-Arrival card). Jediným oficiálním webem k tomuto účelu je www.e-arrivalcard.go.kr; jakýkoli web, který k tomuto účelu požaduje platební údaje, není oficiální službou. S českým pasem a udělenou K-ETA příletovou kartu předkládat nemusíte. Předložit ji musí, online na tomto webu nebo v papírové podobě, čeští cestující, kteří vstupují bez K-ETA, protože je jim ${F.ketaChildMaxAge} let nebo méně či ${F.ketaSeniorMinAge} let nebo více, nebo protože cestují s vízem.`,
      },
      {
        note: `Tento průvodce je nezávislý a není oficiálním webem. Nepřijímáme žádosti ani platby. O K-ETA žádejte pouze na ${F.officialHost} nebo v aplikaci K-ETA.`,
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
      { q: "Existuje oficiálně pověřený zprostředkovatel K-ETA?", a: "Ne. Korejská vláda uvádí, že vyřizování žádostí o K-ETA žádnému zprostředkovateli nesvěřila." },
      { q: "Mohu do K-ETA Center zavolat?", a: "K-ETA Center zpravidla neposkytuje telefonickou ani osobní podporu. Použijte [Ask Us] na oficiálním webu." },
    ],
  },

  /* ── news ── */
  {
    slug: "novinky-keta",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Novinky K-ETA: výjimka prodloužena do ${EXEMPT_UNTIL} a dřívější změny`,
    description: `Dne 23. listopadu 2026 bylo oznámeno prodloužení výjimky z K-ETA do ${EXEMPT_UNTIL}; Česká republika se jí netýká. Oficiální změny od roku 2021.`,
    related: ["vyjimka-keta-2027", "otazky-keta", "prichozi-karta-a-e-gate"],
    blocks: [
      {
        p: "Tato stránka shrnuje změny K-ETA zveřejněné na oficiálních stránkách korejské vlády, vždy s datem uvedeným oficiální stránkou. Aktualizuje se při každé revizi těchto stránek; datum poslední revize je uvedeno výše.",
      },
      { h2: `23. listopadu 2026: výjimka prodloužena do ${EXEMPT_UNTIL}` },
      {
        ul: [
          `Dočasná výjimka byla prodloužena o další rok. Prodloužené období trvá od 1. ledna 2027 do ${EXEMPT_UNTIL} (korejského času)`,
          "Prodloužení se vztahuje na země a regiony, které v současnosti výjimku mají. Oznámení je nevyjmenovává; cestujícím s výjimkou se při skenování datové stránky pasu v žádosti zobrazí upozornění",
          "Cestující s výjimkou mohou přesto o K-ETA požádat a zaplatit poplatek, například aby nemuseli předkládat příletovou kartu",
          "Již udělené K-ETA zůstávají platné do konce své platnosti. Zaplacené poplatky se nevracejí",
        ],
      },
      {
        note: "Pro cestující s českým pasem toto prodloužení nic nemění: Česká republika není na seznamu zemí s výjimkou a K-ETA zůstává povinná.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23. prosince 2025: výjimka prodloužena na celý rok 2026" },
      {
        ul: [
          "Ministerstvo spravedlnosti prodloužilo dočasnou výjimku o další rok na podporu cestovního ruchu; prodloužené období zahrnovalo celý rok 2026 (korejského času)",
          "Cestující s výjimkou, kteří chtěli využít výhod povolení K-ETA, například nepředkládat příletovou kartu, o ni mohli požádat a zaplatit poplatek",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Po ${EXEMPT_UNTIL}` },
      {
        p: "Oznámení z 23. listopadu 2026 pokrývá období do konce roku 2027 a neuvádí, co bude následovat. Pokud nedojde k dalšímu prodloužení, budou cestující ze zemí s výjimkou od 1. ledna 2028 opět potřebovat K-ETA. Kdo cestuje k tomuto datu nebo později, měl by si oznámení K-ETA prohlédnout krátce před odjezdem.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Dřívější změny" },
      {
        ul: [
          "1. září 2021: zavedení K-ETA",
          "1. září 2022: cestující z tehdejších 112 zemí způsobilých pro K-ETA potřebují K-ETA před nástupem do letadla nebo na loď směřující ze zahraničí na Čedžu (Jeju)",
          "9. ledna 2023: držitelé diplomatických a služebních pasů jsou od K-ETA osvobozeni",
          `3. července 2023: od K-ETA jsou osvobozeni bezvízoví cestující ve věku ${F.ketaChildMaxAge} let nebo méně a ${F.ketaSeniorMinAge} let nebo více a platnost se prodlužuje ze 2 na ${F.validYears} roky. U žádostí podaných od 9:00 (korejského času) tohoto dne je potvrzení o platbě zasíláno automaticky e-mailem`,
          "18. března 2024: jako účel vstupu je doplněno „Tour (Incentive Travel)“ pro cesty a setkání 10 a více osob hrazené firmou",
          "31. srpna 2025: Korejská imigrační služba otevírá na letišti Inčchon (Incheon) dočasně do prosince samostatnou vstupní přepážku pro zahraniční obchodní cestující",
          "2026 (oznámení z 11. března 2026): K-ETA Center informuje o zpoždění při doručování zpráv uživatelům Gmailu a žádá o použití jiné adresy",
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
        note: "Neuvádíme zde datum zahájení dočasné výjimky ani data prodloužení před rokem 2025. Starší oznámení již na k-eta.go.kr nejsou a tato data nebylo možné ověřit na žádné oficiální stránce.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "viz-c3-kratkodoby-pobyt",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Korejské krátkodobé vízum (C-3): kdy potřebujete vízum místo K-ETA",
    description:
      "Zamítnutá K-ETA, zablokování žádostí, práce nebo studium: v těchto případech vede cesta přes vízum. Kategorie krátkodobého víza C-3.",
    related: ["keta-zamitnuta", "delka-pobytu-korea", "caste-chyby"],
    blocks: [
      {
        p: "K-ETA existuje pouze pro cestující, kteří mohou do Koreje vstoupit bez víza. V řadě situací oficiální stránky K-ETA odkazují místo toho na vízum, o které se žádá prostřednictvím velvyslanectví nebo konzulátu Korejské republiky.",
      },
      { h2: "Kdy potřebujete vízum" },
      {
        ul: [
          "Vaše K-ETA byla zamítnuta: podle častých dotazů v takovém případě požádejte o vízum na nejbližším velvyslanectví nebo konzulátu Korejské republiky",
          "Vztahuje se na vás zablokování žádostí (3 nebo více žádostí během 6 měsíců) a musíte během této doby cestovat",
          "Hodláte pracovat, studovat nebo vykonávat jinou výdělečnou činnost",
          "Vaše státní příslušnost není osvobozena od vízové povinnosti: způsobilost pro K-ETA závisí na státní příslušnosti uvedené na datové stránce pasu. To se netýká českých pasů, které jsou od vízové povinnosti osvobozeny, a proto využívají K-ETA",
        ],
      },
      { h2: "Pokud již vízum máte" },
      {
        p: "Kdo má platné korejské vízum, K-ETA nepotřebuje. Podle oficiálních pokynů se při platném vízu pobytový status a jeho délka řídí tímto vízem, bez ohledu na to, zda máte také K-ETA.",
      },
      { h2: "Kategorie krátkodobého víza C-3" },
      {
        p: "Na portálu Korea Visa Portal je „Short Term Visit“ uvedeno pro pobyty do 90 dní a dělí se do těchto kategorií:",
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
        p: "Visa Navigator popisuje Short-Term General (C-3-1) jako kategorii pro návštěvy příbuzných, přátelská utkání, účast na akcích a setkáních, kulturu a umění, všeobecné školení, kurzy, náboženské obřady, sběr vědeckých materiálů a podobné účely. Výdělečná činnost a zaměstnání nejsou povoleny.",
      },
      {
        p: "Držitelé karty APEC Business Travel Card obdrží při vstupu status Short-Term Business (C-3-4) a mohou zůstat až 90 dní.",
      },
      { h2: "Jak požádat" },
      {
        p: "Visa Navigator uvádí tři cesty: žádost prostřednictvím zastupitelského úřadu Korejské republiky v zahraničí, žádost o elektronické vízum a žádost o potvrzení o vydání víza (Confirmation of Visa Issuance). Dostupná cesta, požadované dokumenty, poplatek a doba vyřízení závisí na státní příslušnosti a na příslušném velvyslanectví nebo konzulátu. Před podáním žádosti se informujte u nich nebo ve Visa Navigatoru.",
      },
      {
        note: "Immigration Contact Center je dostupné na čísle +82-1345. Čeština mezi nabízenými jazyky není; doporučujeme angličtinu, dostupnou od 9:00 do 22:00 (korejského času).",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Potřebuji K-ETA, pokud mám korejské vízum?", a: "Ne. Podle oficiálních častých dotazů držitelé platného korejského víza K-ETA nepotřebují." },
      { q: "Jaké dokumenty jsou potřeba pro vízum C-3?", a: "Záleží na státní příslušnosti a na příslušném velvyslanectví nebo konzulátu Korejské republiky. Informujte se u nich nebo na portálu Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-zamitnuta",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA zamítnuta: co dál?",
    description:
      "Zamítnutí automaticky neznamená, že nemůžete cestovat, online cesta je však uzavřena. Jaký je v praxi další krok.",
    related: ["viz-c3-kratkodoby-pobyt", "caste-chyby"],
    blocks: [
      {
        p: `O většině žádostí je rozhodnuto do ${DECISION}. Pokud je výsledkem zamítnutí, nemůžete v praxi vstoupit bez víza a musíte místo toho požádat o vízum.`,
      },
      {
        note: "S českým pasem je K-ETA povinná, takže zamítnutí se vás týká přímo: bez K-ETA nebo víza nebudete moci do Koreje odletět.",
      },
      { h2: "Opakovaná žádost pomáhá jen zřídka" },
      {
        p: "Kdo znovu podá stejné údaje, obdrží zpravidla stejný výsledek. Pokud bylo něco zadáno chybně, například číslo pasu, datum narození nebo jméno napsané jinak než v pasu, vyplatí se to opravit. V opačném případě vede cesta přes žádost o vízum na zastupitelském úřadu Korejské republiky v zahraničí.",
      },
      { h2: "Necestujte naslepo" },
      {
        p: "Letecké společnosti ověřují stav před nástupem do letadla. Kdo přijde na letiště se zamítnutím v systému, bude odmítnut již při odbavení, nikoli až na hranici.",
      },
      {
        note: "Zamítnutí je rozhodnutím o konkrétní žádosti, nikoli trvalým zákazem. Žádost o vízum se posuzuje samostatně a na základě vlastních dokladů.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "tranzit-pres-koreu",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Přestup v Koreji: potřebujete K-ETA?",
    description:
      "Zda při přestupu potřebujete K-ETA, závisí na tom, zda projdete vstupní kontrolou. Pobyt v tranzitním prostoru a vstup do země jsou dvě různé věci.",
    related: ["prilet-do-koreje", "tekutiny-a-powerbanky", "letiste-korea"],
    blocks: [
      {
        p: "Přestup v Inčchonu (Incheon) je jedním z nejčastějších důvodů této otázky a odpověď závisí na jediném bodu: opouštíte mezinárodní tranzitní prostor?",
      },
      { h2: "Pokud zůstanete v tranzitním prostoru" },
      {
        p: "Kdo zůstane v mezinárodním tranzitním prostoru a nastoupí na navazující let, do Koreje nevstupuje. Nepotřebuje tedy ani povolení ke vstupu, protože ke vstupu nedochází.",
      },
      { h2: "Pokud letiště opustíte" },
      {
        p: "Kdo projde vstupní kontrolou, aby si vyzvedl zapsaná zavazadla, přenocoval mimo letiště nebo si mezi dvěma lety prohlédl město, vstupuje do země. V takovém případě rozhoduje K-ETA (nebo platná výjimka u zemí s výjimkou), stejně jako při dovolené.",
      },
      { h2: "U dlouhých přestupů se situace komplikuje" },
      {
        ul: [
          "Zavazadla, která nejsou odbavena až do cílové destinace, vás nutí vstoupit do země",
          "Přestup s přenocováním v hotelu mimo letiště je vstupem",
          "Změna terminálu, která vyžaduje opětovné projití vstupní kontrolou, je vstupem",
        ],
      },
      {
        note: `Vyjasněte si to před rezervací, nikoli až u přestupní přepážky. S českým pasem, pokud existuje možnost, že letiště opustíte, požádejte o K-ETA předem a mějte povolení u sebe: platí ${F.validYears} roky, takže nepřijde nazmar.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "hranicni-kontrola-pri-priletu",
    enSlug: "border-questions",
    added: ADDED,
    title: "Co vás čeká po příletu do Koreje",
    description:
      "Vstupní kontrola, karanténa a celnice jsou tři samostatné kontroly. Kdo ví, na co se každá z nich ptá, projde za deset minut místo za hodinu.",
    related: ["prilet-do-koreje", "prichozi-karta-a-e-gate", "leky-na-cestu"],
    blocks: [
      {
        p: "Přilétající cestující procházejí třemi kontrolami, které mají na starosti tři různé orgány. Každá se ptá na něco jiného a má vlastní formuláře.",
      },
      { h2: "1. Vstupní kontrola" },
      {
        ul: [
          "Jak dlouho a kde se zdržíte",
          "Zda máte letenku pro další cestu nebo zpáteční letenku",
          "Účel návštěvy",
          "Otisky prstů a fotografie obličeje, u většiny přilétajících cestujících",
        ],
      },
      {
        p: "Zde se stanoví povolená délka pobytu. Platná K-ETA, s českým pasem povinná, vás k této přepážce dovede; o výsledku nerozhoduje.",
      },
      { h2: "2. Karanténa" },
      {
        p: `Korea kontroluje přilétající cestující kvůli produktům živočišného a rostlinného původu. Nejde o formalitu: kdo je nepřizná, riskuje podle ${QUARANTINE_LAW} pokutu až ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Celnice" },
      {
        p: `Všichni cestující předkládají prohlášení o svých osobních věcech. Zboží nad limit ${F.customsGoodsAllowance} je nutné proclít.`,
      },
      { h2: "Co mít připraveno před přistáním" },
      {
        ul: [
          "Úplnou adresu ubytování v Koreji",
          "Údaje o navazujícím letu",
          "Pravdivou odpověď na otázku po potravinách a rostlinách v zavazadlech",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Pokud si nejste jisti, zda je třeba něco přiznat, přiznejte to. Kdo přizná něco, co je nakonec povoleno, nemusí se obávat žádné sankce.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "karantena-potraviny",
    enSlug: "quarantine",
    added: ADDED,
    title: "Karanténa v Koreji: maso, rostliny a pokuta za nepřiznání",
    description: `Kdo při příletu do Koreje nepřizná produkty živočišného nebo rostlinného původu, riskuje pokutu až ${QUARANTINE_MAX_FINE}.`,
    related: ["prilet-do-koreje", "leky-na-cestu", "celni-limity-korea"],
    blocks: [
      {
        p: "Korea výrazně zpřísnila hraniční karanténu kvůli africkému moru prasat a dalším nákazám zvířat. Masné výrobky v zavazadlech jsou jednou z cest šíření těchto nemocí a pravidla se uplatňují při příletu.",
      },
      { h2: "Sankce" },
      {
        p: `Kdo nepředloží karanténní prohlášení, může být podle ${QUARANTINE_LAW} potrestán pokutou až ${QUARANTINE_MAX_FINE}. Pokuta se vztahuje na samotné nepřiznání, nikoli jen na zboží, které se ukáže jako zakázané.`,
      },
      { h2: "Co musíte přiznat" },
      {
        ul: [
          "Maso a masné výrobky všeho druhu, včetně uzených, sušených nebo konzervovaných",
          "Mléčné výrobky a vejce",
          "Čerstvé ovoce, zeleninu, semena a ořechy",
          "Rostliny, zeminu a předměty s ulpělou zeminou",
          "Živá zvířata a vše, co bylo používáno se zvířaty",
        ],
      },
      { h2: "Co cestující považují za neškodné, ale není" },
      {
        ul: [
          "Uzeniny nebo sušené maso zakoupené na odletovém letišti",
          "Domácí jídlo připravené rodinou",
          "Sušené maso v balíčcích instantních nudlí",
          "Ovoce z letadla",
        ],
      },
      { h2: "Pravidlo, které vás ochrání" },
      {
        p: "Přiznání nic nestojí. Pokud je zboží povoleno, ponecháte si ho; pokud ne, bude zničeno a věc je vyřízena. Pokuta se vztahuje na toho, kdo nepřizná, takže mlčení nikdy není nejlepší volbou.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "celni-limity-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Celní limity při vstupu do Koreje",
    description: `Obecný limit činí ${F.customsGoodsAllowance}, se samostatnými limity pro alkohol, tabák a parfém. Osoby mladší ${F.customsAgeMin} let nemají nárok na limit pro alkohol ani tabák.`,
    related: ["prilet-do-koreje", "penize-a-spropitne", "vraceni-dane-korea", "koureni-vapovani-alkohol"],
    blocks: [
      {
        p: "Celnice a karanténa jsou dvě různé věci. Karanténa se ptá, zda zboží představuje zdravotní riziko; celnice, zda je třeba zaplatit clo. Obojí se přiznává při příletu a projití jednou kontrolou neznamená splnění druhé.",
      },
      { h2: "Limity" },
      {
        ul: [
          `Zboží obecně: celková hodnota ${F.customsGoodsAllowance}`,
          `Alkohol: celkem do ${F.customsAlcoholLitres} litrů a ${F.customsAlcoholValue}, počítáno odděleně od obecného limitu`,
          `Tabák: ${F.customsCigarettes} cigaret`,
          `Parfém: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Věková hranice" },
      {
        p: `Cestující mladší ${F.customsAgeMin} let, počítáno podle roku narození, nikoli podle data narozenin, nemají nárok na limit pro alkohol ani tabák. Právě zde chybují rodiny, které počítají s využitím limitu dospívajícího dítěte.`,
      },
      { h2: "Pokud limit překročíte" },
      {
        p: "Přiznejte to. Clo a daně se vypočítají z částky nad limit. Nepřiznání zboží nad limit je samostatný problém, nezávislý na samotné dani, a vyjde dráž.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Do limitu se započítávají i nákupy v bezcelních obchodech na cestě do Koreje. Nákup v zabezpečené zóně je od limitu neosvobozuje.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "odjezd-a-navrat",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Odjezd z Koreje a návrat se stejnou K-ETA",
    description: `K-ETA platí ${F.validYears} roky pro opakované vstupy; není nutné o ni žádat před každou cestou. Při každém vstupu se znovu stanoví délka pobytu.`,
    related: ["prilet-do-koreje", "vraceni-dane-korea", "tekutiny-a-powerbanky"],
    blocks: [
      {
        p: `K-ETA platí ${F.validYears} roky a pro opakované vstupy. Krátké výjezdy z Koreje s návratem proto novou žádost nevyžadují. Každý vstup se však posuzuje samostatně a hraniční orgán pokaždé stanoví povolenou délku pobytu.`,
      },
      {
        note: `S českým pasem potřebujete K-ETA i pro tyto cesty a můžete opakovaně používat tutéž, dokud je platná. Podle oficiální stránky způsobilých zemí činí délka pobytu pro české pasy ${STAY_CZECHIA}.`,
      },
      { source: SRC_STAY },
      { h2: "Co se nevynuluje" },
      {
        ul: [
          "Samotné osvobození od vízové povinnosti: 30denní režim se opakovanými vstupy nezmění v trvalý pobyt",
          "Platnost vaší K-ETA: i nadále končí k původnímu datu",
          "Záznam o tom, jak jste ji dosud využívali",
        ],
      },
      { h2: "Opakované návštěvy vzbuzují pozornost" },
      {
        p: "Stejně jako většina zemí považuje Korea bezvízový vstup za vstup za účelem návštěvy. Kdo na několik dní vycestuje a vrací se pokaždé, když povolená délka pobytu uplyne, je v systému zaznamenán a hraniční orgán může odmítnout vstup i při platné K-ETA.",
      },
      { h2: "Co mít připraveno při opětovném vstupu" },
      {
        ul: [
          "Letenku pro další cestu nebo zpáteční letenku",
          "Adresu ubytování v Koreji",
          "Doklad o tom, že se vrátíte domů: práce, studium, rodina",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "cestovni-povoleni-srovnani",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Jaké cestovní povolení potřebujete? NZeTA, eVisitor, K-ETA, ESTA a další ve srovnání",
    description:
      "Podobné názvy, velmi odlišná pravidla. Který systém platí pro kterou destinaci, kolik stojí a jaké chyby vznikají jejich záměnou.",
    related: ["cena-keta", "delka-pobytu-korea", "oficialni-web-keta"],
    blocks: [
      {
        p: "Zvenčí se elektronická cestovní povolení zdají zaměnitelná. Nejsou. Každá země provozuje vlastní systém s vlastním seznamem způsobilých zemí, vlastní cenou a vlastním pojetím toho, čím dokument je: některá povolení jsou víza, jiná výslovně nikoli.",
      },
      {
        p: `Tato stránka ukazuje, co je čím. Pro Jižní Koreu je to K-ETA, která stojí ${F.fee}.`,
      },
      {
        note: "Jedno pravidlo platí všude: žádost se podává na webu příslušné vlády a žádný zprostředkovatel nemůže rozhodnutí urychlit. Weby, které účtují několikanásobek oficiálního poplatku, za vás vyplní tentýž formulář.",
      },
      { h2: "Jižní Korea: K-ETA" },
      {
        p: `Stojí ${F.fee} a platí ${F.validYears} roky. Některé státní příslušnosti mají dočasnou výjimku do ${EXEMPT_UNTIL}, Česká republika však mezi nimi není: s českým pasem je K-ETA nutná. Jak dlouho můžete zůstat, určuje bezvízový režim vaší státní příslušnosti, nikoli samotná K-ETA: obvykle ${STAY_RANGE}.`,
      },
      { h2: "Nový Zéland: NZeTA" },
      {
        p: "Předběžné povolení pro pasy osvobozené od vízové povinnosti, nikoli vízum. Cena se skládá ze dvou částí: poplatku za žádost a samostatného příspěvku na ochranu přírody a cestovní ruch. Proto se celkové částky podle zdroje liší.",
      },
      { h2: "Austrálie: eVisitor nebo ETA" },
      {
        p: "Austrálie používá dva systémy podle pasu. eVisitor (subclass 651) je vízum a je zdarma. ETA (subclass 601) je placená alternativa a žádá se o ni v oficiální aplikaci.",
      },
      { h2: "Spojené království: ETA" },
      {
        p: "Vztahuje se na návštěvy do 6 měsíců ve Spojeném království, na Jersey, Guernsey a ostrově Man. GOV.UK uvádí cenu 20 £. Žádá se o ni prostřednictvím oficiální služby.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Spojené státy: ESTA, a Kanada: eTA" },
      {
        p: "Obě země provozují srovnatelné systémy pro cestující osvobozené od vízové povinnosti. Jejich poplatky zde neuvádíme, protože v době psaní této stránky nebylo možné aktuální částky ověřit v oficiálních zdrojích, a zastaralá cena je horší než žádná. Ověřte je přímo na oficiálních webech, a pouze tam.",
      },
      {
        ul: [
          "Spojené státy: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Chyby, které skutečně stojí peníze" },
      {
        ul: [
          "Předpokládat, že jedno povolení pokrývá cestu po více zemích. Každou destinaci je nutné posoudit samostatně, včetně přestupu, při kterém opustíte letiště.",
          "Předpokládat, že jde o vízum. Některá povolení vízy jsou, jiná ne, a rozdíl určuje, co smíte v cílové zemi dělat.",
          "Předpokládat, že cena je konečná. Několik systémů účtuje dodatečný příspěvek nebo jinou částku podle způsobu podání žádosti.",
          "Žádat přes placeného zprostředkovatele v domnění, že to bude rychlejší. Jde o tentýž formulář a totéž rozhodnutí.",
        ],
      },
      { h2: "Ověřte svůj vlastní pas, ne shrnutí" },
      {
        p: "Seznamy způsobilých zemí se mění a kdo má dva pasy, často dostane dvě různé odpovědi. Každý z uvedených systémů nabízí oficiální způsob ověření. Použijte jej pro pas, se kterým skutečně cestujete.",
      },
    ],
  },
];
