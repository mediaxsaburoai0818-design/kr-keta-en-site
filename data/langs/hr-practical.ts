import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Hrvatski – praktične stranice nakon dolaska (prijevod data/pages-practical.ts prema predlošku de-practical.ts / cs-practical.ts, 2026-12-19).
 * Čitatelji: nositelji hrvatske putovnice. Registar: službeni, uljudni („Vi” / bezlične konstrukcije), kao na stranicama MVEP-a.
 * ⚠️ Hrvatska NIJE na popisu privremenog izuzeća (22 zemlje/regije, vrijedi do EXEMPT_UNTIL) → K-ETA obvezna
 *    (osim dobnog izuzeća ili ulaska s vizom). Nositelji važeće K-ETA ne ispunjavaju dolaznu karticu.
 *    Hrvatska je na popisu 42 zemlje za e-vrata.
 * ⚠️ Brojke samo preko F. Činjenice se ne mijenjaju – samo jezik.
 * ⚠️ Nikakve tvrdnje o priznavanju hrvatske vozačke dozvole, o hrvatsko-korejskim sporazumima o zdravstvenom osiguranju ni o preporukama MVEP-a.
 * ⚠️ 1345 i 1330: hrvatski nije među jezicima → preporučiti engleski.
 * Činjenice i izvori: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Lokalizirani zapisi. ⚠️ Vrijednosti odgovaraju FACTS (ne unositi druge podatke). */
const EXEMPT_UNTIL = "31. prosinca 2027."; // = F.exemptionUntilExtended
const EGATE_SINCE = "16. ožujka 2026."; // = F.egateSince
const POWERBANK_SINCE = "20. travnja 2026."; // = F.powerBankSince
const LIQUID_BAG = "1 litre"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12. listopada 2026.";
/** Stranica dodana 2026-11-15 (zracne-luke-koreja), provjerena u službenim izvorima na taj datum */
const CHECKED_NEW = "15. studenoga 2026.";
/** Stranica koja navodi datum završetka izuzeća, provjerena 2026-12-19 */
const CHECKED_EXEMPT = "19. prosinca 2026.";
const ADDED = "2026-12-19";

export const hrPractical: PracticalPack = {
  ui: { faq: "Česta pitanja", source: "Izvor", related: "Povezane teme" },
  articles: [
    {
      slug: "dolazak-u-koreju",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Dolazak u Koreju: praktični vodič za nositelje K-ETA i putnike s izuzećem",
      description:
        "K-ETA omogućuje ukrcaj u zrakoplov. Što slijedi – dolazna kartica, e-vrata, novac, povrat poreza, prijevoz, zdravlje, hitni slučajevi – provjereno u službenim izvorima.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["dolazna-kartica-i-e-vrata", "izuzece-keta-2027", "trajanje-boravka-koreja"],
      blocks: [
        {
          p: `K-ETA – ili privremeno izuzeće koje do ${EXEMPT_UNTIL} vrijedi za niz državljanstava, ali ne i za hrvatsko – rješava samo jedno pitanje: može li se bez vize ukrcati u zrakoplov za Koreju. S hrvatskom putovnicom K-ETA je potrebna prije ukrcaja, osim za osobe koje na dan ulaska imaju 17 ili manje godina ili 65 ili više godina te za osobe koje putuju s vizom. Ni K-ETA ni izuzeće, međutim, ne govore što se događa u zračnoj luci, što se smije unijeti, kako plaćati, kako se kretati po zemlji ni što učiniti ako nešto pođe po zlu. Upravo se tome posvećuju ove stranice. Svaka je provjerena kod nadležnog korejskog tijela i upućuje na njega.`,
        },
        { h2: "Na granici" },
        { links: ["dolazna-kartica-i-e-vrata", "granicna-kontrola-dolazak", "karantena-hrana", "carinske-olaksice-koreja", "izuzece-keta-2027", "lijekovi-na-putovanju", "putovanje-s-djecom", "putovnica-i-podaci"] },
        { h2: "Novac" },
        { links: ["novac-i-napojnice", "povrat-poreza-koreja"] },
        { h2: "Prijevoz i komunikacija" },
        { links: ["zracne-luke-koreja", "prijevoz-t-money", "voznja-u-koreji", "mobitel-i-sim-kartica", "uticnice-i-napon", "praznici-koreja"] },
        { h2: "Zdravlje i sigurnost" },
        { links: ["zdravstvena-skrb-koreja", "hitni-brojevi-koreja", "pusenje-vejp-alkohol"] },
        { h2: "Povratni let" },
        { links: ["tekucine-i-powerbankovi", "odlazak-i-povratak", "trajanje-boravka-koreja"] },
        {
          note: "Tema kojoj ne posvećujemo zasebnu stranicu: valjanost putovnice. Korejsko pravo zahtijeva valjanu putovnicu; službeni minimalni preostali rok valjanosti za ulazak bez vize nismo pronašli. Zrakoplovne tvrtke i tranzitne zemlje mogu primjenjivati vlastita pravila, stoga preporučujemo da ih provjerite kod njih.",
        },
      ],
    },
    {
      slug: "zracne-luke-koreja",
      enSlug: "major-airports",
      added: ADDED,
      title: "Glavne međunarodne zračne luke u Koreji: Incheon, Gimpo, Gimhae i Jeju",
      description:
        "Terminal u Incheonu provjerite na elektroničkoj karti, za ulazne formalnosti računajte s 1–2 sata prije rezervacije nastavka putovanja i koristite isključivo službena stajališta taksija.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["dolazak-u-koreju", "dolazna-kartica-i-e-vrata", "tranzit-kroz-koreju", "prijevoz-t-money"],
      blocks: [
        {
          p: "Većina međunarodnih posjetitelja slijeće u Incheon International Airport, kojim upravlja Incheon International Airport Corporation. Zračnim lukama Gimpo, Gimhae (Busan) i Jeju upravlja Korea Airports Corporation.",
        },
        { h2: "Incheon: dva terminala" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Za Terminal 2 navedeni su, među ostalima, Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan i Delta Air Lines",
            "Za Terminal 1 navedeni su, među ostalima, Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines i druge strane zrakoplovne tvrtke",
            "Informacije: 1577-2600 (7:00–22:00, tijekom cijele godine)",
          ],
        },
        {
          note: "Prema zračnoj luci Incheon stvarni se terminal može razlikovati zbog letova sa zajedničkom oznakom (code-share) i drugih dogovora među zrakoplovnim tvrtkama. Terminal treba provjeriti na elektroničkoj karti.",
        },
        { h2: "Dolazak u Incheon" },
        {
          ul: [
            "Putnici koji stižu u Concourse (satelitsku zgradu) nastavljaju do terminala vlakom-shuttleom (u prometu 24 sata dnevno)",
            "Slijedi granična kontrola. Prema uputama zračne luke Incheon dolaznu karticu ispunjavaju samo neregistrirani stranci; vodič za K-ETA pojašnjava da je nositelji K-ETA ne moraju predati. S hrvatskom putovnicom i važećom K-ETA dolazna kartica stoga nije potrebna; tko je od K-ETA izuzet zbog dobi ili ulazi s vizom, karticu ispunjava",
            "Nakon granične kontrole pokretnim se stepenicama silazi u prizemlje do preuzimanja prtljage",
          ],
        },
        { h2: "Iz Incheona u grad" },
        {
          ul: [
            "Zračna luka Incheon preporučuje da se nakon slijetanja računa s 1–2 sata za ulazne formalnosti pri rezervaciji javnog prijevoza",
            "Postaje Airport Railroad (AREX) nalaze se u Transportation Centeru na razini -1 svakog terminala. Prema karti linije vožnja od Terminala 1 do zračne luke Gimpo traje oko 44 minute; u Gimpu se može presjesti na linije podzemne željeznice 5 i 9, Gimpo Goldline i Seohae Line",
            "AREX povezuje i oba terminala: oko 6 minuta, 1050 wona – vožnja se plaća",
            "Autobusne karte u Terminalu 1 prodaju se unutra kod izlaza 4 i 9 te vani kod izlaza 4, 6, 7, 8, 11 i 13",
            "Taksi: zračna luka Incheon upozorava na nezakonito vrbovanje putnika i previsoke cijene kombija (call-van) koji se predstavljaju kao taksiji te preporučuje korištenje službenih stajališta taksija",
            "Slanje prtljage (T-Luggage): šalter nasuprot šalterima za prijavu B na 3. katu Terminala 1 i nasuprot šalterima za prijavu H na 3. katu Terminala 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seoul)" },
        {
          p: "Gimpo International Airport nalazi se na adresi 112 Haneul-gil, Gangseo-gu, Seoul, i ima odvojene terminale za domaće i međunarodne letove. Postaja Gimpo Airport povezuje Airport Railroad s linijama podzemne željeznice 5 i 9, Gimpo Goldline i Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Gimhae International Airport nalazi se u Gangseo-guu u Busanu. Novi međunarodni terminal otvoren je u listopadu 2007. i proširen u srpnju 2017. Limuzinski autobus za Seomyeon i Bujeon polazi s oba terminala, međunarodnog i domaćeg, sa stajališta 3 u prizemlju.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport nalazi se na adresi 2 Gonghang-ro, Jeju-si, Jeju-do. Limuzinski autobus 600 staje ispred izlaza 5",
            `Od 1. rujna 2022. putnici iz zemalja na koje se K-ETA odnosi moraju ishoditi K-ETA prije ukrcaja u zrakoplov ili na brod koji iz inozemstva plovi za Jeju, osim ako se na njih primjenjuje izuzeće – jednako kao i u ostatku Koreje. S hrvatskom putovnicom K-ETA je potrebna: Hrvatska nije na popisu privremenog izuzeća (koje do ${EXEMPT_UNTIL} vrijedi za druga državljanstva)`,
            "Za Jeju dodatno postoji poseban bezvizni režim za turizam i tranzit uz izravan međunarodni let ili brod, s boravkom od 30 dana ograničenim na otok. Neka su državljanstva isključena; popis objavljuje Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Registracija za e-vrata na dan dolaska – moguća i za putnike s hrvatskom putovnicom – opisana je na stranici posvećenoj dolaznoj kartici i e-vratima.",
        },
      ],
      faq: [
        { q: "Na koji ću terminal u Incheonu sletjeti?", a: "Ovisi o zrakoplovnoj tvrtki, a kod letova sa zajedničkom oznakom može se razlikovati. Prema zračnoj luci Incheon terminal treba provjeriti na elektroničkoj karti." },
        { q: "Kako prijeći između Terminala 1 i Terminala 2 u Incheonu?", a: "Vlakom Airport Railroad. Zračna luka Incheon navodi oko 6 minuta i cijenu od 1050 wona; vožnja se plaća." },
      ],
    },
    {
      slug: "dolazna-kartica-i-e-vrata",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Dolazna kartica i e-vrata u Koreji: tko što ispunjava i tko prolazi brže",
      description: `Bez K-ETA ispunjava se dolazna kartica (online već ${F.earrivalDaysBefore} dana unaprijed). Od ${EGATE_SINCE} e-vrata mogu koristiti putnici od ${F.egateMinAge} godina iz ${F.egateCountries} zemlje, uključujući Hrvatsku.`,
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "putovanje-s-djecom", "izuzece-keta-2027"],
      blocks: [
        {
          p: "Tijek dolaska u Koreju određuju dvije stvari, a nijedna od njih nije sama K-ETA: treba li predati dolaznu karticu i mogu li se umjesto šaltera sa službenikom koristiti automatska vrata.",
        },
        { h2: "Tko mora predati dolaznu karticu" },
        {
          p: "U načelu dolaznu karticu pri ulasku u Koreju predaju svi stranci. Glavna iznimka za posjetitelje je važeća K-ETA: tko je ima i ulazi bez vize, karticu ne mora ispunjavati. Svi ostali moraju – uključujući i one kojima K-ETA nije potrebna. Za putnike s hrvatskom putovnicom to trenutačno znači: uz važeću K-ETA dolazna se kartica ne ispunjava; bez K-ETA (primjerice zbog dobnog izuzeća) ili s vizom kartica je obvezna.",
        },
        {
          ul: [
            `Državljani zemalja s privremenim izuzećem od K-ETA (do ${EXEMPT_UNTIL}; Hrvatska nije među njima) – kartica obvezna`,
            `Maloljetnici do ${F.ketaChildMaxAge} godina i odrasli od ${F.ketaSeniorMinAge} godina, izuzeti od K-ETA zbog dobi – kartica obvezna`,
            "Nositelji vize – kartica obvezna (čak i ako uz to imaju K-ETA, ako ulaze na temelju vize)",
            "Nositelji važeće K-ETA koji ulaze bez vize, primjerice putnici s hrvatskom putovnicom koji su je ishodili – bez kartice",
          ],
        },
        {
          note: "Korejska tijela navode da putnici izuzeti od K-ETA – zbog državljanstva ili dobi – ipak mogu podnijeti zahtjev, platiti pristojbu i tako izbjeći dolaznu karticu. Isplati li se to, osobni je izbor: sama kartica je besplatna i ispunjava se za nekoliko minuta.",
        },
        { h2: "e-Arrival card (elektronička dolazna kartica)" },
        {
          ul: [
            `Ispunjava se na e-arrivalcard.go.kr od ${F.earrivalDaysBefore} dana prije dolaska, računajući po korejskom vremenu i uključujući dan dolaska (dolazak 31.: slanje 29., 30. ili 31.)`,
            "Besplatna je. Službena stranica radi u pregledniku na računalu i pametnom telefonu; aplikacija ne postoji",
            "Ima jednaku valjanost kao papirnata kartica, koja ostaje dostupna onima koji joj daju prednost",
            `Prestaje vrijediti ${F.earrivalValidHours} sata nakon slanja i s graničnom kontrolom: za svaki ulazak ispunjava se nova`,
            "Može se ispuniti i nakon slijetanja, ako još niste došli do šaltera granične kontrole",
            "Riječ je o sustavu odvojenom od K-ETA. Stranice koje nude oboje uz naplatu nisu službene",
          ],
        },
        { source: { label: "Korejsko ministarstvo pravosuđa — vodič za e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Korejsko ministarstvo pravosuđa — tko mora ispuniti e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Otisci prstiju i fotografija" },
        {
          p: `Strancima od ${F.biometricsMinAge} godina pri ulasku se uzimaju otisci obaju kažiprsta i snima se fotografija lica. Osobe mlađe od ${F.biometricsMinAge} godina su izuzete.`,
        },
        { source: { label: "Korea Immigration Service — provjera otisaka prstiju stranaca", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "e-vrata za posjetitelje pri dolasku" },
        {
          p: `Od ${EGATE_SINCE} posjetitelji od ${F.egateMinAge} godina koji ulaze bez vize iz ${F.egateCountries} zemlje i regije mogu se registrirati pri dolasku i potom koristiti automatska ulazna vrata. Hrvatska je među njima: popis obuhvaća države EU-a i schengenskog prostora te, među ostalima, Ujedinjenu Kraljevinu, Kanadu, Japan, Tajvan, Hong Kong, Macao, Singapur, Ujedinjene Arapske Emirate, Meksiko, Australiju i Novi Zeland. Sjedinjene Američke Države nisu na popisu.`,
        },
        {
          ul: [
            "Šalteri za registraciju nalaze se u dolaznim zonama zračnih luka Incheon (Terminali 1 i 2) i Jeju",
            "Postupak: očitavanje putovnice, registracija otisaka prstiju, registracija lica – a zatim prolazak kroz vrata",
            "Nakon registracije vrata se mogu koristiti i na sljedećim putovanjima, uključujući druge zračne luke",
          ],
        },
        { h2: "e-vrata pri odlasku" },
        {
          p: `Pri odlasku je jednostavnije: kratkoročni posjetitelji od ${F.egateMinAge} godina mogu koristiti odlazna e-vrata bez prethodne registracije.`,
        },
        { source: { label: `Priopćenje korejskog ministarstva pravosuđa, 16. ožujka 2026. — e-vrata pri dolasku otvorena za ${F.egateCountries} zemlje (na korejskom, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Korištenje e-vrata ne mijenja trajanje boravka. Dopušteno trajanje boravka i dalje se određuje prema bezviznom režimu za Vašu zemlju, a pristup vratima ne daje K-ETA.",
        },
      ],
      faq: [
        {
          q: "Trebam li s hrvatskom putovnicom i K-ETA dolaznu karticu?",
          a: "Ne. Nositelji važeće K-ETA koji ulaze bez vize ne ispunjavaju dolaznu karticu. Potrebna je putnicima bez K-ETA – državljanima zemalja s privremenim izuzećem, maloljetnicima i starijim osobama izuzetima zbog dobi – i nositeljima vize, i to online (e-Arrival card) ili u papirnatom obliku.",
        },
        {
          q: "Mogu li hrvatski državljani pri dolasku u Koreju koristiti e-vrata?",
          a: `Da. Hrvatska je među ${F.egateCountries} zemlje i regije čiji se državljani od ${F.egateMinAge} godina koji ulaze bez vize od ${EGATE_SINCE} mogu registrirati pri dolasku u Incheon ili na Jeju i potom koristiti vrata. Sjedinjene Američke Države nisu na popisu.`,
        },
        {
          q: "Je li e-Arrival card isto što i K-ETA?",
          a: `Ne. e-Arrival card je besplatna ulazna izjava koja vrijedi za jedan ulazak; K-ETA je putna dozvola koja se plaća i vrijedi do ${F.validYears} godine. Službena stranica to izričito navodi.`,
        },
      ],
    },
    {
      slug: "tekucine-i-powerbankovi",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Povratni let iz Koreje: pravilo od ${LIQUID_ML} i najviše ${F.powerBankMax} prijenosne baterije`,
      description: `Ručna prtljaga: tekućine u spremnicima do ${LIQUID_ML} u vrećici zapremine ${LIQUID_BAG}. Od ${POWERBANK_SINCE} najviše ${F.powerBankMax} prijenosne baterije po osobi, bez punjenja u zrakoplovu.`,
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "povrat-poreza-koreja", "lijekovi-na-putovanju"],
      blocks: [
        {
          p: "Pravila za tekućine pri sigurnosnoj kontroli u korejskim zračnim lukama poznata su međunarodna pravila. Novost iz 2026. odnosi se na prijenosne baterije (powerbankove): Koreja sada primjenjuje jedno od najstrožih pravila, koje je prihvaćeno kao međunarodni standard.",
        },
        { h2: "Tekućine u ručnoj prtljazi (međunarodni letovi)" },
        {
          ul: [
            `Svaki spremnik najviše ${LIQUID_ML} – odlučuje zapremina spremnika, a ne količina koja je u njemu preostala`,
            `Svi spremnici u prozirnoj plastičnoj vrećici koja se može ponovno zatvoriti, zapremine najviše ${LIQUID_BAG} po osobi`,
            "Ovamo pripadaju i tekuće ili gelaste namirnice – uključujući gochujang i kimchi",
            "Na domaćim letovima u Koreji ograničenje za tekućine ne vrijedi",
          ],
        },
        { h2: "Iznimke" },
        {
          ul: [
            `Potrepštine za dojenčad i djecu do ${F.babyItemsMaxAge} godina – mlijeko, voda, sokovi, dječja hrana, vlažne maramice – u količini potrebnoj za let`,
            `Tekući lijekovi iznad ${LIQUID_ML} (primjerice inzulin) uz liječničku potvrdu ili recept na korejskom ili engleskom jeziku, u količini potrebnoj u zrakoplovu; ostatak ide u predanu prtljagu`,
            "Tekućine kupljene u duty freeu u bilo kojoj količini, ali samo u zapečaćenoj vrećici iz duty freea, neotvorenoj do ukrcaja na let do odredišta",
          ],
        },
        {
          note: "Pri presjedanju u drugoj zračnoj luci vrijede pravila te zračne luke i tekućine ondje mogu biti oduzete, čak i ako ih je Incheon propustio. Prije kupnje u duty freeu za nastavak putovanja preporučujemo provjeru kod zrakoplovne tvrtke.",
        },
        { source: { label: "Incheon International Airport — zabranjeni i ograničeni predmeti (na korejskom)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — česta pitanja o ograničenim predmetima (na korejskom)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Prijenosne baterije od ${POWERBANK_SINCE}` },
        {
          ul: [
            `Najviše ${F.powerBankMax} prijenosne baterije po osobi, svaka do ${F.powerBankWh}`,
            "Prijenosne baterije od 100 do 160 Wh zahtijevaju odobrenje zrakoplovne tvrtke; iznad 160 Wh nisu dopuštene",
            "Samo u ručnoj prtljazi – u predanoj prtljazi prijenosne baterije nisu dopuštene",
            "U zrakoplovu se prijenosna baterija ne smije puniti niti koristiti za punjenje telefona ili drugih uređaja",
          ],
        },
        {
          p: "Koreja je pravilo uvela nakon požara prijenosne baterije u zrakoplovu Air Busana u siječnju 2025. Međunarodna organizacija civilnog zrakoplovstva (ICAO) uvrstila ga je 27. ožujka 2026. u svoje standarde za opasnu robu. Neke zemlje već primjenjuju stroža pravila, stoga preporučujemo da i za povratni let provjerite ograničenja svoje zrakoplovne tvrtke.",
        },
        { source: { label: "Korejsko ministarstvo zemljišta, infrastrukture i prometa — pravila za prijenosne baterije, 8. travnja 2026. (na korejskom)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Ponekad se može pročitati da su korejske zračne luke zahvaljujući novim skenerima ublažile ograničenje za tekućine. Na stranicama ministarstva prometa i zračne luke Incheon za to nismo pronašli potvrdu: ondje je i dalje navedeno pravilo od ${LIQUID_ML} i preporučujemo da ga se pridržavate.`,
        },
      ],
      faq: [
        {
          q: "Smijem li kimchi ponijeti u ručnu prtljagu?",
          a: `Samo u spremnicima do ${LIQUID_ML} u vrećici zapremine ${LIQUID_BAG} – zračna luka Incheon smatra ga tekućom namirnicom. Veće količine idu u predanu prtljagu.`,
        },
        {
          q: "Koliko se prijenosnih baterija smije ponijeti na let iz Koreje?",
          a: `Od ${POWERBANK_SINCE}: najviše ${F.powerBankMax} po osobi, svaka do ${F.powerBankWh}, samo u ručnoj prtljazi, a tijekom leta ne smiju se puniti ni koristiti.`,
        },
      ],
    },
    {
      slug: "novac-i-napojnice",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Novac u Koreji: won, kartice, napojnice i gotovina iznad ${F.cashDeclareOver}`,
      description: `Kartice se primaju gotovo posvuda, na tržnicama se često plaća gotovinom, napojnice se ne daju. Gotovinu i čekove iznad ${F.cashDeclareOver} potrebno je prijaviti pri ulasku.`,
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "povrat-poreza-koreja", "prijevoz-t-money"],
      blocks: [
        { p: "Valuta Koreje je won (KRW, ₩). U optjecaju su novčanice od 1000, 5000, 10 000 i 50 000 wona te kovanice od 10, 50, 100 i 500 wona." },
        { h2: "Kartice i gotovina" },
        {
          ul: [
            "Prema Korea Tourism Organization kartice Visa, Mastercard, American Express, JCB i UnionPay primaju se u većini trgovina, hotela i robnih kuća",
            "Na tradicionalnim tržnicama i uličnim štandovima često se prima samo gotovina, stoga je preporučljivo imati je kod sebe",
            "Nadoplative prijevozne kartice, poput T-money, služe i kao sredstvo plaćanja u uključenim prodajnim mjestima označenima logotipom kartice",
            "Novac se može zamijeniti u banci ili kod ovlaštenog mjenjača; banke su u pravilu otvorene radnim danima od 9:00 do 16:00",
          ],
        },
        { source: { label: "Korea Tourism Organization — valuta i mjenjačnice", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Napojnice" },
        {
          p: "Korea Tourism Organization je jasna: u Koreji napojnica nije potrebna niti se očekuje. Dodatna voda i dopunjavanje priloga u restoranu su besplatni.",
        },
        { source: { label: "Korea Tourism Organization — korejska kuhinja", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Više od ${F.cashDeclareOver} kod sebe` },
        {
          p: `Ako strana valuta, novčanice u wonima i čekovi – uključujući bankovne čekove u wonima – koje nosite kod sebe ukupno prelaze ${F.cashDeclareOver}, obvezno ih je pri ulasku prijaviti carini. U carinskoj prijavi označava se točka 3 i upisuje iznos; carina izdaje potvrdu o prijavi. Potvrda se više ne može izdati nakon napuštanja ulazne zone, stoga prijavu treba podnijeti pri dolasku.`,
        },
        {
          ul: [
            "Riječ je o obvezi prijave, a ne o ograničenju – može se unijeti i više, ako je iznos prijavljen",
            `Za neprijavljivanje prijeti upravna novčana kazna do ${F.cashAdminFineMax}`,
            `Ako neprijavljeni iznos prelazi ${F.cashCriminalOver}, riječ je o kaznenom djelu (do jedne godine zatvora ili novčana kazna)`,
            "Pri odlasku posjetitelji bez nove prijave smiju iznijeti najviše iznos prijavljen pri ulasku",
          ],
        },
        { source: { label: "Korea Customs Service — prijava strane valute", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Zakon o deviznom poslovanju (Foreign Exchange Transactions Act) (na korejskom)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Daje li se napojnica u korejskim restoranima?", a: "Ne. Prema Korea Tourism Organization u Koreji napojnica nije potrebna niti se očekuje." },
        {
          q: "Koliko se gotovine smije unijeti u Koreju?",
          a: `Gornja granica ne postoji. Ako, međutim, strana valuta, novčanice u wonima i čekovi ukupno prelaze ${F.cashDeclareOver}, iznos je potrebno pri ulasku prijaviti carini.`,
        },
      ],
    },
    {
      slug: "povrat-poreza-koreja",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Povrat poreza u Koreji: od ${F.taxRefundMin} – i izravno u trgovini`,
      description: `Posjetitelji ostvaruju povrat PDV-a od ${F.taxRefundMin} po kupnji. Izravno u trgovini: ispod ${F.immediateRefundPerPurchase} po kupnji, ${F.immediateRefundTotal} po putovanju.`,
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "novac-i-napojnice", "tekucine-i-powerbankovi"],
      blocks: [
        {
          p: "U Koreji cijene uključuju PDV. Strani posjetitelji mogu ostvariti njegov povrat za robu koju nose kući ako kupuju u uključenoj tax free trgovini i roba napusti Koreju u propisanom roku.",
        },
        { h2: "Tko ima pravo" },
        {
          ul: [
            "Osobe bez prebivališta u Koreji – Korea Tourism Organization ih opisuje kao strance koji u Koreji borave kraće od šest mjeseci",
            "Pravo nemaju osobe s prebivalištem u Koreji, tvrtke ni diplomatsko i vojno osoblje upućeno u Koreju",
          ],
        },
        { h2: "Pravila" },
        {
          ul: [
            `Najmanje ${F.taxRefundMin} po kupnji (uključujući porez) u trgovini koja nudi tax free kupnju`,
            `Roba mora napustiti Koreju u roku od ${F.taxRefundExportMonths} mjeseca od kupnje`,
            "Isključeni su duhanski proizvodi, lijekovi koji izazivaju ovisnost i roba na koju se odnosi zabrana uvoza ili izvoza",
          ],
        },
        { h2: "Trenutačni povrat u trgovini" },
        {
          p: `Mnoge trgovine odbijaju porez izravno na blagajni. To je moguće samo ako je svaka kupnja manja od ${F.immediateRefundPerPurchase} i ako kupnje s trenutačnim povratom ukupno za cijelo putovanje ne prelaze ${F.immediateRefundTotal}. Iznad tih granica povrat je potrebno zatražiti naknadno.`,
        },
        { h2: "Povrat u zračnoj luci ili u gradu" },
        {
          ul: [
            "Pri odlasku iz Koreje treba imati pri ruci putovnicu, račune i robu (neotvorenu i nekorištenu) – carina može zatražiti da ih predočite",
            "U zračnim lukama s carinskim kioscima u kiosk se unose podaci iz putovnice i računa; na carinski šalter potrebno je otići samo ako ste odabrani za pregled",
            `Šalteri za povrat poreza u gradu primaju račune do ${F.downtownRefundCap} po komadu; u zračnim lukama i trajektnim terminalima ograničenje ne vrijedi`,
          ],
        },
        { source: { label: "Korea Customs Service — povrat poreza", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — duty free i povrat poreza", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Posebna pravila o PDV-u za strane turiste – predsjednička uredba (na korejskom)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Iznos povrata treba provjeriti u trgovini, a ne u vodiču: ovisi o kupnji i o pružatelju usluge povrata poreza, a službenu tablicu koju bismo mogli preuzeti nismo pronašli.",
        },
      ],
      faq: [
        { q: "Od kojeg iznosa imam u Koreji pravo na povrat PDV-a?", a: `Od ${F.taxRefundMin} po kupnji, uključujući porez, u uključenoj tax free trgovini.` },
        {
          q: "Može li se porez vratiti izravno u trgovini?",
          a: `Da, u trgovinama koje nude tu uslugu – ako je kupnja manja od ${F.immediateRefundPerPurchase} i ako trenutačni povrati za putovanje ukupno ne prelaze ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "lijekovi-na-putovanju",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Lijekovi na putovanju u Koreju: što zahtijeva dozvolu prije polaska",
      description: `Uobičajeni lijekovi: do ${F.medsBottles} pakiranja ili ${F.medsMonths} mjeseca terapije. Lijekovi za ADHD, kodein, tablete za spavanje i druge kontrolirane tvari samo uz dozvolu.`,
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "zdravstvena-skrb-koreja", "tekucine-i-powerbankovi"],
      blocks: [
        {
          p: "Većina putnika nosi nekoliko pakiranja uobičajenih lijekova i ne mora se ničega bojati. Manjina, međutim, nosi nešto što je prema korejskom pravu kontrolirana tvar – često lijek koji je u njihovoj zemlji posve uobičajen – i u tom je slučaju potrebna dozvola prije polaska, a ne prijava u zračnoj luci.",
        },
        { h2: "Uobičajeni lijekovi za osobnu uporabu" },
        {
          ul: [
            `Do ${F.medsBottles} pakiranja ili do ${F.medsMonths} mjeseca terapije prema propisanom doziranju`,
            `Uračunavaju se u carinsko oslobođenje od ${F.customsGoodsAllowance} – ne pribrajaju mu se`,
            "Neki lijekovi koje carina smatra rizičnima s obzirom na zlouporabu (primjerice neki lijekovi za erektilnu disfunkciju) ograničeni su na recept korejskog liječnika",
          ],
        },
        { source: { label: "Carinarnica Incheon — lijekovi pri ulasku (na korejskom)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Lijekovi s opojnim ili psihotropnim tvarima" },
        {
          p: "Ako lijek sadrži opojnu ili psihotropnu djelatnu tvar, korejsko pravo s njim tako i postupa – čak i ako se u Vašoj zemlji izdaje bez recepta ili ga je propisao liječnik. Tko ga unese bez prethodne dozvole Ministarstva za sigurnost hrane i lijekova (MFDS), može biti kazneno gonjen.",
        },
        {
          p: "Korejska carina navodi, među ostalima, sljedeće djelatne tvari:",
        },
        {
          ul: [
            "Kodein, morfin, oksikodon, tapentadol, metadon",
            "Metilfenidat i amfetamini – uobičajeni lijekovi za ADHD",
            "Zolpidem, alprazolam, diazepam, lorazepam, klonazepam – tablete za spavanje i lijekovi protiv tjeskobe",
            "Dekstrometorfan – sadržan u nekim lijekovima protiv kašlja i prehlade",
          ],
        },
        { h2: "Kako ishoditi dozvolu" },
        {
          ul: [
            "Zahtjev se podnosi prije polaska online MFDS-u putem portala nedrug.mfds.go.kr (zahtjev za uvoz opojnih droga za osobnu medicinsku uporabu)",
            "Potrebni su preslika putnih isprava, dokument s navedenim lijekom, količinom, trajanjem boravka i svrhom te liječnička dijagnoza (korejske ili strane zdravstvene ustanove) – ili izvozna dozvola koju je izdala vlada zemlje polaska",
            "Pravilo vrijedi jednako za Korejce i strance",
          ],
        },
        { source: { label: "Korea Customs Service — lijekovi s opojnim tvarima (na korejskom)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministarstvo za sigurnost hrane i lijekova (MFDS) — uvoz opojnih droga za osobnu medicinsku uporabu", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Kanabis i CBD" },
        {
          p: "Unošenje bilo kojeg proizvoda od kanabisa u Koreju – uključujući CBD ulje i punjenja za elektroničke cigarete – kazneno je djelo. To vrijedi i kada su ti proizvodi u Vašoj zemlji legalni.",
        },
        {
          note: "Ne znamo koliko dugo MFDS odlučuje o zahtjevu: rokove obrade ne objavljuje. Preporučujemo da zahtjev podnesete što prije te da se, ako niste sigurni je li djelatna tvar kontrolirana, prije polaska raspitate kod MFDS-a.",
        },
      ],
      faq: [
        {
          q: "Smiju li se u Koreju unijeti lijekovi za ADHD?",
          a: "Metilfenidat i amfetamini u Koreji su kontrolirane tvari. Prije polaska potrebna je dozvola Ministarstva za sigurnost hrane i lijekova, koja se traži online uz liječničku dijagnozu.",
        },
        {
          q: "Je li CBD ulje u Koreji dopušteno?",
          a: "Ne. Prema korejskoj carini unošenje bilo kojeg proizvoda od kanabisa, uključujući CBD ulje i punjenja za elektroničke cigarete, kazneno je djelo.",
        },
      ],
    },
    {
      slug: "pusenje-vejp-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Pušenje, elektroničke cigarete i alkohol u Koreji: od ${F.customsAgeMin} godina prema godini rođenja, kazna ${F.smokingFine}`,
      description: `Alkohol i duhan mogu se kupovati od godine u kojoj osoba navršava ${F.customsAgeMin} godina. Pušenje ili vejpanje ondje gdje je zabranjeno stoji ${F.smokingFine}. Granica alkohola u krvi: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "voznja-u-koreji", "novac-i-napojnice"],
      blocks: [
        { h2: "Najniža dob" },
        {
          p: `Prodaja alkohola i duhana osobama mlađima od ${F.customsAgeMin} godina zabranjena je. U Koreji se dob u tu svrhu računa prema godini rođenja: od 1. siječnja godine u kojoj osoba navršava ${F.customsAgeMin} godina smatra se punoljetnom. Prodavatelji moraju provjeravati dob i identitet, stoga je preporučljivo imati putovnicu kod sebe.`,
        },
        { source: { label: "Zakon o zaštiti mladih (Juvenile Protection Act) (na korejskom)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Gdje se ne smije pušiti" },
        {
          p: "Velik dio javnih prostora po zakonu je nepušački. Zakon o promicanju zdravlja (National Health Promotion Act) proglašava nepušačkim zonama cijele zgrade, među ostalima:",
        },
        {
          ul: [
            "Čekaonice i perone zračnih luka, željezničkih kolodvora i autobusnih terminala, pothodnike i veća prijevozna sredstva",
            "Hotele i druge turističke smještajne objekte",
            "Restorane, kafiće i pekarnice iznad određene površine",
            "Bolnice, škole i javne zahode",
            "Druga mjesta koja općine odrede odlukom – često parkove, autobusna stajališta i ulice",
          ],
        },
        {
          p: `Tko puši u nepušačkoj zoni, plaća kaznu od ${F.smokingFine} (u zonama koje odrede općine do tog iznosa).`,
        },
        { h2: "I elektroničke cigarete" },
        {
          p: "Od 24. travnja 2026. korejsko pravo duhanom smatra i proizvode s prirodnim ili sintetičkim nikotinom. Ministarstvo zdravstva potvrđuje da se na elektroničke cigarete sa sintetičkim nikotinom primjenjuju iste zabrane kao i na cigarete.",
        },
        { source: { label: "Korejsko ministarstvo zdravstva i socijalne skrbi — elektroničke cigarete sa sintetičkim nikotinom, 23. lipnja 2026. (na korejskom)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Zakon o promicanju zdravlja (National Health Promotion Act) (na korejskom)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkohol na javnim mjestima" },
        {
          p: "Opća zabrana konzumiranja alkohola na javnim mjestima ne postoji. Općine, međutim, odlukom mogu odrediti zone u kojima je alkohol zabranjen, s kaznama do 100 000 wona, stoga je u parkovima i na sličnim mjestima preporučljivo obratiti pozornost na oznake.",
        },
        { h2: "Alkohol za volanom" },
        {
          p: `Granica je ${BAC} alkohola u krvi i vrijedi za bicikle jednako kao za automobile.`,
        },
        { source: { label: "Korejski zakon o cestovnom prometu (Road Traffic Act) (na korejskom)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Na unošenje cigareta i alkohola u Koreju primjenjuje se carinsko oslobođenje (${F.customsCigarettes} cigareta; alkohol do ${F.customsAlcoholLitres} litre i ${F.customsAlcoholValue}); putnici mlađi od ${F.customsAgeMin} godina nemaju oslobođenje ni za jedno od toga.`,
        },
      ],
      faq: [
        { q: "Od koje se dobi u Koreji smije piti alkohol?", a: `Od ${F.customsAgeMin} godina, računajući prema godini rođenja: od 1. siječnja godine u kojoj osoba navršava ${F.customsAgeMin} godina smiju se kupovati alkohol i duhan.` },
        { q: "Smije li se vejpati ondje gdje je pušenje zabranjeno?", a: "Ne. Elektroničke cigarete, uključujući punjenja sa sintetičkim nikotinom, smatraju se duhanom i u nepušačkim zonama ne smiju se koristiti." },
      ],
    },
    {
      slug: "putovanje-s-djecom",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Putovanje u Koreju s djecom: do ${F.ketaChildMaxAge} godina bez K-ETA, ali s dolaznom karticom`,
      description: `Maloljetnici koji na dan ulaska imaju najviše ${F.ketaChildMaxAge} godina ne trebaju K-ETA, ali trebaju dolaznu karticu. Što vrijedi za obitelji na granici i u zrakoplovu.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["dolazak-u-koreju", "dolazna-kartica-i-e-vrata", "tekucine-i-powerbankovi", "izuzece-keta-2027"],
      blocks: [
        { h2: "K-ETA: dobno izuzeće" },
        {
          p: `Od 3. srpnja 2023. putnici koji na dan ulaska u Koreju imaju ${F.ketaChildMaxAge} ili manje godina – ili ${F.ketaSeniorMinAge} ili više godina – izuzeti su od obveze K-ETA. Odlučuje dob na dan ulaska: tko prije dolaska navrši 18 godina, treba vlastitu K-ETA, osim ako se na njegovo državljanstvo primjenjuje privremeno izuzeće do ${EXEMPT_UNTIL}. To nije slučaj s hrvatskim putovnicama: s hrvatskom putovnicom osamnaestogodišnji putnik treba vlastitu K-ETA.`,
        },
        { source: { label: "K-ETA — obavijest o dobnom izuzeću (na korejskom)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Dolazna kartica ostaje obvezna" },
        {
          p: "Budući da izuzeti maloljetnici nemaju K-ETA, moraju predati dolaznu karticu – online putem e-Arrival card ili u papirnatom obliku. To vrijedi i kada roditelji putuju s K-ETA te stoga karticu ne ispunjavaju. Djeca mlađa od 14 godina ne mogu biti glavni podnositelj, pa karticu za dijete ispunjava jedan od roditelja; grupne registracije s više od 9 osoba moguće su samo s računala.",
        },
        {
          p: "Prema službenoj obavijesti K-ETA putnici izuzeti zbog dobi ipak mogu zatražiti K-ETA (i platiti pristojbu) ako žele iskoristiti njezine pogodnosti, primjerice oslobođenje od dolazne kartice.",
        },
        { source: { label: "Korejsko ministarstvo pravosuđa — tko mora ispuniti e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Na graničnoj kontroli" },
        {
          ul: [
            `Osobe mlađe od ${F.biometricsMinAge} godina pri ulasku ne daju otiske prstiju ni fotografiju lica`,
            `e-vrata pri dolasku namijenjena su samo posjetiteljima od ${F.egateMinAge} godina – obitelji se stoga često razdvoje: odrasli prolaze kroz automatska vrata, djeca kroz šalter sa službenikom`,
          ],
        },
        { h2: "Na povratnom letu" },
        {
          p: `Potrepštine za djecu do ${F.babyItemsMaxAge} godina – mlijeko, voda, sokovi, dječja hrana, vlažne maramice – mogu se unijeti u kabinu iznad ograničenja od ${LIQUID_ML}, u količini potrebnoj za let.`,
        },
        {
          note: "Službenu korejsku obvezu predočenja suglasnosti roditelja kada maloljetnik putuje sam ili samo s jednim roditeljem nismo pronašli. Zrakoplovne tvrtke ili tijela zemlje polaska mogu je, međutim, zahtijevati, stoga preporučujemo da to provjerite kod njih.",
        },
      ],
      faq: [
        { q: "Treba li moje dijete K-ETA za Koreju?", a: `Ne, ako na dan ulaska ima ${F.ketaChildMaxAge} ili manje godina. Tko na dan ulaska ima navršenih 18 godina, treba vlastitu K-ETA – s hrvatskom putovnicom da, jer Hrvatska nije na popisu privremenog izuzeća (koje do ${EXEMPT_UNTIL} vrijedi za druga državljanstva).` },
        { q: "Treba li moje dijete dolaznu karticu?", a: "Da. Maloljetnici bez K-ETA predaju dolaznu karticu čak i kada roditelji imaju K-ETA; jedan od roditelja može je za njih ispuniti na stranici e-Arrival card." },
      ],
    },
    {
      slug: "prijevoz-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Prijevoz u Koreji: T-money, autobusi bez gotovine i seulska Climate Card",
      description: "Jedna nadoplativa kartica radi gotovo posvuda. Mnogi autobusi ne primaju gotovinu, a od 1. listopada 2026. seulska Climate Card vrijedi samo unutar Seula.",
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "novac-i-napojnice", "mobitel-i-sim-kartica"],
      blocks: [
        {
          p: "Koreja je jedna od rijetkih zemalja u kojima se s jednom nadoplativom karticom može putovati gotovo posvuda autobusom, podzemnom željeznicom i taksijem. Posjetiteljima je najkorisnije nabaviti je već prvog dana.",
        },
        { h2: "Kartice T-money i EZL" },
        {
          ul: [
            "Prema Korea Tourism Organization kartice T-money i EZL rade praktički u cijelom javnom prijevozu u Koreji: u podzemnoj željeznici, gradskim autobusima, ekspresnim i međugradskim autobusima, taksijima i vlakovima",
            "Prodaju se u trgovinama mješovite robe (convenience stores) diljem zemlje i na informacijskim šalterima seulske podzemne željeznice (linije 1–8); sama kartica stoji 3000–5000 wona",
            "Nadoplaćuju se na automatima u podzemnoj željeznici ili u trgovinama mješovite robe",
            "Tko plaća karticom, ostvaruje popust pri presjedanju između autobusa i podzemne željeznice; tko plaća gotovinom, ne ostvaruje",
          ],
        },
        { source: { label: "Korea Tourism Organization — prijevozne kartice", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Mnogi autobusi ne primaju gotovinu" },
        {
          p: "Korejski gradovi prelaze na autobusni prijevoz bez gotovine. Seul navodi 183 linije bez gotovine (siječanj 2026.), dok drugi seulski autobusi gotovinu još primaju. Prema Korea Tourism Organization svi gradski autobusi u Incheonu, Daeguu i Gwangjuu prometuju bez gotovine. I pravila za besplatna presjedanja razlikuju se od grada do grada: Seul omogućuje do četiri besplatna presjedanja, Busan dva.",
        },
        { source: { label: "Grad Seul — autobusne linije bez gotovine, siječanj 2026. (na korejskom)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — gradski autobusi", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Kratkoročne karte seulske Climate Card" },
        {
          ul: [
            "Karte s neograničenim brojem vožnji za 1, 2, 3, 5 ili 7 dana po cijeni od 5000 do 20 000 wona, na fizičkoj kartici koja stoji 3000 wona",
            "Valjanost karte počinje nadoplatom – ne može se nadoplatiti unaprijed za kasniji datum",
            "Od 1. listopada 2026. vrijedi u podzemnoj željeznici unutar Seula, u gradskim i lokalnim autobusima registriranima u Seulu (uključujući noćne i kružne) te za izlazak u Terminalima 1 i 2 zračne luke Incheon",
            "Prethodno obuhvaćena područja izvan Seula – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju i druga – više nisu obuhvaćena",
            "Od 17. ožujka 2026. novi automati na linijama 1–8 seulske podzemne željeznice primaju strane kartice Visa i Mastercard za kupnju i nadoplatu karte, uz prosječnu naknadu od 3,7 %",
          ],
        },
        { source: { label: "Grad Seul — područje valjanosti karata Climate Card od 1. listopada 2026. (na korejskom)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Grad Seul — strane kartice na automatima od 17. ožujka 2026. (na korejskom)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Neke stranice na engleskom, uključujući službene, još opisuju prijašnje područje valjanosti Climate Card i navode da se strane kartice ne mogu koristiti. Aktualne informacije sadrže navedene obavijesti Grada Seula iz listopada 2026.",
        },
      ],
      faq: [
        { q: "Radi li T-money i izvan Seula?", a: "Da. Prema Korea Tourism Organization kartice T-money i EZL rade praktički u cijelom javnom prijevozu u zemlji, uključujući taksije i vlakove." },
        { q: "Može li se u Koreji u autobusu platiti gotovinom?", a: "Ne uvijek. Mnogi gradski autobusi ne primaju gotovinu – 183 linije u Seulu i, prema Korea Tourism Organization, svi gradski autobusi u Incheonu, Daeguu i Gwangjuu. Preporučujemo da najprije nabavite prijevoznu karticu." },
      ],
    },
    {
      slug: "mobitel-i-sim-kartica",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM ili eSIM u Koreji: ne zaboravite putovnicu",
      description: "Korejski mobilni operatori moraju provjeravati identitet – kod posjetitelja prema putovnici. Gdje kupiti prepaid SIM kartice i eSIM te što se mijenja u 2026.",
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "prijevoz-t-money", "hitni-brojevi-koreja"],
      blocks: [
        { h2: "Gdje kupiti" },
        {
          ul: [
            "Roaming centri korejskih mobilnih operatora u glavnim međunarodnim zračnim lukama – Incheon, Gimpo, Gimhae i Jeju – prodaju prepaid SIM kartice (USIM) i izdaju kartice naručene online",
            "U Terminalu 1 u Incheonu sva tri operatora imaju na dolaznoj razini roaming centre otvorene 24 sata dnevno",
            "Fizičke USIM kartice prodaju i veliki lanci trgovina mješovite robe, no dostupnost se razlikuje od trgovine do trgovine",
            "eSIM se kupuje online i aktivira pomoću QR koda – unaprijed je preporučljivo provjeriti podržava li telefon eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — struja i komunikacije", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — telekomunikacijske usluge", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Provjera identiteta zakonska je obveza" },
        {
          p: "Korejsko pravo nalaže mobilnim operatorima da provjere identitet osobe koja ugovara uslugu – i putem prodavatelja i trgovina – i dopušta im da odbiju ugovor ako kupac odbije provjeru. Kod stranaca je putovnica jedna od prihvatljivih isprava. Pri kupnji SIM kartice stoga je imajte kod sebe.",
        },
        { source: { label: "Provedbena uredba Zakona o telekomunikacijama, članak 37-7 (na korejskom)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Što se promijenilo u 2026." },
        {
          ul: [
            "Koreja pooštrava aktivaciju mobilnih usluga u borbi protiv prijevara. Od 6. srpnja 2026. postupno se uvodi provjera lica pri aktivacijama s korejskom osobnom iskaznicom ili vozačkom dozvolom",
            "Prema ministarstvu znanosti i ICT-a broj usluga koje stranac može aktivirati na jednu putovnicu smanjen je s dvije na jednu",
            "Provjera prema fotografiji trebala bi se u drugoj polovini 2026. proširiti na iskaznice za strance, a 2027. na putovnice",
          ],
        },
        { source: { label: "Korejsko ministarstvo znanosti i ICT-a — mjere protiv zlouporabe mobilnih usluga, 30. lipnja 2026. (na korejskom)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Cijene ne navodimo i operatore ne preporučujemo. Zahtijeva li određeni podatkovni eSIM putovnicu, ovisi o proizvodu; zakonska provjera identiteta odnosi se na ugovore s korejskim mobilnim operatorima.",
        },
      ],
      faq: [
        { q: "Trebam li za kupnju SIM kartice u Koreji putovnicu?", a: "Da. Korejsko pravo nalaže mobilnim operatorima da provjere identitet kupaca, a kod stranaca je putovnica prihvatljiva isprava." },
        { q: "Može li se SIM kartica kupiti u zračnoj luci Incheon?", a: "Da. Roaming centri operatora u Incheonu prodaju prepaid SIM kartice; u Terminalu 1 sva tri operatora imaju na dolaznoj razini centre otvorene 24 sata dnevno." },
      ],
    },
    {
      slug: "uticnice-i-napon",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Utičnice i napon u Koreji: 220 V, 60 Hz, dva okrugla kontakta",
      description: "Korejske utičnice: dva okrugla kontakta, 220 volti, 60 herca. Europski utikači s dva okrugla kontakta obično odgovaraju bez adaptera – što provjeriti na punjaču.",
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "mobitel-i-sim-kartica"],
      blocks: [
        {
          p: "Standardni napon u Koreji je 220 volti pri 60 herca, a kućne utičnice imaju dva okrugla otvora. Turistička stranica grada Gangneunga navodi te utičnice kao tip C i F – iste kakve su uobičajene u velikom dijelu kontinentalne Europe.",
        },
        { h2: "Što to znači za Vaše uređaje" },
        {
          ul: [
            "Utikači iz kontinentalne Europe obično odgovaraju bez adaptera",
            "Utikači s plosnatim kontaktima – kao u Ujedinjenoj Kraljevini, Sjedinjenim Američkim Državama, kontinentalnoj Kini, Tajvanu i mnogim drugim zemljama – trebaju adapter",
            "Preporučujemo da provjerite natpisnu pločicu punjača: ako je na njoj navedeno INPUT 100–240V, radi pri 220 V. Ako je navedeno samo 110 V ili 120 V, nije namijenjen korejskom naponu",
            "Hoteli ponekad posuđuju ili prodaju adaptere; dostupni su i u zračnim lukama, većim trgovinama i trgovinama mješovite robe",
          ],
        },
        { source: { label: "Korea Tourism Organization — struja i komunikacije", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Provedbeni propis Zakona o elektroenergetici, prilog 3 – standardni napon i frekvencija (na korejskom, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Kakve su utičnice u Koreji?", a: "Utičnice za utikače s dva okrugla kontakta (tip C i F) – kao u većini zemalja kontinentalne Europe. Napon je 220 V pri 60 Hz." },
        { q: "Trebam li u Koreji adapter za hrvatske utikače?", a: "U pravilu ne – utikači iz kontinentalne Europe obično odgovaraju bez adaptera. U svakom slučaju ipak provjerite podatak INPUT na natpisnoj pločici punjača: pri 100–240 V radi i pri 220 V." },
      ],
    },
    {
      slug: "praznici-koreja",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Državni praznici u Koreji: ostatak 2026. i 2027.",
      description: "Službeni državni praznici u Koreji za kraj 2026. i cijelu 2027., uključujući Seollal, Chuseok i zamjenske neradne dane – te dva praznika uvedena 2026.",
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "prijevoz-t-money", "trajanje-boravka-koreja"],
      blocks: [
        {
          p: "Korejske državne praznike određuje zakon, a praznici prema lunarnom kalendaru svake godine mijenjaju datum. Vlada za svaku godinu objavljuje službeni kalendar u Službenom glasilu. Važne su dvije promjene iz 2026.: Praznik rada (1. svibnja) postao je državni praznik, kao i svi nacionalni blagdani – zato je državni praznik ponovno i Dan ustava (17. srpnja).",
        },
        { h2: "Ostatak 2026." },
        { ul: ["Petak, 25. prosinca — Božić"] },
        { h2: "2027. (službeni kalendar)" },
        {
          ul: [
            "1. siječnja (pet) — Nova godina",
            "6.–8. veljače (sub–pon) — Seollal (lunarna Nova godina), sa zamjenskim neradnim danom 9. veljače (uto)",
            "1. ožujka (pon) — Dan pokreta za neovisnost",
            "1. svibnja (sub) — Praznik rada, zamjenski neradni dan 3. svibnja (pon)",
            "5. svibnja (sri) — Dan djece",
            "13. svibnja (čet) — Buddhin rođendan",
            "6. lipnja (ned) — Dan sjećanja (bez zamjenskog neradnog dana)",
            "17. srpnja (sub) — Dan ustava, zamjenski neradni dan 19. srpnja (pon)",
            "15. kolovoza (ned) — Dan oslobođenja, zamjenski neradni dan 16. kolovoza (pon)",
            "14.–16. rujna (uto–čet) — Chuseok",
            "3. listopada (ned) — Dan osnutka države, zamjenski neradni dan 4. listopada (pon)",
            "9. listopada (sub) — Dan hangeula, zamjenski neradni dan 11. listopada (pon)",
            "25. prosinca (sub) — Božić, zamjenski neradni dan 27. prosinca (pon)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — službeni kalendar za 2027., obavijest u Službenom glasilu 2026-0078 (na korejskom)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Uredba o praznicima javnih tijela (na korejskom)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Što očekivati oko Seollala i Chuseoka" },
        {
          p: "Oba velika praznika lunarnog kalendara traju po tri dana i mnogi se ljudi tada vraćaju u svoja rodna mjesta. Ako putovanje pada u to razdoblje, preporučujemo da prijevoz i smještaj rezervirate dovoljno unaprijed. Zakon određuje praznike javnih tijela, a radne dane privatnih tvrtki prepušta radnopravnim propisima; hoće li određena trgovina ili restoran biti otvoreni, stoga ovisi o samom poduzeću. Preporučujemo da to provjerite unaprijed.",
        },
        {
          note: "Vlada može odlukom proglasiti dodatne izvanredne praznike, ponekad s kratkim rokom. Ako neki bude proglašen za 2027., ovu ćemo stranicu ažurirati.",
        },
      ],
      faq: [
        { q: "Kada je Chuseok 2027.?", a: "Od 14. do 16. rujna 2027. (od utorka do četvrtka), prema službenom kalendaru objavljenom u Službenom glasilu." },
        { q: "Kada je Seollal (lunarna Nova godina) 2027.?", a: "Od 6. do 8. veljače 2027., sa zamjenskim neradnim danom u utorak 9. veljače, jer jedan od dana pada u nedjelju." },
      ],
    },
    {
      slug: "voznja-u-koreji",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Vožnja u Koreji: s međunarodnom vozačkom dozvolom tijekom jedne godine",
      description: `Sama nacionalna vozačka dozvola nije dovoljna: posjetitelji voze s međunarodnom vozačkom dozvolom, i to tijekom jedne godine od ulaska. Vozi se desnom stranom, granica alkohola u krvi ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "pusenje-vejp-alkohol", "hitni-brojevi-koreja"],
      blocks: [
        {
          p: "Pravilo koje mnoge iznenadi: u Koreji sama nacionalna vozačka dozvola ne ovlašćuje na vožnju. Korejska agencija za sigurnost cestovnog prometa (Road Traffic Authority) to izričito navodi.",
        },
        { h2: "Što je potrebno" },
        {
          ul: [
            "Međunarodna vozačka dozvola (IDP) izdana prema Ženevskoj konvenciji o cestovnom prometu iz 1949. ili Bečkoj konvenciji o cestovnom prometu iz 1968., ili",
            "IDP ili vozačka dozvola koja se priznaje na temelju bilateralnog sporazuma između Koreje i zemlje izdavanja",
            "Vrijedi godinu dana od dana ulaska u Koreju i samo za navedene kategorije vozila",
            "Ovlašćuje na najam automobila, ali ne i na upravljanje vozilom radi stjecanja zarade, poput taksija ili unajmljenog teretnog vozila",
          ],
        },
        {
          note: "O priznavanju Vaše vozačke dozvole tijela Vaše zemlje mogu imati konkretnije informacije: preporučujemo da pogledate i putne preporuke ministarstva vanjskih poslova svoje zemlje te da sve prije polaska provjerite kod tvrtke za najam vozila ili kod Road Traffic Authority.",
        },
        { source: { label: "Korejski zakon o cestovnom prometu, članak 96 (na korejskom)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — strane vozačke dozvole (na korejskom)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Najam automobila" },
        {
          p: "Prema Korea Tourism Organization tvrtke za najam vozila zahtijevaju IDP, putovnicu i kreditnu karticu na ime vozača, a vozači moraju biti stariji od 21 godine. Neke žele vidjeti i nacionalnu vozačku dozvolu, stoga je preporučljivo imati je kod sebe. Riječ je o uvjetima tvrtki za najam, a ne o zakonskim obvezama; preporučujemo da ih provjerite kod tvrtke kod koje rezervirate.",
        },
        { source: { label: "Korea Tourism Organization — vožnja u Koreji", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Prometna pravila" },
        {
          ul: [
            "Vozi se desnom stranom",
            "Svi putnici na svim sjedalima moraju biti vezani; mala djeca trebaju dječju autosjedalicu",
            `Granica alkohola u krvi je ${BAC} i vrijedi i za bicikle. Na zahtjev policije obvezno je pristupiti alkotestu`,
            "Vozači i suvozači na motociklima moraju nositi kacigu",
            "Udaljenosti se navode u kilometrima, brzine u km/h",
          ],
        },
      ],
      faq: [
        { q: "Može li se u Koreji voziti s nacionalnom vozačkom dozvolom?", a: "Samo s njom ne. Prema Road Traffic Authority vozačka dozvola izdana u inozemstvu nije dovoljna. Posjetitelji trebaju međunarodnu vozačku dozvolu prema Ženevskoj ili Bečkoj konvenciji ili dozvolu koja se priznaje na temelju bilateralnog sporazuma." },
        { q: "Koliko dugo u Koreji vrijedi međunarodna vozačka dozvola?", a: "Godinu dana od dana ulaska u Koreju (korejski zakon o cestovnom prometu, članak 96)." },
      ],
    },
    {
      slug: "zdravstvena-skrb-koreja",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Zdravstvena skrb u Koreji: liječenje plaćate sami, stoga je potrebno osiguranje",
      description: "Turisti nisu obuhvaćeni korejskim nacionalnim zdravstvenim osiguranjem. Bolnice s prevoditeljima, ispravan broj za poziv i zašto je važno putno osiguranje.",
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "hitni-brojevi-koreja", "lijekovi-na-putovanju"],
      blocks: [
        { h2: "Turisti nemaju javno osiguranje" },
        {
          p: "Korejsko nacionalno zdravstveno osiguranje (National Health Insurance) obuhvaća strance tek nakon prijave boravka (registracija stranca) i određenog razdoblja boravka u Koreji ili ako rade za korejskog poslodavca. Tko ulazi bez vize ili s K-ETA, nije osiguran i liječenje plaća sam.",
        },
        {
          p: "Sporazum koji bi turistima jamčio besplatno ili jeftinije liječenje u Koreji nismo pronašli. Stoga izričito preporučujemo putno zdravstveno osiguranje koje pokriva i repatrijaciju. Preporuke za putnike iz Vaše zemlje pronaći ćete u putnim informacijama ministarstva vanjskih poslova svoje zemlje.",
        },
        { source: { label: "Zakon o nacionalnom zdravstvenom osiguranju, članak 109 (na korejskom)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Bolnice s prevoditeljima" },
        {
          p: "Mnoge velike korejske bolnice imaju International Health Care Center s osobljem koje govori engleski i druge jezike te pomaže pri naručivanju i liječenju. Korea Tourism Organization objavljuje njihov popis, koji uključuje Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital i Seoul St. Mary's. Rade u radno vrijeme radnim danima – navečer i vikendom treba se obratiti hitnoj službi.",
        },
        { source: { label: "Korea Tourism Organization — hitni slučajevi i međunarodne klinike", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Koji broj nazvati" },
        {
          ul: [
            "119 — hitna medicinska pomoć (i vatrogasci)",
            "1339 — neprekidna linija Korejske agencije za kontrolu i prevenciju bolesti (KDCA) za pitanja o bolestima i pri sumnji na zaraznu bolest. To nije broj hitne medicinske pomoći. Strancima je dostupna putem trostranog poziva s linijom 1330 ili 1345",
            "1330 — Korea Travel Helpline za prevođenje i turističke informacije (+82-2-1330 iz inozemstva)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — pozivni centar 1339 (na korejskom)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Lijekovi koje nosite sa sobom zasebno su pitanje: za neke uobičajene lijekove na recept potrebna je dozvola prije polaska. Vidjeti stranicu o lijekovima na putovanju.",
        },
      ],
      faq: [
        { q: "Je li liječenje u Koreji za turiste besplatno?", a: "Ne. Kratkoročni posjetitelji nisu obuhvaćeni korejskim nacionalnim zdravstvenim osiguranjem i liječenje plaćaju sami; stoga izričito preporučujemo putno zdravstveno osiguranje." },
        { q: "Je li 1339 broj za hitne slučajeve?", a: "Ne za hitnu medicinsku pomoć. 1339 je linija agencije za kontrolu bolesti za pitanja o bolestima i pri sumnji na zarazu. Hitna medicinska pomoć poziva se na broj 119." },
      ],
    },
    {
      slug: "hitni-brojevi-koreja",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Brojevi za hitne slučajeve u Koreji: 112, 119 i pomoć na engleskom",
      description: "112 za policiju, 119 za vatrogasce i hitnu medicinsku pomoć. Koje linije nude prevođenje (hrvatski nije dostupan), aplikacija Emergency Ready i upozorenja na mobitelu.",
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-koreju", "zdravstvena-skrb-koreja", "mobitel-i-sim-kartica"],
      blocks: [
        { h2: "Brojevi" },
        {
          ul: [
            "112 — policija",
            "119 — vatrogasci i hitna medicinska pomoć",
            "1339 — pitanja o zaraznim bolestima (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: turističke informacije, prevođenje i pritužbe, telefonom ili putem chata (+82-2-1330 iz inozemstva)",
            "1345 — Immigration Contact Center korejskog ministarstva pravosuđa (+82-2-1345 iz inozemstva)",
          ],
        },
        { source: { label: "Korea Tourism Organization — hitni slučajevi", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Pomoć na Vašem jeziku" },
        {
          ul: [
            "1345: korejski, kineski i engleski od 9:00 do 22:00; vijetnamski, tajlandski, japanski, mongolski, indonezijski/malajski, francuski, bengalski, urdu, ruski, nepalski, kmerski, burmanski, njemački, španjolski, filipinski, arapski i sinhalski od 9:00 do 18:00. Hrvatski nije među dostupnim jezicima: preporučujemo engleski. Pozivi se naplaćuju",
            "112: od ožujka 2024. policijska linija 24 sata dnevno nudi prevođenje na engleski i kineski putem trostranog poziva",
            "1330: Korea Tourism Organization navodi engleski, japanski, kineski, ruski, vijetnamski, tajlandski, malajski i indonezijski – ne i hrvatski",
            "Linija 119 prima prijave i SMS-om, s fotografijama ili videozapisima, što je korisno kada je govor otežan",
          ],
        },
        { source: { label: "Korean Culture and Information Service — neprekidno prevođenje za liniju 112 (2024.)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (na korejskom)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Aplikacija Emergency Ready i upozorenja na mobitelu" },
        {
          p: "Aplikacija Emergency Ready korejske vlade prikazuje upozorenja na katastrofe, skloništa, najbliže hitne službe i policijske postaje te upute za prvu pomoć. Korea Tourism Organization navodi da je dostupna na 22 jezika, među ostalima na engleskom, kineskom, njemačkom i francuskom. Neovisno o tome, od veljače 2024. najhitnije SMS poruke upozorenja, koje se šalju na sve mobitele u određenom području, navode vrstu katastrofe i jačinu potresa i na engleskom, a ne samo na korejskom.",
        },
        { source: { label: "Korea Tourism Organization — korisne aplikacije i usluge", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Korejsko ministarstvo unutarnjih poslova i sigurnosti — engleski u upozorenjima za hitne slučajeve, 28. veljače 2024. (na korejskom)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Vježbe civilne zaštite" },
        {
          p: "U Koreji se redovito održavaju vježbe civilne zaštite: oglašavaju se sirene, promet se zaustavlja, a ljudi se upućuju u skloništa, često u postajama podzemne željeznice ili podzemnim garažama. Preporuke za putnike pronaći ćete u putnim informacijama ministarstva vanjskih poslova svoje zemlje.",
        },
        {
          note: "Izgubljene stvari? Policija vodi portal izgubljenih i nađenih stvari lost112.go.kr na korejskom, engleskom, japanskom i kineskom.",
        },
      ],
      faq: [
        { q: "Koji je broj za hitne slučajeve u Koreji?", a: "112 za policiju, 119 za vatrogasce i hitnu medicinsku pomoć." },
        { q: "Postoji li u Koreji linija za pomoć na hrvatskom?", a: "Ne. Ni Immigration Contact Center 1345 ni Korea Travel Helpline 1330 ne nude hrvatski; preporučujemo engleski. Policijska linija 112 nudi neprekidno prevođenje na engleski i kineski." },
      ],
    },
  ],
};
