import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Čeština – praktické stránky po příletu (překlad data/pages-practical.ts podle vzoru de-practical.ts / pt-practical.ts, 2026-12-19).
 * Čtenáři: držitelé českého cestovního pasu. Rejstřík: zdvořilé vykání / neosobní vazby, jako na stránkách MZV.
 * ⚠️ Česko NENÍ na seznamu dočasné výjimky (22 zemí/regionů, platí do EXEMPT_UNTIL) → K-ETA povinná
 *    (kromě věkové výjimky nebo vstupu na vízum). Držitelé platné K-ETA nevyplňují příchozí kartu.
 *    Česko je na seznamu 42 zemí pro e-gate.
 * ⚠️ Čísla pouze přes F. Fakta neměnit – pouze jazyk.
 * ⚠️ Žádná tvrzení o uznávání českého řidičského průkazu, o česko-korejských dohodách o zdravotním pojištění ani o doporučeních MZV ČR.
 * ⚠️ 1345 a 1330: čeština mezi jazyky není → doporučit angličtinu.
 * Fakta a zdroje: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Lokalizované zápisy. ⚠️ Hodnoty odpovídají FACTS (nevkládat jiné údaje). */
const EXEMPT_UNTIL = "31. prosince 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16. března 2026"; // = F.egateSince
const POWERBANK_SINCE = "20. dubna 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 litr"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12. října 2026";
/** Stránka přidaná 2026-11-15 (letiste-korea), ověřená v oficiálních zdrojích k tomuto datu */
const CHECKED_NEW = "15. listopadu 2026";
/** Stránka zmiňující datum konce výjimky, ověřená 2026-12-19 */
const CHECKED_EXEMPT = "19. prosince 2026";
const ADDED = "2026-12-19";

export const csPractical: PracticalPack = {
  ui: { faq: "Časté otázky", source: "Zdroj", related: "Další témata" },
  articles: [
    {
      slug: "prilet-do-koreje",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Přílet do Koreje: praktický průvodce pro držitele K-ETA a cestující s výjimkou",
      description:
        "K-ETA umožňuje nástup do letadla. Co následuje – příchozí karta, e-gate, peníze, vrácení daně, doprava, zdraví, nouzové situace – ověřeno v oficiálních zdrojích.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["prichozi-karta-a-e-gate", "vyjimka-keta-2027", "delka-pobytu-korea"],
      blocks: [
        {
          p: `K-ETA – nebo dočasná výjimka, která do ${EXEMPT_UNTIL} platí pro řadu státních příslušností, nikoli však pro českou – řeší jedinou otázku: zda lze nastoupit do letadla do Koreje bez víza. S českým cestovním pasem je K-ETA před nástupem do letadla nutná, s výjimkou osob, kterým je v den vstupu 17 let nebo méně či 65 let nebo více, a osob cestujících na vízum. K-ETA ani výjimka však neříkají, co se děje na letišti, co je možné si s sebou přivézt, jak platit, jak se pohybovat po zemi ani co dělat, když se něco pokazí. Právě tomu se věnují tyto stránky. Každá z nich byla ověřena u příslušného korejského úřadu a odkazuje na něj.`,
        },
        { h2: "Na hranici" },
        { links: ["prichozi-karta-a-e-gate", "hranicni-kontrola-pri-priletu", "karantena-potraviny", "celni-limity-korea", "vyjimka-keta-2027", "leky-na-cestu", "cestovani-s-detmi", "pas-a-udaje"] },
        { h2: "Peníze" },
        { links: ["penize-a-spropitne", "vraceni-dane-korea"] },
        { h2: "Doprava a komunikace" },
        { links: ["letiste-korea", "doprava-t-money", "rizeni-v-koreji", "telefon-a-sim-karta", "zasuvky-a-napeti", "svatky-korea"] },
        { h2: "Zdraví a bezpečnost" },
        { links: ["zdravotni-pece-korea", "tisnova-cisla-korea", "koureni-vapovani-alkohol"] },
        { h2: "Zpáteční let" },
        { links: ["tekutiny-a-powerbanky", "odjezd-a-navrat", "delka-pobytu-korea"] },
        {
          note: "Téma, kterému nevěnujeme samostatnou stránku: platnost cestovního pasu. Korejské právo vyžaduje platný cestovní pas; oficiální minimální zbývající dobu platnosti pro bezvízový vstup jsme nenašli. Letecké společnosti a tranzitní země mohou uplatňovat vlastní pravidla, proto doporučujeme ověřit si je u nich.",
        },
      ],
    },
    {
      slug: "letiste-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Hlavní mezinárodní letiště v Koreji: Incheon, Gimpo, Gimhae a Jeju",
      description:
        "Terminál v Incheonu si ověřte na elektronické letence, na vstupní formality počítejte s 1–2 hodinami, než si zarezervujete navazující spojení, a používejte pouze oficiální stanoviště taxi.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["prilet-do-koreje", "prichozi-karta-a-e-gate", "tranzit-pres-koreu", "doprava-t-money"],
      blocks: [
        {
          p: "Většina mezinárodních návštěvníků přilétá na Incheon International Airport, který provozuje Incheon International Airport Corporation. Letiště Gimpo, Gimhae (Pusan) a Jeju provozuje Korea Airports Corporation.",
        },
        { h2: "Incheon: dva terminály" },
        {
          ul: [
            "Terminál 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminál 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Pro Terminál 2 jsou uvedeny mimo jiné Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan a Delta Air Lines",
            "Pro Terminál 1 jsou uvedeny mimo jiné Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines a další zahraniční letecké společnosti",
            "Informace: 1577-2600 (7:00–22:00, celoročně)",
          ],
        },
        {
          note: "Podle letiště Incheon se skutečný terminál může lišit kvůli letům ve sdíleném označení (code-share) a dalším ujednáním mezi leteckými společnostmi. Terminál je třeba ověřit na elektronické letence.",
        },
        { h2: "Přílet do Incheonu" },
        {
          ul: [
            "Cestující přilétající do Concourse (satelitní budovy) pokračují do terminálu kyvadlovým vlakem (v provozu 24 hodin denně)",
            "Následuje hraniční kontrola. Podle pokynů letiště Incheon vyplňují příchozí kartu pouze neregistrovaní cizinci; průvodce K-ETA upřesňuje, že držitelé K-ETA ji předkládat nemusejí. S českým cestovním pasem a platnou K-ETA tedy příchozí karta nutná není; kdo je od K-ETA osvobozen kvůli věku nebo vstupuje na vízum, kartu vyplňuje",
            "Po hraniční kontrole se sjíždí eskalátorem do přízemí k výdeji zavazadel",
          ],
        },
        { h2: "Z Incheonu do města" },
        {
          ul: [
            "Letiště Incheon doporučuje počítat po přistání s 1–2 hodinami na vstupní formality při rezervaci veřejné dopravy",
            "Stanice Airport Railroad (AREX) se nacházejí v Transportation Center v podlaží -1 každého terminálu. Podle mapy linky trvá cesta z Terminálu 1 na letiště Gimpo přibližně 44 minut; v Gimpu lze přestoupit na linky metra 5 a 9, Gimpo Goldline a Seohae Line",
            "AREX spojuje také oba terminály: přibližně 6 minut, 1050 wonů – jízda je placená",
            "Jízdenky na autobus se v Terminálu 1 prodávají uvnitř u východů 4 a 9 a venku u východů 4, 6, 7, 8, 11 a 13",
            "Taxi: letiště Incheon varuje před nelegálním náborem zákazníků a nadsazeným jízdným ze strany dodávek (call-van), které se vydávají za taxi, a doporučuje využívat oficiální stanoviště taxi",
            "Odeslání zavazadel (T-Luggage): přepážka naproti odbavovacím přepážkám B ve 3. podlaží Terminálu 1 a naproti odbavovacím přepážkám H ve 3. podlaží Terminálu 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Soul)" },
        {
          p: "Gimpo International Airport se nachází na adrese 112 Haneul-gil, Gangseo-gu, Soul, a má oddělené terminály pro vnitrostátní a mezinárodní lety. Stanice Gimpo Airport spojuje Airport Railroad s linkami metra 5 a 9, Gimpo Goldline a Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Pusan)" },
        {
          p: "Gimhae International Airport se nachází v Gangseo-gu v Pusanu. Nový mezinárodní terminál byl otevřen v říjnu 2007 a rozšířen v červenci 2017. Limuzínový autobus do Seomyeonu a Bujeonu odjíždí z obou terminálů, mezinárodního i vnitrostátního, ze zastávky 3 v přízemí.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport se nachází na adrese 2 Gonghang-ro, Jeju-si, Jeju-do. Limuzínový autobus 600 zastavuje před branou 5",
            `Od 1. září 2022 musejí cestující ze zemí, na které se K-ETA vztahuje, získat K-ETA před nástupem do letadla nebo na loď směřující na Jeju ze zahraničí, pokud se na ně nevztahuje výjimka – stejně jako ve zbytku Koreje. S českým cestovním pasem je K-ETA nutná: Česko není na seznamu dočasné výjimky (platné do ${EXEMPT_UNTIL} pro jiné státní příslušnosti)`,
            "Pro Jeju navíc existuje zvláštní bezvízový režim pro turistiku a tranzit s přímým mezinárodním letem nebo lodí, s pobytem 30 dní omezeným na ostrov. Některé státní příslušnosti jsou vyloučeny; seznam zveřejňuje Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Registrace k e-gate v den příletu – možná i pro cestující s českým cestovním pasem – je popsána na stránce věnované příchozí kartě a e-gate.",
        },
      ],
      faq: [
        { q: "Na který terminál v Incheonu přiletím?", a: "Záleží na letecké společnosti a u letů ve sdíleném označení se to může lišit. Podle letiště Incheon je třeba terminál ověřit na elektronické letence." },
        { q: "Jak se přesunout mezi Terminálem 1 a Terminálem 2 v Incheonu?", a: "Vlakem Airport Railroad. Letiště Incheon uvádí přibližně 6 minut a jízdné 1050 wonů; jízda je placená." },
      ],
    },
    {
      slug: "prichozi-karta-a-e-gate",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Příchozí karta a e-gate v Koreji: kdo co vyplňuje a kdo projde rychleji",
      description: `Bez K-ETA se vyplňuje příchozí karta (online již ${F.earrivalDaysBefore} dny předem). Od ${EGATE_SINCE} mohou e-gate využívat cestující od ${F.egateMinAge} let z ${F.egateCountries} zemí, včetně Česka.`,
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "cestovani-s-detmi", "vyjimka-keta-2027"],
      blocks: [
        {
          p: "Průběh příletu do Koreje určují dvě věci a ani jedna z nich není samotná K-ETA: zda je nutné předložit příchozí kartu a zda je možné místo přepážek s úředníkem použít automatické brány.",
        },
        { h2: "Kdo musí předložit příchozí kartu" },
        {
          p: "V zásadě předkládají příchozí kartu při vstupu do Koreje všichni cizinci. Hlavní výjimkou pro návštěvníky je platná K-ETA: kdo ji má a vstupuje bez víza, kartu vyplňovat nemusí. Všichni ostatní ano – včetně těch, kdo K-ETA nepotřebují. Pro cestující s českým cestovním pasem to v současnosti znamená: s platnou K-ETA se příchozí karta nevyplňuje; bez K-ETA (například kvůli věkové výjimce) nebo s vízem je karta nutná.",
        },
        {
          ul: [
            `Státní příslušníci zemí s dočasnou výjimkou z K-ETA (do ${EXEMPT_UNTIL}; Česko mezi ně nepatří) – karta nutná`,
            `Nezletilí do ${F.ketaChildMaxAge} let a dospělí od ${F.ketaSeniorMinAge} let, osvobození od K-ETA kvůli věku – karta nutná`,
            "Držitelé víza – karta nutná (i když mají zároveň K-ETA, pokud vstupují na vízum)",
            "Držitelé platné K-ETA vstupující bez víza, například cestující s českým cestovním pasem, kteří ji získali – bez karty",
          ],
        },
        {
          note: "Korejské úřady uvádějí, že cestující osvobození od K-ETA – kvůli státní příslušnosti nebo věku – o ni přesto mohou požádat, zaplatit poplatek a vyhnout se tak příchozí kartě. Zda se to vyplatí, je osobní volba: samotná karta je zdarma a vyplní se za několik minut.",
        },
        { h2: "e-Arrival card (elektronická příchozí karta)" },
        {
          ul: [
            `Vyplňuje se na e-arrivalcard.go.kr od ${F.earrivalDaysBefore} dnů před příletem, počítáno podle korejského času a včetně dne příletu (přílet 31.: odeslání 29., 30. nebo 31.)`,
            "Je zdarma. Oficiální web funguje v prohlížeči na počítači i chytrém telefonu; aplikace neexistuje",
            "Má stejnou platnost jako papírová karta, která zůstává k dispozici pro ty, kdo jí dávají přednost",
            `Pozbývá platnosti ${F.earrivalValidHours} hodin po odeslání a s hraniční kontrolou: pro každý vstup se vyplňuje nová`,
            "Lze ji vyplnit i po přistání, pokud jste ještě nedošli k přepážce hraniční kontroly",
            "Jde o jiný systém než K-ETA. Weby, které nabízejí obojí za úplatu, nejsou oficiální",
          ],
        },
        { source: { label: "Korejské ministerstvo spravedlnosti — průvodce e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Korejské ministerstvo spravedlnosti — kdo musí vyplnit e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Otisky prstů a fotografie" },
        {
          p: `Cizincům od ${F.biometricsMinAge} let se při vstupu snímají otisky obou ukazováčků a pořizuje se fotografie obličeje. Osoby mladší ${F.biometricsMinAge} let jsou osvobozeny.`,
        },
        { source: { label: "Korea Immigration Service — ověřování otisků prstů cizinců", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "e-gate pro návštěvníky při příletu" },
        {
          p: `Od ${EGATE_SINCE} se mohou návštěvníci od ${F.egateMinAge} let vstupující bez víza z ${F.egateCountries} zemí a regionů zaregistrovat při příletu a poté používat automatické vstupní brány. Česko mezi ně patří: seznam zahrnuje státy EU a schengenského prostoru a dále mimo jiné Spojené království, Kanadu, Japonsko, Tchaj-wan, Hongkong, Macao, Singapur, Spojené arabské emiráty, Mexiko, Austrálii a Nový Zéland. Spojené státy na seznamu nejsou.`,
        },
        {
          ul: [
            "Registrační přepážky se nacházejí v příletových zónách letišť Incheon (Terminály 1 a 2) a Jeju",
            "Postup: načtení cestovního pasu, registrace otisků prstů, registrace obličeje – a poté průchod branou",
            "Po registraci lze brány používat i při dalších cestách, včetně jiných letišť",
          ],
        },
        { h2: "e-gate při odletu" },
        {
          p: `Při odletu je to jednodušší: krátkodobí návštěvníci od ${F.egateMinAge} let mohou odletové e-gate používat bez předchozí registrace.`,
        },
        { source: { label: `Tisková zpráva korejského ministerstva spravedlnosti, 16. března 2026 — e-gate při příletu otevřeny pro ${F.egateCountries} zemí (korejsky, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Použití e-gate nemění délku pobytu. Povolená doba pobytu se nadále řídí bezvízovým režimem pro vaši zemi a k branám nedává přístup K-ETA.",
        },
      ],
      faq: [
        {
          q: "Potřebuji s českým cestovním pasem a K-ETA příchozí kartu?",
          a: "Ne. Držitelé platné K-ETA, kteří vstupují bez víza, příchozí kartu nevyplňují. Potřebují ji cestující bez K-ETA – státní příslušníci zemí s dočasnou výjimkou, nezletilí a senioři osvobození kvůli věku – a držitelé víza, a to online (e-Arrival card) nebo v papírové podobě.",
        },
        {
          q: "Mohou čeští občané při příletu do Koreje používat e-gate?",
          a: `Ano. Česko patří mezi ${F.egateCountries} zemí a regionů, jejichž státní příslušníci od ${F.egateMinAge} let vstupující bez víza se mohou od ${EGATE_SINCE} zaregistrovat při příletu do Incheonu nebo na Jeju a poté brány používat. Spojené státy na seznamu nejsou.`,
        },
        {
          q: "Je e-Arrival card totéž co K-ETA?",
          a: `Ne. e-Arrival card je bezplatné vstupní prohlášení platné pro jeden vstup; K-ETA je placené cestovní povolení s platností až ${F.validYears} roky. Oficiální web to výslovně uvádí.`,
        },
      ],
    },
    {
      slug: "tekutiny-a-powerbanky",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Zpáteční let z Koreje: pravidlo ${LIQUID_ML} a nejvýše ${F.powerBankMax} powerbanky`,
      description: `Příruční zavazadlo: tekutiny v nádobách do ${LIQUID_ML} v sáčku o objemu ${LIQUID_BAG}. Od ${POWERBANK_SINCE} nejvýše ${F.powerBankMax} powerbanky na osobu, bez nabíjení na palubě.`,
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "vraceni-dane-korea", "leky-na-cestu"],
      blocks: [
        {
          p: "Pravidla pro tekutiny při bezpečnostní kontrole na korejských letištích jsou známá mezinárodní pravidla. Novinka roku 2026 se týká powerbank: Korea nyní uplatňuje jedno z nejpřísnějších pravidel, které bylo přijato jako mezinárodní norma.",
        },
        { h2: "Tekutiny v příručním zavazadle (mezinárodní lety)" },
        {
          ul: [
            `Každá nádoba nejvýše ${LIQUID_ML} – rozhoduje objem nádoby, nikoli množství, které v ní zbývá`,
            `Všechny nádoby v průhledném, opakovaně uzavíratelném plastovém sáčku o objemu nejvýše ${LIQUID_BAG} na osobu`,
            "Patří sem i tekuté nebo gelové potraviny – včetně gochujangu a kimči",
            "Na vnitrostátních letech v Koreji limit pro tekutiny neplatí",
          ],
        },
        { h2: "Výjimky" },
        {
          ul: [
            `Potřeby pro kojence a děti do ${F.babyItemsMaxAge} let – mléko, voda, džusy, dětská výživa, vlhčené ubrousky – v množství potřebném na let`,
            `Tekuté léky nad ${LIQUID_ML} (například inzulin) s lékařským potvrzením nebo receptem v korejštině či angličtině, v množství potřebném na palubě; zbytek patří do odbaveného zavazadla`,
            "Tekutiny zakoupené v duty free v libovolném množství, ale pouze v zapečetěném sáčku z duty free, neotevřeném až do nástupu na let do cílové destinace",
          ],
        },
        {
          note: "Při přestupu na jiném letišti platí pravidla daného letiště a tekutiny tam mohou být odebrány, i když je Incheon propustil. Před nákupem v duty free pro navazující let doporučujeme ověřit si situaci u letecké společnosti.",
        },
        { source: { label: "Incheon International Airport — zakázané předměty a předměty s omezením (korejsky)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — časté otázky k předmětům s omezením (korejsky)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Powerbanky od ${POWERBANK_SINCE}` },
        {
          ul: [
            `Nejvýše ${F.powerBankMax} powerbanky na osobu, každá do ${F.powerBankWh}`,
            "Powerbanky mezi 100 a 160 Wh vyžadují souhlas letecké společnosti; nad 160 Wh nejsou povoleny",
            "Pouze v příručním zavazadle – v odbaveném zavazadle powerbanky povoleny nejsou",
            "Na palubě se powerbanka nesmí nabíjet ani používat k nabíjení telefonu či jiných zařízení",
          ],
        },
        {
          p: "Korea pravidlo zavedla po požáru powerbanky na palubě letadla Air Busan v lednu 2025. Mezinárodní organizace pro civilní letectví (ICAO) je 27. března 2026 začlenila do svých norem pro nebezpečné zboží. Některé země již uplatňují přísnější pravidla, proto doporučujeme ověřit si limity své letecké společnosti i pro zpáteční let.",
        },
        { source: { label: "Korejské ministerstvo území, infrastruktury a dopravy — pravidla pro powerbanky, 8. dubna 2026 (korejsky)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Občas se lze dočíst, že korejská letiště díky novým skenerům limit pro tekutiny zmírnila. Na webech ministerstva dopravy ani letiště Incheon jsme pro to potvrzení nenašli: nadále je tam uvedeno pravidlo ${LIQUID_ML} a doporučujeme se jím řídit.`,
        },
      ],
      faq: [
        {
          q: "Mohu si vzít kimči do příručního zavazadla?",
          a: `Pouze v nádobách do ${LIQUID_ML} v sáčku o objemu ${LIQUID_BAG} – letiště Incheon je považuje za tekutou potravinu. Větší množství patří do odbaveného zavazadla.`,
        },
        {
          q: "Kolik powerbank si lze vzít na let z Koreje?",
          a: `Od ${POWERBANK_SINCE}: nejvýše ${F.powerBankMax} na osobu, každou do ${F.powerBankWh}, pouze v příručním zavazadle, a během letu je nelze nabíjet ani používat.`,
        },
      ],
    },
    {
      slug: "penize-a-spropitne",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Peníze v Koreji: won, karty, spropitné a hotovost nad ${F.cashDeclareOver}`,
      description: `Karty se přijímají téměř všude, na trzích se často platí hotově, spropitné se nedává. Hotovost a šeky nad ${F.cashDeclareOver} je nutné při vstupu přihlásit.`,
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "vraceni-dane-korea", "doprava-t-money"],
      blocks: [
        { p: "Měnou Koreje je won (KRW, ₩). V oběhu jsou bankovky v hodnotě 1000, 5000, 10 000 a 50 000 wonů a mince v hodnotě 10, 50, 100 a 500 wonů." },
        { h2: "Karty a hotovost" },
        {
          ul: [
            "Podle Korea Tourism Organization se karty Visa, Mastercard, American Express, JCB a UnionPay přijímají ve většině obchodů, hotelů a obchodních domů",
            "Na tradičních trzích a u pouličních stánků se často přijímá pouze hotovost, proto je vhodné ji mít u sebe",
            "Dobíjecí předplacené dopravní karty, jako je T-money, slouží také jako platební prostředek v zapojených provozovnách označených logem karty",
            "Peníze lze směnit v bance nebo u autorizovaného směnárníka; banky mají zpravidla otevřeno v pracovní dny od 9:00 do 16:00",
          ],
        },
        { source: { label: "Korea Tourism Organization — měna a směna", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Spropitné" },
        {
          p: "Korea Tourism Organization je jednoznačná: v Koreji spropitné není nutné ani očekávané. Voda navíc a doplňování příloh v restauraci jsou zdarma.",
        },
        { source: { label: "Korea Tourism Organization — korejská kuchyně", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Více než ${F.cashDeclareOver} u sebe` },
        {
          p: `Pokud zahraniční měna, bankovky ve wonech a šeky – včetně bankovních šeků ve wonech –, které máte u sebe, přesahují v souhrnu ${F.cashDeclareOver}, je povinné je při vstupu přihlásit celníkům. V celním prohlášení se zaškrtne bod 3 a uvede se částka; celní úřad vystaví potvrzení o přihlášení. Potvrzení již nelze vystavit po opuštění vstupní zóny, proto je třeba prohlášení učinit při příletu.`,
        },
        {
          ul: [
            "Jde o ohlašovací povinnost, nikoli o limit – lze přivézt i více, pokud je částka přihlášena",
            `Za nepřihlášení hrozí správní pokuta až ${F.cashAdminFineMax}`,
            `Pokud nepřihlášená částka přesáhne ${F.cashCriminalOver}, jde o trestný čin (až jeden rok odnětí svobody nebo peněžitý trest)`,
            "Při odjezdu mohou návštěvníci bez nového prohlášení vyvézt až částku přihlášenou při vstupu",
          ],
        },
        { source: { label: "Korea Customs Service — přihlášení zahraniční měny", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Zákon o devizových transakcích (Foreign Exchange Transactions Act) (korejsky)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Dává se v korejských restauracích spropitné?", a: "Ne. Podle Korea Tourism Organization není v Koreji spropitné nutné ani očekávané." },
        {
          q: "Kolik hotovosti lze přivézt do Koreje?",
          a: `Horní limit neexistuje. Pokud však zahraniční měna, bankovky ve wonech a šeky přesahují v souhrnu ${F.cashDeclareOver}, je nutné částku při vstupu přihlásit celníkům.`,
        },
      ],
    },
    {
      slug: "vraceni-dane-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Vrácení daně v Koreji: od ${F.taxRefundMin} – i přímo v obchodě`,
      description: `Návštěvníci získají vrácení DPH od ${F.taxRefundMin} za nákup. Přímo v obchodě: pod ${F.immediateRefundPerPurchase} za nákup, ${F.immediateRefundTotal} za cestu.`,
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "penize-a-spropitne", "tekutiny-a-powerbanky"],
      blocks: [
        {
          p: "V Koreji ceny zahrnují DPH. Zahraniční návštěvníci mohou získat její vrácení u zboží, které si odvážejí domů, pokud nakupují v zapojeném obchodě tax free a zboží opustí Koreu ve stanovené lhůtě.",
        },
        { h2: "Kdo má nárok" },
        {
          ul: [
            "Osoby bez bydliště v Koreji – Korea Tourism Organization je popisuje jako cizince pobývající v Koreji méně než šest měsíců",
            "Nárok nemají osoby s bydlištěm v Koreji, firmy ani diplomatický a vojenský personál vyslaný do Koreje",
          ],
        },
        { h2: "Pravidla" },
        {
          ul: [
            `Nejméně ${F.taxRefundMin} za nákup (včetně daně) v obchodě, který nabízí nákupy tax free`,
            `Zboží musí opustit Koreu do ${F.taxRefundExportMonths} měsíců od nákupu`,
            "Vyloučeny jsou tabákové výrobky, léky způsobující závislost a zboží, na které se vztahuje zákaz dovozu nebo vývozu",
          ],
        },
        { h2: "Okamžité vrácení v obchodě" },
        {
          p: `Mnoho obchodů odečte daň přímo u pokladny. To je možné pouze tehdy, je-li každý nákup nižší než ${F.immediateRefundPerPurchase} a nákupy s okamžitým vrácením nepřesáhnou za celou cestu v souhrnu ${F.immediateRefundTotal}. Nad těmito limity je nutné o vrácení požádat dodatečně.`,
        },
        { h2: "Vrácení na letišti nebo ve městě" },
        {
          ul: [
            "Při odletu z Koreje je třeba mít po ruce cestovní pas, účtenky a zboží (neotevřené a nepoužité) – celní úřad může požádat o jejich předložení",
            "Na letištích s celními kiosky se do kiosku zadávají údaje z cestovního pasu a účtenek; k celní přepážce je nutné jít pouze v případě, že jste vybráni ke kontrole",
            `Přepážky pro vrácení daně ve městě přijímají účtenky do ${F.downtownRefundCap} za kus; na letištích a v trajektových terminálech limit neplatí`,
          ],
        },
        { source: { label: "Korea Customs Service — vrácení daně", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — duty free a vrácení daně", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Zvláštní pravidla k DPH pro zahraniční turisty – prezidentské nařízení (korejsky)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Výši vrácené částky je třeba ověřit v obchodě, nikoli v průvodci: závisí na nákupu a na poskytovateli vrácení daně a oficiální tabulku, kterou bychom mohli převzít, jsme nenašli.",
        },
      ],
      faq: [
        { q: "Od jaké částky mám v Koreji nárok na vrácení DPH?", a: `Od ${F.taxRefundMin} za nákup včetně daně v zapojeném obchodě tax free.` },
        {
          q: "Lze daň vrátit přímo v obchodě?",
          a: `Ano, v obchodech, které tuto službu nabízejí – pokud je nákup nižší než ${F.immediateRefundPerPurchase} a okamžitá vrácení za cestu nepřesáhnou v souhrnu ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "leky-na-cestu",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Léky na cestu do Koreje: co vyžaduje povolení před odjezdem",
      description: `Běžné léky: až ${F.medsBottles} balení nebo ${F.medsMonths} měsíce léčby. Léky na ADHD, kodein, prášky na spaní a další kontrolované látky pouze s povolením.`,
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "zdravotni-pece-korea", "tekutiny-a-powerbanky"],
      blocks: [
        {
          p: "Většina cestujících si veze několik balení běžných léků a nemusí se ničeho obávat. Menšina si však veze něco, co je podle korejského práva kontrolovanou látkou – často lék, který je v jejich zemi zcela běžný – a v takovém případě je nutné povolení před odjezdem, nikoli prohlášení na letišti.",
        },
        { h2: "Běžné léky pro osobní potřebu" },
        {
          ul: [
            `Až ${F.medsBottles} balení nebo až ${F.medsMonths} měsíce léčby podle předepsaného dávkování`,
            `Započítávají se do celního osvobození ${F.customsGoodsAllowance} – nepřičítají se k němu`,
            "Některé léky, které celní úřad považuje za rizikové z hlediska zneužití (například některé léky na erektilní dysfunkci), jsou omezeny na předpis korejského lékaře",
          ],
        },
        { source: { label: "Celní úřad Incheon — léky při vstupu (korejsky)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Léky s omamnými nebo psychotropními látkami" },
        {
          p: "Obsahuje-li lék omamnou nebo psychotropní účinnou látku, korejské právo s ním tak zachází – i když je ve vaší zemi volně prodejný nebo předepsaný lékařem. Kdo jej doveze bez předchozího povolení Ministerstva pro bezpečnost potravin a léčiv (MFDS), může být trestně stíhán.",
        },
        {
          p: "Korejský celní úřad uvádí mimo jiné tyto účinné látky:",
        },
        {
          ul: [
            "Kodein, morfin, oxykodon, tapentadol, metadon",
            "Metylfenidát a amfetaminy – běžné léky na ADHD",
            "Zolpidem, alprazolam, diazepam, lorazepam, klonazepam – prášky na spaní a léky proti úzkosti",
            "Dextrometorfan – obsažený v některých lécích proti kašli a nachlazení",
          ],
        },
        { h2: "Jak získat povolení" },
        {
          ul: [
            "Žádá se před odjezdem online u MFDS prostřednictvím portálu nedrug.mfds.go.kr (žádost o dovoz omamných látek pro osobní léčebné použití)",
            "Je nutná kopie cestovních dokladů, dokument s uvedením léku, množství, délky pobytu a účelu a lékařská diagnóza (od korejského nebo zahraničního zdravotnického zařízení) – nebo vývozní povolení vydané vládou země odjezdu",
            "Pravidlo platí stejně pro Korejce i cizince",
          ],
        },
        { source: { label: "Korea Customs Service — léky s omamnými látkami (korejsky)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministerstvo pro bezpečnost potravin a léčiv (MFDS) — dovoz omamných látek pro osobní léčebné použití", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Konopí a CBD" },
        {
          p: "Dovoz jakéhokoli výrobku z konopí do Koreje – včetně CBD oleje a náplní do elektronických cigaret – je trestný čin. To platí i tehdy, jsou-li tyto výrobky ve vaší zemi legální.",
        },
        {
          note: "Nevíme, jak dlouho MFDS o žádosti rozhoduje: lhůty vyřízení nezveřejňuje. Doporučujeme podat žádost co nejdříve a v případě pochybností, zda je účinná látka kontrolovaná, se před odjezdem informovat u MFDS.",
        },
      ],
      faq: [
        {
          q: "Lze do Koreje přivézt léky na ADHD?",
          a: "Metylfenidát a amfetaminy jsou v Koreji kontrolované látky. Před odjezdem je nutné povolení Ministerstva pro bezpečnost potravin a léčiv, o které se žádá online s lékařskou diagnózou.",
        },
        {
          q: "Je CBD olej v Koreji povolen?",
          a: "Ne. Podle korejského celního úřadu je dovoz jakéhokoli výrobku z konopí, včetně CBD oleje a náplní do elektronických cigaret, trestný čin.",
        },
      ],
    },
    {
      slug: "koureni-vapovani-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Kouření, elektronické cigarety a alkohol v Koreji: od ${F.customsAgeMin} let podle roku narození, pokuta ${F.smokingFine}`,
      description: `Alkohol a tabák lze kupovat od roku, v němž člověk dovrší ${F.customsAgeMin} let. Kouření nebo vapování tam, kde je zakázáno, stojí ${F.smokingFine}. Limit alkoholu v krvi: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "rizeni-v-koreji", "penize-a-spropitne"],
      blocks: [
        { h2: "Minimální věk" },
        {
          p: `Prodej alkoholu a tabáku osobám mladším ${F.customsAgeMin} let je zakázán. V Koreji se věk pro tento účel počítá podle roku narození: od 1. ledna roku, v němž člověk dovrší ${F.customsAgeMin} let, je považován za dospělého. Prodejci musí ověřovat věk a totožnost, proto je vhodné mít u sebe cestovní pas.`,
        },
        { source: { label: "Zákon o ochraně mládeže (Juvenile Protection Act) (korejsky)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Kde se nesmí kouřit" },
        {
          p: "Velká část veřejných prostor je ze zákona nekuřácká. Zákon o podpoře zdraví (National Health Promotion Act) prohlašuje za nekuřácké zóny celé budovy, mimo jiné:",
        },
        {
          ul: [
            "Čekárny a nástupiště letišť, železničních stanic a autobusových terminálů, podchody a větší dopravní prostředky",
            "Hotely a další turistická ubytovací zařízení",
            "Restaurace, kavárny a pekárny nad určitou plochu",
            "Nemocnice, školy a veřejné toalety",
            "Další místa stanovená obcemi vyhláškou – často parky, autobusové zastávky a ulice",
          ],
        },
        {
          p: `Kdo kouří v nekuřácké zóně, zaplatí pokutu ${F.smokingFine} (v zónách stanovených obcemi až do této výše).`,
        },
        { h2: "Také elektronické cigarety" },
        {
          p: "Od 24. dubna 2026 považuje korejské právo za tabák také výrobky s přírodním nebo syntetickým nikotinem. Ministerstvo zdravotnictví potvrzuje, že na elektronické cigarety se syntetickým nikotinem se vztahují stejné zákazy jako na cigarety.",
        },
        { source: { label: "Korejské ministerstvo zdravotnictví a sociálních věcí — elektronické cigarety se syntetickým nikotinem, 23. června 2026 (korejsky)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Zákon o podpoře zdraví (National Health Promotion Act) (korejsky)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkohol na veřejnosti" },
        {
          p: "Celostátní zákaz konzumace alkoholu na veřejnosti neexistuje. Obce však mohou vyhláškou vymezit zóny, kde je alkohol zakázán, s pokutami až 100 000 wonů, proto je v parcích a na podobných místech vhodné všímat si značení.",
        },
        { h2: "Alkohol za volantem" },
        {
          p: `Limit je ${BAC} alkoholu v krvi a platí pro jízdní kola stejně jako pro automobily.`,
        },
        { source: { label: "Korejský zákon o silničním provozu (Road Traffic Act) (korejsky)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Na dovoz cigaret a alkoholu do Koreje se vztahuje celní osvobození (${F.customsCigarettes} cigaret; alkohol do ${F.customsAlcoholLitres} litrů a ${F.customsAlcoholValue}); cestující mladší ${F.customsAgeMin} let nemají osvobození ani na jedno z toho.`,
        },
      ],
      faq: [
        { q: "Od kolika let lze v Koreji pít alkohol?", a: `Od ${F.customsAgeMin} let, počítáno podle roku narození: od 1. ledna roku, v němž člověk dovrší ${F.customsAgeMin} let, lze kupovat alkohol a tabák.` },
        { q: "Lze vapovat tam, kde je kouření zakázáno?", a: "Ne. Elektronické cigarety, včetně náplní se syntetickým nikotinem, se považují za tabák a v nekuřáckých zónách se nesmějí používat." },
      ],
    },
    {
      slug: "cestovani-s-detmi",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Cestování do Koreje s dětmi: do ${F.ketaChildMaxAge} let bez K-ETA, ale s příchozí kartou`,
      description: `Nezletilí, kterým je v den vstupu nejvýše ${F.ketaChildMaxAge} let, nepotřebují K-ETA, ale potřebují příchozí kartu. Co platí pro rodiny na hranici a v letadle.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["prilet-do-koreje", "prichozi-karta-a-e-gate", "tekutiny-a-powerbanky", "vyjimka-keta-2027"],
      blocks: [
        { h2: "K-ETA: věková výjimka" },
        {
          p: `Od 3. července 2023 jsou cestující, kterým je v den vstupu do Koreje ${F.ketaChildMaxAge} let nebo méně – nebo ${F.ketaSeniorMinAge} let či více –, osvobozeni od povinnosti K-ETA. Rozhoduje věk v den vstupu: kdo před příletem dovrší 18 let, potřebuje vlastní K-ETA, pokud se na jeho státní příslušnost nevztahuje dočasná výjimka do ${EXEMPT_UNTIL}. To není případ českých cestovních pasů: s českým cestovním pasem potřebuje osmnáctiletý cestující vlastní K-ETA.`,
        },
        { source: { label: "K-ETA — oznámení o věkové výjimce (korejsky)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Příchozí karta zůstává povinná" },
        {
          p: "Protože osvobození nezletilí nemají K-ETA, musí předložit příchozí kartu – online prostřednictvím e-Arrival card, nebo v papírové podobě. To platí i tehdy, když rodiče cestují s K-ETA, a kartu proto nevyplňují. Děti mladší 14 let nemohou být hlavním žadatelem, kartu za dítě proto vyplní jeden z rodičů; skupinové registrace s více než 9 osobami jsou možné pouze z počítače.",
        },
        {
          p: "Podle oficiálního oznámení K-ETA mohou cestující osvobození kvůli věku přesto o K-ETA požádat (a zaplatit poplatek), chtějí-li využít jejích výhod, například upuštění od příchozí karty.",
        },
        { source: { label: "Korejské ministerstvo spravedlnosti — kdo musí vyplnit e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Na hraniční kontrole" },
        {
          ul: [
            `Osoby mladší ${F.biometricsMinAge} let při vstupu neposkytují otisky prstů ani fotografii obličeje`,
            `e-gate při příletu jsou určeny pouze pro návštěvníky od ${F.egateMinAge} let – rodiny se proto často rozdělí: dospělí projdou automatickou branou, děti přepážkou s úředníkem`,
          ],
        },
        { h2: "Na zpátečním letu" },
        {
          p: `Potřeby pro děti do ${F.babyItemsMaxAge} let – mléko, voda, džusy, dětská výživa, vlhčené ubrousky – lze vzít do kabiny nad limit ${LIQUID_ML}, v množství potřebném na let.`,
        },
        {
          note: "Žádnou oficiální korejskou povinnost předkládat souhlas rodičů, cestuje-li nezletilý sám nebo jen s jedním z rodičů, jsme nenašli. Letecké společnosti nebo úřady země odjezdu jej však mohou vyžadovat, proto doporučujeme ověřit si to u nich.",
        },
      ],
      faq: [
        { q: "Potřebuje mé dítě K-ETA do Koreje?", a: `Ne, pokud je mu v den vstupu ${F.ketaChildMaxAge} let nebo méně. Kdo má v den vstupu dovršených 18 let, potřebuje vlastní K-ETA – s českým cestovním pasem ano, protože Česko není na seznamu dočasné výjimky (platné do ${EXEMPT_UNTIL} pro jiné státní příslušnosti).` },
        { q: "Potřebuje mé dítě příchozí kartu?", a: "Ano. Nezletilí bez K-ETA předkládají příchozí kartu, i když rodiče K-ETA mají; jeden z rodičů ji za ně může vyplnit na webu e-Arrival card." },
      ],
    },
    {
      slug: "doprava-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Doprava v Koreji: T-money, autobusy bez hotovosti a soulská Climate Card",
      description: "Jedna předplacená karta funguje téměř všude. Mnoho autobusů nepřijímá hotovost a od 1. října 2026 platí soulská Climate Card pouze v rámci Soulu.",
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "penize-a-spropitne", "telefon-a-sim-karta"],
      blocks: [
        {
          p: "Korea je jednou z mála zemí, kde lze s jedinou předplacenou kartou jezdit téměř všude autobusem, metrem i taxi. Pro návštěvníky je nejužitečnější si ji pořídit hned první den.",
        },
        { h2: "Karty T-money a EZL" },
        {
          ul: [
            "Podle Korea Tourism Organization fungují karty T-money a EZL prakticky ve veškeré veřejné dopravě v Koreji: v metru, městských autobusech, expresních a meziměstských autobusech, taxi a vlacích",
            "Prodávají se v obchodech se smíšeným zbožím (convenience stores) po celé zemi a na informačních přepážkách soulského metra (linky 1–8); samotná karta stojí 3000–5000 wonů",
            "Dobíjejí se v automatech v metru nebo v obchodech se smíšeným zbožím",
            "Kdo platí kartou, získá slevu při přestupu mezi autobusem a metrem; kdo platí hotově, nikoli",
          ],
        },
        { source: { label: "Korea Tourism Organization — dopravní karty", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Mnoho autobusů nepřijímá hotovost" },
        {
          p: "Korejská města přecházejí na bezhotovostní autobusovou dopravu. Soul uvádí 183 bezhotovostních linek (leden 2026), zatímco jiné soulské autobusy hotovost ještě přijímají. Podle Korea Tourism Organization jezdí všechny městské autobusy v Incheonu, Tegu a Kwangdžu bez hotovosti. Také pravidla pro bezplatné přestupy se liší město od města: Soul umožňuje až čtyři bezplatné přestupy, Pusan dva.",
        },
        { source: { label: "Magistrát města Soulu — bezhotovostní autobusové linky, leden 2026 (korejsky)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — městské autobusy", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Krátkodobé jízdenky soulské Climate Card" },
        {
          ul: [
            "Jízdenky s neomezeným počtem jízd na 1, 2, 3, 5 nebo 7 dní za 5000 až 20 000 wonů, na fyzické kartě, která stojí 3000 wonů",
            "Platnost jízdenky začíná nabitím – nelze ji nabít předem na pozdější datum",
            "Od 1. října 2026 platí v metru v rámci Soulu, v městských a místních autobusech registrovaných v Soulu (včetně nočních a okružních) a pro výstup v Terminálech 1 a 2 letiště Incheon",
            "Dříve zahrnuté oblasti mimo Soul – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju a další – již zahrnuty nejsou",
            "Od 17. března 2026 přijímají nové automaty na linkách 1–8 soulského metra zahraniční karty Visa a Mastercard pro nákup a dobití jízdenky, s průměrným poplatkem 3,7 %",
          ],
        },
        { source: { label: "Magistrát města Soulu — rozsah platnosti jízdenek Climate Card od 1. října 2026 (korejsky)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Magistrát města Soulu — zahraniční karty v automatech od 17. března 2026 (korejsky)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Některé anglické stránky, včetně oficiálních, dosud popisují dřívější rozsah platnosti Climate Card a uvádějí, že zahraniční karty nelze použít. Aktuální informace obsahují výše uvedená oznámení magistrátu města Soulu z října 2026.",
        },
      ],
      faq: [
        { q: "Funguje T-money i mimo Soul?", a: "Ano. Podle Korea Tourism Organization fungují karty T-money a EZL prakticky ve veškeré veřejné dopravě v zemi, včetně taxi a vlaků." },
        { q: "Lze v Koreji platit v autobusu hotově?", a: "Ne vždy. Mnoho městských autobusů hotovost nepřijímá – 183 linek v Soulu a podle Korea Tourism Organization všechny městské autobusy v Incheonu, Tegu a Kwangdžu. Doporučujeme si nejprve pořídit dopravní kartu." },
      ],
    },
    {
      slug: "telefon-a-sim-karta",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM nebo eSIM v Koreji: nezapomeňte cestovní pas",
      description: "Korejští mobilní operátoři musí ověřovat totožnost – u návštěvníků podle cestovního pasu. Kde koupit předplacené SIM karty a eSIM a co se mění v roce 2026.",
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "doprava-t-money", "tisnova-cisla-korea"],
      blocks: [
        { h2: "Kde koupit" },
        {
          ul: [
            "Roamingová centra korejských mobilních operátorů na hlavních mezinárodních letištích – Incheon, Gimpo, Gimhae a Jeju – prodávají předplacené SIM karty (USIM) a vydávají karty objednané online",
            "V Terminálu 1 v Incheonu mají všichni tři operátoři v příletovém podlaží roamingová centra otevřená 24 hodin denně",
            "Fyzické USIM prodávají také velké řetězce obchodů se smíšeným zbožím, dostupnost se však liší obchod od obchodu",
            "eSIM se kupují online a aktivují pomocí QR kódu – předem je vhodné ověřit, zda telefon eSIM podporuje",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektřina a komunikace", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — telekomunikační služby", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Ověření totožnosti je zákonnou povinností" },
        {
          p: "Korejské právo ukládá mobilním operátorům povinnost ověřit totožnost osoby, která si službu sjednává – i prostřednictvím prodejců a obchodů – a umožňuje jim smlouvu odmítnout, pokud zákazník ověření odmítne. U cizinců je cestovní pas jedním z přípustných dokladů. Při koupi SIM karty jej proto mějte u sebe.",
        },
        { source: { label: "Prováděcí nařízení k zákonu o telekomunikacích, článek 37-7 (korejsky)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Co se změnilo v roce 2026" },
        {
          ul: [
            "Korea zpřísňuje aktivaci mobilních služeb v boji proti podvodům. Od 6. července 2026 se postupně zavádí ověření obličeje při aktivacích s korejským občanským nebo řidičským průkazem",
            "Podle ministerstva vědy a ICT byl počet služeb, které si cizinec může aktivovat na jeden cestovní pas, snížen ze dvou na jednu",
            "Ověření podle fotografie se má ve druhém pololetí roku 2026 rozšířit na průkazy pro cizince a v roce 2027 na cestovní pasy",
          ],
        },
        { source: { label: "Korejské ministerstvo vědy a ICT — opatření proti zneužívání mobilních služeb, 30. června 2026 (korejsky)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Ceny neuvádíme a operátory nedoporučujeme. Zda konkrétní datová eSIM vyžaduje cestovní pas, závisí na produktu; zákonné ověření totožnosti se vztahuje na smlouvy s korejskými mobilními operátory.",
        },
      ],
      faq: [
        { q: "Potřebuji ke koupi SIM karty v Koreji cestovní pas?", a: "Ano. Korejské právo ukládá mobilním operátorům povinnost ověřit totožnost zákazníků a u cizinců je cestovní pas přípustným dokladem." },
        { q: "Lze koupit SIM kartu na letišti Incheon?", a: "Ano. Roamingová centra operátorů v Incheonu prodávají předplacené SIM karty; v Terminálu 1 mají všichni tři operátoři v příletovém podlaží centra otevřená 24 hodin denně." },
      ],
    },
    {
      slug: "zasuvky-a-napeti",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Zásuvky a napětí v Koreji: 220 V, 60 Hz, dva kulaté kolíky",
      description: "Korejské zásuvky: dva kulaté kolíky, 220 voltů, 60 hertzů. Evropské zástrčky se dvěma kulatými kolíky obvykle pasují bez adaptéru – co zkontrolovat na nabíječce.",
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "telefon-a-sim-karta"],
      blocks: [
        {
          p: "Standardní napětí v Koreji je 220 voltů při 60 hertzích a domácí zásuvky mají dva kulaté otvory. Turistická stránka města Gangneung uvádí tyto zásuvky jako typ C a F – stejné, jaké jsou běžné ve velké části kontinentální Evropy.",
        },
        { h2: "Co to znamená pro vaše spotřebiče" },
        {
          ul: [
            "Zástrčky z kontinentální Evropy obvykle pasují bez adaptéru",
            "Zástrčky s plochými kolíky – jako ve Spojeném království, Spojených státech, pevninské Číně, na Tchaj-wanu a v mnoha dalších zemích – potřebují adaptér",
            "Doporučujeme zkontrolovat štítek nabíječky: je-li na něm uvedeno INPUT 100–240V, funguje při 220 V. Je-li uvedeno pouze 110 V nebo 120 V, není určena pro korejské napětí",
            "Hotely adaptéry někdy půjčují nebo prodávají; k dostání jsou také na letištích, ve větších obchodech a v obchodech se smíšeným zbožím",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektřina a komunikace", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Prováděcí předpis k zákonu o elektroenergetice, příloha 3 – standardní napětí a frekvence (korejsky, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Jaké zásuvky jsou v Koreji?", a: "Zásuvky pro zástrčky se dvěma kulatými kolíky (typ C a F) – jako ve většině zemí kontinentální Evropy. Napětí je 220 V při 60 Hz." },
        { q: "Potřebuji v Koreji adaptér pro české zástrčky?", a: "Zpravidla ne – zástrčky z kontinentální Evropy obvykle pasují bez adaptéru. V každém případě však zkontrolujte údaj INPUT na štítku nabíječky: při 100–240 V funguje i při 220 V." },
      ],
    },
    {
      slug: "svatky-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Státní svátky v Koreji: zbytek roku 2026 a rok 2027",
      description: "Oficiální státní svátky v Koreji pro konec roku 2026 a celý rok 2027, včetně Seollalu, Chuseoku a náhradních volných dnů – a dvou svátků zavedených v roce 2026.",
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "doprava-t-money", "delka-pobytu-korea"],
      blocks: [
        {
          p: "Korejské státní svátky stanoví zákon a svátky podle lunárního kalendáře mění každý rok datum. Vláda zveřejňuje oficiální kalendář na každý rok v Úředním věstníku. Důležité jsou dvě změny z roku 2026: Svátek práce (1. května) se stal státním svátkem, stejně jako všechny národní svátky – proto je státním svátkem opět i Den ústavy (17. července).",
        },
        { h2: "Zbytek roku 2026" },
        { ul: ["Pátek 25. prosince — Vánoce"] },
        { h2: "2027 (oficiální kalendář)" },
        {
          ul: [
            "1. ledna (pá) — Nový rok",
            "6.–8. února (so–po) — Seollal (lunární Nový rok), s náhradním volnem 9. února (út)",
            "1. března (po) — Den hnutí za nezávislost",
            "1. května (so) — Svátek práce, náhradní volno 3. května (po)",
            "5. května (st) — Den dětí",
            "13. května (čt) — Buddhovy narozeniny",
            "6. června (ne) — Den památky (bez náhradního volna)",
            "17. července (so) — Den ústavy, náhradní volno 19. července (po)",
            "15. srpna (ne) — Den osvobození, náhradní volno 16. srpna (po)",
            "14.–16. září (út–čt) — Chuseok",
            "3. října (ne) — Den založení státu, náhradní volno 4. října (po)",
            "9. října (so) — Den hangeulu, náhradní volno 11. října (po)",
            "25. prosince (so) — Vánoce, náhradní volno 27. prosince (po)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — oficiální kalendář na rok 2027, oznámení v Úředním věstníku 2026-0078 (korejsky)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Nařízení o svátcích veřejných úřadů (korejsky)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Co očekávat kolem Seollalu a Chuseoku" },
        {
          p: "Oba velké svátky lunárního kalendáře trvají vždy tři dny a mnoho lidí se v té době vrací do svých rodných míst. Pokud cesta připadne na toto období, doporučujeme rezervovat dopravu a ubytování s dostatečným předstihem. Zákon stanoví svátky veřejných úřadů a pracovní dny soukromých firem ponechává pracovněprávním předpisům; zda bude konkrétní obchod nebo restaurace otevřen, proto záleží na samotném podniku. Doporučujeme ověřit si to předem.",
        },
        {
          note: "Vláda může rozhodnutím vlády vyhlásit další mimořádné svátky, někdy s krátkým předstihem. Bude-li nějaký vyhlášen na rok 2027, tuto stránku aktualizujeme.",
        },
      ],
      faq: [
        { q: "Kdy je Chuseok v roce 2027?", a: "Od 14. do 16. září 2027 (od úterý do čtvrtka), podle oficiálního kalendáře zveřejněného v Úředním věstníku." },
        { q: "Kdy je Seollal (lunární Nový rok) v roce 2027?", a: "Od 6. do 8. února 2027, s náhradním volnem v úterý 9. února, protože jeden ze dnů připadá na neděli." },
      ],
    },
    {
      slug: "rizeni-v-koreji",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Řízení v Koreji: s mezinárodním řidičským průkazem po dobu jednoho roku",
      description: `Samotný národní řidičský průkaz nestačí: návštěvníci řídí s mezinárodním řidičským průkazem, a to po dobu jednoho roku od vstupu. Jezdí se vpravo, limit alkoholu v krvi ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "koureni-vapovani-alkohol", "tisnova-cisla-korea"],
      blocks: [
        {
          p: "Pravidlo, které mnohé překvapí: v Koreji samotný národní řidičský průkaz k řízení neopravňuje. Korejský úřad pro bezpečnost silničního provozu (Road Traffic Authority) to výslovně uvádí.",
        },
        { h2: "Co je potřeba" },
        {
          ul: [
            "Mezinárodní řidičský průkaz (IDP) vydaný podle Ženevské úmluvy o silničním provozu z roku 1949 nebo Vídeňské úmluvy o silničním provozu z roku 1968, nebo",
            "IDP nebo řidičský průkaz uznávaný na základě dvoustranné dohody mezi Koreou a vydávající zemí",
            "Platí po dobu jednoho roku ode dne vstupu do Koreje a pouze pro uvedené skupiny vozidel",
            "Opravňuje k pronájmu automobilu, nikoli však k řízení vozidla k výdělečné činnosti, jako je taxi nebo pronajatý nákladní automobil",
          ],
        },
        {
          note: "K uznávání vašeho řidičského průkazu mohou mít úřady vaší země konkrétnější informace: doporučujeme nahlédnout také do cestovních doporučení ministerstva zahraničních věcí vaší země a před odjezdem si vše ověřit u autopůjčovny nebo u Road Traffic Authority.",
        },
        { source: { label: "Korejský zákon o silničním provozu, článek 96 (korejsky)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — zahraniční řidičské průkazy (korejsky)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Pronájem automobilu" },
        {
          p: "Podle Korea Tourism Organization vyžadují autopůjčovny IDP, cestovní pas a kreditní kartu na jméno řidiče a řidiči musí být starší 21 let. Některé chtějí vidět i národní řidičský průkaz, proto je vhodné jej mít u sebe. Jde o podmínky autopůjčoven, nikoli o zákonné povinnosti; doporučujeme ověřit si je u společnosti, u níž rezervaci provádíte.",
        },
        { source: { label: "Korea Tourism Organization — řízení v Koreji", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Pravidla silničního provozu" },
        {
          ul: [
            "Jezdí se vpravo",
            "Všichni cestující musí být připoutáni na všech sedadlech; malé děti potřebují dětskou autosedačku",
            `Limit alkoholu v krvi je ${BAC} a platí i pro jízdní kola. Na výzvu policie je povinné podrobit se dechové zkoušce`,
            "Řidiči a spolujezdci na motocyklech musí nosit přilbu",
            "Vzdálenosti se uvádějí v kilometrech, rychlosti v km/h",
          ],
        },
      ],
      faq: [
        { q: "Lze v Koreji řídit s národním řidičským průkazem?", a: "Samotným ne. Podle Road Traffic Authority řidičský průkaz vydaný v zahraničí nestačí. Návštěvníci potřebují mezinárodní řidičský průkaz podle Ženevské nebo Vídeňské úmluvy, nebo průkaz uznávaný na základě dvoustranné dohody." },
        { q: "Jak dlouho platí v Koreji mezinárodní řidičský průkaz?", a: "Jeden rok ode dne vstupu do Koreje (korejský zákon o silničním provozu, článek 96)." },
      ],
    },
    {
      slug: "zdravotni-pece-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Zdravotní péče v Koreji: léčbu si hradíte sami, proto je nutné pojištění",
      description: "Turisté nejsou kryti korejským národním zdravotním pojištěním. Nemocnice s tlumočníky, správné číslo, na které volat, a proč je důležité cestovní pojištění.",
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "tisnova-cisla-korea", "leky-na-cestu"],
      blocks: [
        { h2: "Turisté nemají veřejné krytí" },
        {
          p: "Korejské národní zdravotní pojištění (National Health Insurance) kryje cizince až po registraci k pobytu (registrace cizince) a určité době pobytu v Koreji, nebo pokud pracují pro korejského zaměstnavatele. Kdo vstupuje bez víza nebo s K-ETA, pojištěn není a léčbu si hradí sám.",
        },
        {
          p: "Žádnou dohodu, která by turistům zaručovala bezplatnou nebo zlevněnou léčbu v Koreji, jsme nenašli. Důrazně proto doporučujeme cestovní zdravotní pojištění, které kryje i repatriaci. Doporučení pro cestující z vaší země naleznete v cestovních informacích ministerstva zahraničních věcí vaší země.",
        },
        { source: { label: "Zákon o národním zdravotním pojištění, článek 109 (korejsky)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Nemocnice s tlumočníky" },
        {
          p: "Mnoho velkých korejských nemocnic má International Health Care Center s personálem hovořícím anglicky a dalšími jazyky, který pomáhá s objednáním a léčbou. Korea Tourism Organization zveřejňuje jejich seznam, který zahrnuje Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital a Seoul St. Mary's. Fungují v pracovní době ve všední dny – večer a o víkendu je třeba se obrátit na pohotovost.",
        },
        { source: { label: "Korea Tourism Organization — nouzové situace a mezinárodní kliniky", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Na jaké číslo volat" },
        {
          ul: [
            "119 — záchranná služba (a hasiči)",
            "1339 — nepřetržitá linka Korejské agentury pro kontrolu a prevenci nemocí (KDCA) pro dotazy k nemocem a při podezření na infekční onemocnění. Nejde o číslo záchranné služby. Cizincům je k dispozici prostřednictvím třístranného hovoru s linkou 1330 nebo 1345",
            "1330 — Korea Travel Helpline pro tlumočení a turistické informace (+82-2-1330 ze zahraničí)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — call centrum 1339 (korejsky)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Léky, které si vezete s sebou, jsou samostatnou otázkou: u některých běžných léků na předpis je nutné povolení před odjezdem. Viz stránka o lécích na cestu.",
        },
      ],
      faq: [
        { q: "Je léčba v Koreji pro turisty zdarma?", a: "Ne. Krátkodobí návštěvníci nejsou kryti korejským národním zdravotním pojištěním a léčbu si hradí sami; důrazně proto doporučujeme cestovní zdravotní pojištění." },
        { q: "Je 1339 tísňové číslo?", a: "Nikoli pro záchrannou službu. 1339 je linka agentury pro kontrolu nemocí pro dotazy k nemocem a při podezření na infekci. Záchranná služba se volá na čísle 119." },
      ],
    },
    {
      slug: "tisnova-cisla-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Tísňová čísla v Koreji: 112, 119 a pomoc v angličtině",
      description: "112 pro policii, 119 pro hasiče a záchrannou službu. Které linky nabízejí tlumočení (čeština k dispozici není), aplikace Emergency Ready a výstrahy v mobilním telefonu.",
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-koreje", "zdravotni-pece-korea", "telefon-a-sim-karta"],
      blocks: [
        { h2: "Čísla" },
        {
          ul: [
            "112 — policie",
            "119 — hasiči a záchranná služba",
            "1339 — dotazy k infekčním onemocněním (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: turistické informace, tlumočení a stížnosti, telefonicky nebo přes chat (+82-2-1330 ze zahraničí)",
            "1345 — Immigration Contact Center korejského ministerstva spravedlnosti (+82-2-1345 ze zahraničí)",
          ],
        },
        { source: { label: "Korea Tourism Organization — nouzové situace", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Pomoc ve vašem jazyce" },
        {
          ul: [
            "1345: korejština, čínština a angličtina od 9:00 do 22:00; vietnamština, thajština, japonština, mongolština, indonéština/malajština, francouzština, bengálština, urdština, ruština, nepálština, khmerština, barmština, němčina, španělština, filipínština, arabština a sinhálština od 9:00 do 18:00. Čeština mezi dostupnými jazyky není: doporučujeme angličtinu. Hovory jsou placené",
            "112: od března 2024 nabízí policejní linka 24 hodin denně tlumočení do angličtiny a čínštiny prostřednictvím třístranného hovoru",
            "1330: Korea Tourism Organization uvádí angličtinu, japonštinu, čínštinu, ruštinu, vietnamštinu, thajštinu, malajštinu a indonéštinu – nikoli češtinu",
            "Linka 119 přijímá oznámení také formou SMS, s fotografiemi nebo videi, což je užitečné, když je mluvení obtížné",
          ],
        },
        { source: { label: "Korean Culture and Information Service — nepřetržité tlumočení pro linku 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (korejsky)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Aplikace Emergency Ready a výstrahy v mobilním telefonu" },
        {
          p: "Aplikace Emergency Ready korejské vlády zobrazuje výstrahy před katastrofami, úkryty, nejbližší pohotovosti a policejní stanice a také návody k první pomoci. Korea Tourism Organization uvádí, že je k dispozici ve 22 jazycích, mimo jiné v angličtině, čínštině, němčině a francouzštině. Nezávisle na tom uvádějí od února 2024 nejnaléhavější nouzové SMS, rozesílané na všechny mobilní telefony v dané oblasti, typ katastrofy a sílu zemětřesení také v angličtině, nikoli pouze v korejštině.",
        },
        { source: { label: "Korea Tourism Organization — užitečné aplikace a služby", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Korejské ministerstvo vnitra a bezpečnosti — angličtina v nouzových výstrahách, 28. února 2024 (korejsky)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Cvičení civilní ochrany" },
        {
          p: "V Koreji se pravidelně konají cvičení civilní ochrany: zní sirény, doprava se zastaví a lidé jsou odváděni do úkrytů, často ve stanicích metra nebo v podzemních garážích. Doporučení pro cestující naleznete v cestovních informacích ministerstva zahraničních věcí vaší země.",
        },
        {
          note: "Ztracené věci? Policie provozuje portál ztrát a nálezů lost112.go.kr v korejštině, angličtině, japonštině a čínštině.",
        },
      ],
      faq: [
        { q: "Jaké je tísňové číslo v Koreji?", a: "112 pro policii, 119 pro hasiče a záchrannou službu." },
        { q: "Existuje v Koreji linka pomoci v češtině?", a: "Ne. Immigration Contact Center 1345 ani Korea Travel Helpline 1330 češtinu nenabízejí; doporučujeme angličtinu. Policejní linka 112 nabízí nepřetržité tlumočení do angličtiny a čínštiny." },
      ],
    },
  ],
};
