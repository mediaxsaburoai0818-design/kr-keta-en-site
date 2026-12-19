import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Polski – strony praktyczne po przylocie (tłumaczenie data/pages-practical.ts na wzór de-practical.ts, 2026-12-19).
 * Czytelnicy: posiadacze polskich paszportów. Rejestr: formy bezosobowe / „Państwo”.
 * Polska jest zwolniona z K-ETA do EXEMPT_UNTIL (komunikat K-ETA z 23.11.2026) → karta przylotu wymagana;
 * Polska jest na liście 42 krajów e-gate.
 * ⚠️ Liczby wyłącznie przez F. Nie zmieniać faktów – tylko język.
 * ⚠️ Brak twierdzeń o polskim prawie jazdy, umowach zdrowotnych Polska–Korea ani komunikatach MSZ.
 * ⚠️ 1345 i 1330: języka polskiego nie ma wśród obsługiwanych → zalecać angielski.
 * Fakty i źródła: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Zapis lokalny. ⚠️ Wartości odpowiadają FACTS (nie dodawać innych danych). */
const EXEMPT_UNTIL = "31 grudnia 2027 r."; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 marca 2026 r."; // = F.egateSince
const POWERBANK_SINCE = "20 kwietnia 2026 r."; // = F.powerBankSince
const LIQUID_BAG = "1 litra"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03%"; // = F.bacLimit

const CHECKED = "12 października 2026 r.";
/** Strona dodana 2026-11-15 (lotniska-korea), sprawdzona w oficjalnych źródłach tego dnia */
const CHECKED_NEW = "15 listopada 2026 r.";
/** Strona podająca datę końca zwolnienia, sprawdzona 2026-12-19 */
const CHECKED_EXEMPT = "19 grudnia 2026 r.";
const ADDED = "2026-12-19";

export const plPractical: PracticalPack = {
  ui: { faq: "Najczęściej zadawane pytania", source: "Źródło", related: "Inne tematy" },
  articles: [
    {
      slug: "przylot-do-korei",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Przylot do Korei: praktyczny przewodnik dla posiadaczy K-ETA i osób zwolnionych",
      description:
        "K-ETA pozwala wejść na pokład. Co dalej – karta przylotu, e-bramki, pieniądze, zwrot podatku, komunikacja, zdrowie, sytuacje awaryjne – sprawdzone w oficjalnych źródłach.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["karta-przylotu-i-e-bramki", "zwolnienie-keta-2027", "dlugosc-pobytu-korea"],
      blocks: [
        {
          p: `K-ETA – albo tymczasowe zwolnienie, które do ${EXEMPT_UNTIL} obejmuje wiele obywatelstw, w tym Polskę – rozstrzyga tylko jedną kwestię: czy można wsiąść do samolotu do Korei bez wizy. Posiadacze polskich paszportów nie potrzebują więc K-ETA do tej daty; jeżeli zwolnienie nie zostanie ponownie przedłużone, K-ETA będzie prawdopodobnie znów wymagana od 1 stycznia 2028 r. Ani K-ETA, ani zwolnienie nie mówią jednak, co dzieje się na lotnisku, co można przywieźć, jak płacić, jak się przemieszczać ani co robić, gdy coś pójdzie nie tak. Tym zajmują się poniższe strony. Każda została sprawdzona u właściwego organu koreańskiego i odsyła do niego.`,
        },
        { h2: "Na granicy" },
        { links: ["karta-przylotu-i-e-bramki", "kontrola-graniczna-przylot", "kwarantanna-zywnosc", "limity-celne-korea", "zwolnienie-keta-2027", "leki-w-podrozy", "podroz-z-dziecmi", "paszport-i-dane"] },
        { h2: "Pieniądze" },
        { links: ["pieniadze-i-napiwki", "zwrot-podatku-korea"] },
        { h2: "Przemieszczanie się i łączność" },
        { links: ["lotniska-korea", "komunikacja-t-money", "jazda-samochodem-korea", "telefon-i-karta-sim", "gniazdka-i-napiecie", "swieta-korea"] },
        { h2: "Zdrowie i bezpieczeństwo" },
        { links: ["opieka-medyczna-korea", "numery-alarmowe-korea", "palenie-e-papierosy-alkohol"] },
        { h2: "Lot powrotny" },
        { links: ["plyny-i-powerbanki", "wyjazd-i-ponowny-wjazd", "dlugosc-pobytu-korea"] },
        {
          note: "Temat, któremu nie poświęciliśmy osobnej strony: ważność paszportu. Prawo koreańskie wymaga ważnego paszportu; nie znaleźliśmy oficjalnego minimalnego okresu ważności dla osób wjeżdżających bez wizy. Linie lotnicze i kraje tranzytowe mogą stosować własne zasady – należy sprawdzić je u nich.",
        },
      ],
    },
    {
      slug: "lotniska-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Główne międzynarodowe lotniska Korei: Incheon, Gimpo, Gimhae i Jeju",
      description:
        "Terminal w Incheon należy sprawdzić na bilecie elektronicznym, przed rezerwacją dalszych połączeń doliczyć 1–2 godziny na odprawę wjazdową i korzystać wyłącznie z oficjalnych postojów taksówek.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["przylot-do-korei", "karta-przylotu-i-e-bramki", "tranzyt-przez-koree", "komunikacja-t-money"],
      blocks: [
        {
          p: "Większość podróżnych z zagranicy przylatuje na Incheon International Airport, zarządzane przez Incheon International Airport Corporation. Lotniskami Gimpo, Gimhae (Pusan) i Jeju zarządza Korea Airports Corporation.",
        },
        { h2: "Incheon: dwa terminale" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Dla Terminalu 2 wymienione są m.in. Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan i Delta Air Lines",
            "Dla Terminalu 1 wymienione są m.in. Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines oraz inne linie zagraniczne",
            "Informacja: 1577-2600 (godz. 7–22, przez cały rok)",
          ],
        },
        {
          note: "Według lotniska Incheon rzeczywisty terminal może być inny z powodu lotów code-share i innych porozumień między liniami lotniczymi. Terminal należy sprawdzić na bilecie elektronicznym.",
        },
        { h2: "Przylot do Incheon" },
        {
          ul: [
            "Osoby przylatujące do Concourse (budynku satelitarnego) dojeżdżają do terminalu kolejką wahadłową (kursuje całodobowo)",
            "Następnie odbywa się kontrola graniczna. Według informacji lotniska Incheon kartę przylotu wypełniają tylko niezarejestrowani cudzoziemcy; przewodnik K-ETA wyjaśnia, że posiadacze K-ETA nie muszą jej składać. Osoby podróżujące z polskim paszportem bez K-ETA muszą więc wypełnić kartę przylotu",
            "Po kontroli granicznej schodami ruchomymi zjeżdża się na parter, do odbioru bagażu",
          ],
        },
        { h2: "Z Incheon do miasta" },
        {
          ul: [
            "Lotnisko Incheon zaleca, aby przy rezerwacji transportu publicznego doliczyć 1–2 godziny po wylądowaniu na formalności wjazdowe",
            "Stacje Airport Railroad (AREX) znajdują się w Transportation Center, na poziomie -1 każdego terminalu. Według mapy linii przejazd z Terminalu 1 na lotnisko Gimpo trwa ok. 44 minut; na Gimpo można przesiąść się do linii metra 5 i 9, Gimpo Goldline oraz Seohae Line",
            "AREX łączy także oba terminale: ok. 6 minut, 1050 wonów – przejazd jest płatny",
            "Bilety autobusowe kupuje się w Terminalu 1 wewnątrz, obok wyjść 4 i 9, oraz na zewnątrz w pobliżu wyjść 4, 6, 7, 8, 11 i 13",
            "Taksówki: lotnisko Incheon ostrzega, że częste jest nielegalne nagabywanie pasażerów i zawyżanie opłat przez call-vany podające się za taksówki, i zaleca korzystanie z oficjalnych postojów taksówek",
            "Dostawa bagażu (T-Luggage): stanowisko naprzeciwko stanowisk odprawy B na 3. piętrze Terminalu 1 oraz naprzeciwko stanowisk odprawy H na 3. piętrze Terminalu 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seul)" },
        {
          p: "Gimpo International Airport mieści się pod adresem 112 Haneul-gil, Gangseo-gu, Seul, i ma oddzielne terminale dla lotów krajowych i międzynarodowych. Stacja Gimpo Airport łączy Airport Railroad z liniami metra 5 i 9, Gimpo Goldline oraz Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Pusan)" },
        {
          p: "Gimhae International Airport znajduje się w dzielnicy Gangseo-gu w Pusanie. Nowy terminal międzynarodowy otwarto w październiku 2007 r. i rozbudowano w lipcu 2017 r. Autobus limousine do Seomyeon i Bujeon odjeżdża z obu terminali, międzynarodowego i krajowego, z przystanku nr 3 na parterze.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport mieści się pod adresem 2 Gonghang-ro, Jeju-si, Jeju-do. Autobus limousine 600 zatrzymuje się przed wyjściem nr 5",
            `Od 1 września 2022 r. podróżni z krajów objętych K-ETA muszą uzyskać K-ETA przed wejściem na pokład samolotu lub statku płynącego z zagranicy na Jeju, chyba że obejmuje ich zwolnienie – tak jak w pozostałej części Korei. Posiadaczy polskich paszportów zwolnienie obejmuje obecnie do ${EXEMPT_UNTIL}`,
            "Dla Jeju istnieje ponadto osobne zwolnienie z obowiązku wizowego w celach turystycznych i tranzytowych przy bezpośrednim locie lub rejsie międzynarodowym, z pobytem do 30 dni ograniczonym do wyspy. Niektóre obywatelstwa są z niego wyłączone; ich lista jest opublikowana na Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Rejestracja w e-bramkach w dniu przylotu – możliwa także dla osób podróżujących z polskim paszportem – jest opisana na stronie poświęconej karcie przylotu i e-bramkom.",
        },
      ],
      faq: [
        { q: "Do którego terminalu w Incheon przylatuje samolot?", a: "To zależy od linii lotniczej, a w przypadku lotów code-share może się zmieniać. Według lotniska Incheon terminal należy sprawdzić na bilecie elektronicznym." },
        { q: "Jak przedostać się między Terminalem 1 a Terminalem 2 w Incheon?", a: "Koleją Airport Railroad. Lotnisko Incheon podaje czas przejazdu ok. 6 minut i opłatę 1050 wonów; przejazd jest płatny." },
      ],
    },
    {
      slug: "karta-przylotu-i-e-bramki",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Karta przylotu i e-bramki w Korei: kto co wypełnia i kto przechodzi szybciej",
      description: `Bez K-ETA wypełnia się kartę przylotu (online na ${F.earrivalDaysBefore} dni przed przylotem). Od ${EGATE_SINCE} podróżni z ${F.egateCountries} krajów, którzy ukończyli ${F.egateMinAge} lat, mogą korzystać z e-bramek.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "podroz-z-dziecmi", "zwolnienie-keta-2027"],
      blocks: [
        {
          p: "O przebiegu przylotu do Korei decydują dwie kwestie i żadna z nich nie jest samą K-ETA: czy trzeba złożyć kartę przylotu oraz czy można korzystać z automatycznych bramek zamiast obsługiwanych stanowisk.",
        },
        { h2: "Kto musi złożyć kartę przylotu" },
        {
          p: "Co do zasady każdy cudzoziemiec składa kartę przylotu przy wjeździe do Korei. Głównym wyjątkiem dla podróżnych jest ważna K-ETA: jej posiadacze wjeżdżający bez wizy nie muszą jej wypełniać. Wszyscy pozostali muszą – również osoby, które nie potrzebują K-ETA. Dla podróżujących z polskim paszportem oznacza to obecnie: kartę przylotu należy wypełnić.",
        },
        {
          ul: [
            `Obywatele krajów objętych tymczasowym zwolnieniem z K-ETA (do ${EXEMPT_UNTIL}, w tym Polski) – karta wymagana`,
            `Osoby w wieku do ${F.ketaChildMaxAge} lat oraz od ${F.ketaSeniorMinAge} lat, zwolnione z K-ETA ze względu na wiek – karta wymagana`,
            "Posiadacze wizy – karta wymagana (także jeśli mają również K-ETA, ale wjeżdżają na podstawie wizy)",
            "Posiadacze ważnej K-ETA wjeżdżający bez wizy – bez karty",
          ],
        },
        {
          note: "To jedyna praktyczna korzyść z wnioskowania o K-ETA mimo zwolnienia: według władz koreańskich osoby zwolnione mogą mimo to złożyć wniosek, uiścić opłatę i w ten sposób uniknąć karty przylotu. Czy jest to warte kosztu, pozostaje decyzją indywidualną – sama karta jest bezpłatna, a jej wypełnienie zajmuje kilka minut.",
        },
        { h2: "e-Arrival card (elektroniczna karta przylotu)" },
        {
          ul: [
            `Wypełnia się ją na e-arrivalcard.go.kr najwcześniej na ${F.earrivalDaysBefore} dni przed przylotem, licząc według czasu koreańskiego i łącznie z dniem przylotu (przylot 31. dnia miesiąca: złożenie 29., 30. lub 31.)`,
            "Jest bezpłatna. Oficjalna strona działa w przeglądarce na komputerze i smartfonie; aplikacji nie ma",
            "Ma taką samą moc jak karta papierowa, która pozostaje dostępna dla osób ją preferujących",
            `Traci ważność po ${F.earrivalValidHours} godzinach od złożenia oraz z chwilą kontroli granicznej: przy każdym wjeździe wypełnia się nową`,
            "Można ją wypełnić także po wylądowaniu, o ile nie dotarło się jeszcze do stanowiska kontroli granicznej",
            "To system odrębny od K-ETA. Strony oferujące oba dokumenty odpłatnie nie są oficjalne",
          ],
        },
        { source: { label: "Ministerstwo Sprawiedliwości Korei — przewodnik po e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Ministerstwo Sprawiedliwości Korei — kto musi wypełnić e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Odciski palców i zdjęcie" },
        {
          p: `Od cudzoziemców w wieku ${F.biometricsMinAge} lat i starszych przy wjeździe pobiera się odciski obu palców wskazujących i wykonuje zdjęcie twarzy. Osoby poniżej ${F.biometricsMinAge} lat są z tego zwolnione.`,
        },
        { source: { label: "Korea Immigration Service — weryfikacja odcisków palców cudzoziemców", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "E-bramki przy przylocie dla podróżnych" },
        {
          p: `Od ${EGATE_SINCE} podróżni w wieku ${F.egateMinAge} lat i starsi, wjeżdżający bez wizy, z ${F.egateCountries} krajów i regionów mogą zarejestrować się po przylocie, a następnie korzystać z automatycznych bramek wjazdowych. Polska jest wśród nich: lista obejmuje państwa UE i strefy Schengen, a ponadto m.in. Wielką Brytanię, Kanadę, Japonię, Tajwan, Hongkong, Makau, Singapur, Zjednoczone Emiraty Arabskie, Meksyk, Australię i Nową Zelandię. Stanów Zjednoczonych na niej nie ma.`,
        },
        {
          ul: [
            "Stanowiska rejestracji znajdują się w halach przylotów lotnisk Incheon (Terminal 1 i 2) oraz Jeju",
            "Procedura: skan paszportu, rejestracja odcisków palców, rejestracja twarzy – następnie przejście przez bramkę",
            "Po rejestracji z bramek można korzystać także podczas kolejnych podróży, również na innych lotniskach",
          ],
        },
        { h2: "E-bramki przy wylocie" },
        {
          p: `Przy wylocie jest prościej: podróżni krótkoterminowi w wieku ${F.egateMinAge} lat i starsi mogą korzystać z e-bramek wyjazdowych bez wcześniejszej rejestracji.`,
        },
        { source: { label: `Komunikat prasowy Ministerstwa Sprawiedliwości Korei, 16 marca 2026 r. — e-bramki przy przylocie otwarte dla ${F.egateCountries} krajów (po koreańsku, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Korzystanie z e-bramki nie zmienia długości pobytu. Dozwolony okres nadal zależy od zwolnienia z obowiązku wizowego przewidzianego dla danego kraju, a dostępu do bramek nie daje K-ETA.",
        },
      ],
      faq: [
        {
          q: "Czy karta przylotu jest potrzebna, skoro Polska jest zwolniona z K-ETA?",
          a: "Tak. Podróżni objęci tymczasowym zwolnieniem, a także dzieci i seniorzy zwolnieni ze względu na wiek, muszą złożyć kartę przylotu – online (e-Arrival card) lub papierową. Zwolnieni są z tego wyłącznie posiadacze ważnej K-ETA wjeżdżający bez wizy.",
        },
        {
          q: "Czy obywatele Polski mogą korzystać z e-bramek przy przylocie do Korei?",
          a: `Tak. Polska jest wśród ${F.egateCountries} krajów i regionów, których obywatele wjeżdżający bez wizy, w wieku ${F.egateMinAge} lat i starsi, mogą od ${EGATE_SINCE} zarejestrować się po przylocie do Incheon lub Jeju, a następnie korzystać z bramek. Stanów Zjednoczonych nie ma na liście.`,
        },
        {
          q: "Czy e-Arrival card to to samo co K-ETA?",
          a: `Nie. e-Arrival card to bezpłatna deklaracja wjazdowa ważna na jeden wjazd; K-ETA to płatne zezwolenie na podróż ważne do ${F.validYears} lat. Oficjalna strona wyraźnie to zaznacza.`,
        },
      ],
    },
    {
      slug: "plyny-i-powerbanki",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Lot powrotny z Korei: zasada ${LIQUID_ML} i maksymalnie ${F.powerBankMax} powerbanki`,
      description: `Bagaż podręczny: płyny w pojemnikach do ${LIQUID_ML} w torebce o pojemności do ${LIQUID_BAG}. Od ${POWERBANK_SINCE} maksymalnie ${F.powerBankMax} powerbanki na osobę, bez ładowania na pokładzie.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "zwrot-podatku-korea", "leki-w-podrozy"],
      blocks: [
        {
          p: "Zasady dotyczące płynów podczas kontroli bezpieczeństwa na koreańskich lotniskach to znane już zasady międzynarodowe. Nowość 2026 r. dotyczy powerbanków: Korea stosuje obecnie jedną z najsurowszych reguł, którą przyjęto jako standard międzynarodowy.",
        },
        { h2: "Płyny w bagażu podręcznym (loty międzynarodowe)" },
        {
          ul: [
            `Każdy pojemnik maksymalnie ${LIQUID_ML} – liczy się pojemność pojemnika, a nie ilość pozostała w środku`,
            `Wszystkie pojemniki w jednej przezroczystej, zamykanej plastikowej torebce o pojemności nie większej niż ${LIQUID_BAG} na osobę`,
            "Dotyczy to także żywności płynnej lub w postaci żelu – w tym gochujangu i kimchi",
            "Na lotach krajowych w Korei nie ma limitu płynów",
          ],
        },
        { h2: "Wyjątki" },
        {
          ul: [
            `Artykuły dla niemowląt i dzieci do ${F.babyItemsMaxAge} lat – mleko, woda, soki, żywność dla dzieci, chusteczki nawilżane – w ilości potrzebnej na czas lotu`,
            `Leki w płynie powyżej ${LIQUID_ML} (np. insulina) z zaświadczeniem lekarskim lub receptą w języku koreańskim lub angielskim, w ilości potrzebnej na pokładzie; reszta do bagażu rejestrowanego`,
            "Płyny kupione w strefie wolnocłowej w dowolnej ilości, ale wyłącznie w zaplombowanej torbie duty free, nieotwieranej do wejścia na pokład samolotu do miejsca docelowego",
          ],
        },
        {
          note: "Przy przesiadce na innym lotnisku obowiązują zasady tego lotniska i płyny mogą tam zostać odebrane, nawet jeśli w Incheon je przepuszczono. Przed zakupami w strefie wolnocłowej na lot z przesiadką warto zapytać linię lotniczą.",
        },
        { source: { label: "Incheon International Airport — przedmioty zakazane i objęte ograniczeniami (po koreańsku)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — najczęstsze pytania o przedmioty objęte ograniczeniami (po koreańsku)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Powerbanki od ${POWERBANK_SINCE}` },
        {
          ul: [
            `Maksymalnie ${F.powerBankMax} powerbanki na osobę, każdy nie więcej niż ${F.powerBankWh}`,
            "Powerbanki od 100 do 160 Wh wymagają zgody linii lotniczej; powyżej 160 Wh są niedozwolone",
            "Wyłącznie w bagażu podręcznym – w bagażu rejestrowanym powerbanki są niedozwolone",
            "Na pokładzie nie wolno ładować powerbanka ani używać go do ładowania telefonu lub innych urządzeń",
          ],
        },
        {
          p: "Korea wprowadziła tę zasadę po pożarze powerbanka na pokładzie samolotu Air Busan w styczniu 2025 r. Organizacja Międzynarodowego Lotnictwa Cywilnego (ICAO) włączyła ją 27 marca 2026 r. do swoich przepisów o towarach niebezpiecznych. Niektóre kraje stosują już surowsze zasady – limity własnej linii lotniczej warto sprawdzić także dla lotu powrotnego.",
        },
        { source: { label: "Ministerstwo Gospodarki Przestrzennej i Transportu Korei — zasady dotyczące powerbanków, 8 kwietnia 2026 r. (po koreańsku)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Czasem można przeczytać, że koreańskie lotniska złagodziły limit płynów dzięki nowym skanerom. Na stronach Ministerstwa Transportu i lotniska Incheon nie znaleźliśmy na to potwierdzenia: nadal podawana jest tam zasada ${LIQUID_ML} i właśnie na niej należy się opierać.`,
        },
      ],
      faq: [
        {
          q: "Czy można zabrać kimchi do bagażu podręcznego?",
          a: `Tylko w pojemnikach do ${LIQUID_ML} w torebce o pojemności do ${LIQUID_BAG} – lotnisko Incheon traktuje je jako żywność płynną. Większe ilości należy przewozić w bagażu rejestrowanym.`,
        },
        {
          q: "Ile powerbanków można zabrać na lot z Korei?",
          a: `Od ${POWERBANK_SINCE}: do ${F.powerBankMax} na osobę, każdy nie więcej niż ${F.powerBankWh}, wyłącznie w bagażu podręcznym, a w czasie lotu nie wolno ich ani ładować, ani używać.`,
        },
      ],
    },
    {
      slug: "pieniadze-i-napiwki",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Pieniądze w Korei: won, karty, napiwki i gotówka powyżej ${F.cashDeclareOver}`,
      description: `Karty są akceptowane niemal wszędzie, na targach często wymagana jest gotówka, napiwków się nie daje. Gotówkę i czeki powyżej ${F.cashDeclareOver} należy zgłosić przy wjeździe.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "zwrot-podatku-korea", "komunikacja-t-money"],
      blocks: [
        { p: "Walutą Korei jest won (KRW, ₩). W obiegu są banknoty o nominałach 1000, 5000, 10 000 i 50 000 wonów oraz monety 10, 50, 100 i 500 wonów." },
        { h2: "Karty i gotówka" },
        {
          ul: [
            "Według Korea Tourism Organization karty Visa, Mastercard, American Express, JCB i UnionPay są akceptowane w większości sklepów, hoteli i domów towarowych",
            "Na tradycyjnych targach i w ulicznych straganach często przyjmuje się wyłącznie gotówkę – warto ją mieć przy sobie",
            "Doładowywane przedpłacone karty komunikacyjne, takie jak T-money, służą także jako środek płatniczy w punktach partnerskich oznaczonych logo karty",
            "Pieniądze wymienia się w banku lub u autoryzowanego kantoru; banki są zwykle czynne w dni robocze w godz. 9–16",
          ],
        },
        { source: { label: "Korea Tourism Organization — waluta i wymiana", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Napiwki" },
        {
          p: "Korea Tourism Organization wypowiada się jednoznacznie: w Korei napiwki nie są ani konieczne, ani oczekiwane. Dodatkowa woda i dokładki przystawek w restauracji są bezpłatne.",
        },
        { source: { label: "Korea Tourism Organization — kuchnia koreańska", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Powyżej ${F.cashDeclareOver} przy sobie` },
        {
          p: `Jeżeli przewożone waluty obce, banknoty w wonach i czeki – w tym czeki bankowe w wonach – łącznie przekraczają ${F.cashDeclareOver}, należy to zgłosić w urzędzie celnym przy wjeździe. Zaznacza się punkt 3 deklaracji celnej i podaje kwotę; urząd celny wydaje potwierdzenie zgłoszenia. Potwierdzenia nie można uzyskać po opuszczeniu strefy przylotów – zgłoszenia należy więc dokonać od razu po przylocie.`,
        },
        {
          ul: [
            "Jest to obowiązek zgłoszenia, a nie limit – można przewieźć więcej, pod warunkiem zgłoszenia",
            `Za brak zgłoszenia grozi kara administracyjna do ${F.cashAdminFineMax}`,
            `Jeżeli niezgłoszona kwota przekracza ${F.cashCriminalOver}, jest to przestępstwo (do roku pozbawienia wolności lub grzywna)`,
            "Przy wyjeździe podróżni mogą wywieźć bez ponownego zgłoszenia kwotę do wysokości zgłoszonej przy wjeździe",
          ],
        },
        { source: { label: "Korea Customs Service — zgłoszenie walut obcych", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Ustawa o transakcjach dewizowych (Foreign Exchange Transactions Act) (po koreańsku)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Czy w koreańskich restauracjach zostawia się napiwek?", a: "Nie. Według Korea Tourism Organization w Korei napiwki nie są ani konieczne, ani oczekiwane." },
        {
          q: "Ile gotówki można przywieźć do Korei?",
          a: `Górnego limitu nie ma. Jeżeli jednak waluty obce, banknoty w wonach i czeki łącznie przekraczają ${F.cashDeclareOver}, kwotę należy zgłosić w urzędzie celnym przy wjeździe.`,
        },
      ],
    },
    {
      slug: "zwrot-podatku-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Zwrot podatku VAT w Korei: od ${F.taxRefundMin} – także od razu w sklepie`,
      description: `Podróżni otrzymują zwrot VAT od zakupów o wartości od ${F.taxRefundMin}. Od razu w sklepie: przy zakupie poniżej ${F.immediateRefundPerPurchase}, do ${F.immediateRefundTotal} na podróż.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "pieniadze-i-napiwki", "plyny-i-powerbanki"],
      blocks: [
        {
          p: "W Korei ceny zawierają VAT. Zagraniczni podróżni mogą uzyskać jego zwrot za towary wywożone przy wyjeździe, pod warunkiem że zakupu dokonano w sklepie uczestniczącym w systemie tax free, a towary opuszczą Koreę w wyznaczonym terminie.",
        },
        { h2: "Kto ma prawo do zwrotu" },
        {
          ul: [
            "Osoby niebędące rezydentami Korei – Korea Tourism Organization określa je jako cudzoziemców przebywających w Korei krócej niż sześć miesięcy",
            "Prawa do zwrotu nie mają rezydenci Korei, przedsiębiorstwa ani personel dyplomatyczny i wojskowy stacjonujący w Korei",
          ],
        },
        { h2: "Zasady" },
        {
          ul: [
            `Co najmniej ${F.taxRefundMin} za jeden zakup (z podatkiem) w sklepie oferującym zakupy tax free`,
            `Towary muszą opuścić Koreę w ciągu ${F.taxRefundExportMonths} miesięcy od zakupu`,
            "Wyłączone są wyroby tytoniowe, leki uzależniające oraz towary objęte zakazem przywozu lub wywozu",
          ],
        },
        { h2: "Natychmiastowy zwrot w sklepie" },
        {
          p: `Wiele sklepów odlicza podatek od razu przy kasie. Jest to możliwe tylko wtedy, gdy każdy pojedynczy zakup jest niższy niż ${F.immediateRefundPerPurchase}, a zakupy z natychmiastowym zwrotem nie przekraczają łącznie ${F.immediateRefundTotal} w czasie podróży. Powyżej tych progów o zwrot należy wystąpić później.`,
        },
        { h2: "Zwrot na lotnisku lub w mieście" },
        {
          ul: [
            "Przy wyjeździe z Korei należy mieć przygotowane paszport, paragony i towary (nieotwierane i nieużywane) – urząd celny może poprosić o ich okazanie",
            "Na lotniskach wyposażonych w kioski celne dane paszportu i paragonów wprowadza się w kiosku; do stanowiska celnego udaje się tylko osoba wybrana do kontroli",
            `Punkty zwrotu w mieście przyjmują paragony do ${F.downtownRefundCap} każdy; na lotniskach i w terminalach promowych limitu nie ma`,
          ],
        },
        { source: { label: "Korea Customs Service — zwrot podatku", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — strefy wolnocłowe i zwrot podatku", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Przepisy szczególne o VAT dla zagranicznych turystów – dekret prezydencki (po koreańsku)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "O wysokość zwrotu należy pytać w sklepie, a nie w przewodniku: zależy ona od zakupu i od operatora zwrotów, a nie znaleźliśmy oficjalnej tabeli, którą można by tu przytoczyć.",
        },
      ],
      faq: [
        { q: "Od jakiej kwoty przysługuje zwrot VAT w Korei?", a: `Od ${F.taxRefundMin} za jeden zakup, z podatkiem, w sklepie uczestniczącym w systemie tax free.` },
        {
          q: "Czy zwrot można otrzymać od razu w sklepie?",
          a: `Tak, w sklepach oferujących tę usługę – jeżeli zakup jest niższy niż ${F.immediateRefundPerPurchase}, a natychmiastowe zwroty w czasie podróży łącznie nie przekraczają ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "leki-w-podrozy",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Przywóz leków do Korei: na co trzeba uzyskać zgodę przed podróżą",
      description: `Zwykłe leki: do ${F.medsBottles} opakowań lub zapas na ${F.medsMonths} miesiące terapii. Leki na ADHD, kodeina, środki nasenne i inne substancje kontrolowane – tylko za zezwoleniem.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "opieka-medyczna-korea", "plyny-i-powerbanki"],
      blocks: [
        {
          p: "Większość podróżnych zabiera kilka opakowań zwykłych leków i nie musi się niczym martwić. Niewielka część przewozi jednak coś, co według prawa koreańskiego jest substancją kontrolowaną – często lek zupełnie zwyczajny w kraju pochodzenia – i wtedy potrzebne jest zezwolenie przed podróżą, a nie zgłoszenie na lotnisku.",
        },
        { h2: "Zwykłe leki na własny użytek" },
        {
          ul: [
            `Do ${F.medsBottles} opakowań lub do ${F.medsMonths} miesięcy terapii zgodnie z zaleconym dawkowaniem`,
            `Wliczają się do limitu celnego ${F.customsGoodsAllowance} – nie są doliczane ponad niego`,
            "Niektóre leki, które urząd celny uznaje za narażone na nadużycia (np. część leków na zaburzenia erekcji), są ograniczone do recepty wystawionej przez lekarza w Korei",
          ],
        },
        { source: { label: "Urząd celny Incheon — leki przy wjeździe (po koreańsku)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Leki zawierające substancje odurzające lub psychotropowe" },
        {
          p: "Jeżeli lek zawiera substancję odurzającą lub psychotropową, prawo koreańskie traktuje go jako taką substancję – nawet jeśli w kraju pochodzenia jest dostępny bez recepty lub przepisany przez lekarza. Kto przywozi go bez wcześniejszego zezwolenia Ministerstwa Bezpieczeństwa Żywności i Leków (MFDS), może podlegać odpowiedzialności karnej.",
        },
        {
          p: "Koreański urząd celny wymienia m.in. następujące substancje czynne:",
        },
        {
          ul: [
            "Kodeina, morfina, oksykodon, tapentadol, metadon",
            "Metylofenidat i amfetaminy – popularne leki na ADHD",
            "Zolpidem, alprazolam, diazepam, lorazepam, klonazepam – leki nasenne i przeciwlękowe",
            "Dekstrometorfan – obecny w niektórych lekach na kaszel i przeziębienie",
          ],
        },
        { h2: "Jak uzyskać zezwolenie" },
        {
          ul: [
            "Należy o nie wystąpić przed podróżą, online do MFDS przez portal nedrug.mfds.go.kr (wniosek o przywóz środków odurzających do osobistego leczenia)",
            "Potrzebne są: kopia dokumentów podróży, dokument wskazujący lek, ilość, czas pobytu i cel oraz diagnoza lekarska (z placówki koreańskiej lub zagranicznej) – albo zezwolenie na wywóz wydane przez rząd kraju wyjazdu",
            "Zasada obowiązuje jednakowo Koreańczyków i cudzoziemców",
          ],
        },
        { source: { label: "Korea Customs Service — leki zawierające substancje odurzające (po koreańsku)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministerstwo Bezpieczeństwa Żywności i Leków (MFDS) — przywóz środków odurzających do osobistego leczenia", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Konopie i CBD" },
        {
          p: "Przywóz do Korei jakiegokolwiek produktu z konopi – w tym olejku CBD i wkładów do e-papierosów – jest przestępstwem. Dotyczy to także produktów legalnych w kraju pochodzenia.",
        },
        {
          note: "Nie wiemy, ile czasu MFDS potrzebuje na decyzję: nie publikuje terminów rozpatrywania wniosków. Wniosek warto złożyć jak najwcześniej, a w razie wątpliwości, czy dana substancja jest kontrolowana, zapytać MFDS przed wyjazdem.",
        },
      ],
      faq: [
        {
          q: "Czy można przywieźć do Korei leki na ADHD?",
          a: "Metylofenidat i amfetaminy są w Korei substancjami kontrolowanymi. Przed podróżą potrzebne jest zezwolenie Ministerstwa Bezpieczeństwa Żywności i Leków, o które występuje się online, dołączając diagnozę lekarską.",
        },
        {
          q: "Czy olejek CBD jest w Korei dozwolony?",
          a: "Nie. Według koreańskiego urzędu celnego przywóz jakiegokolwiek produktu z konopi, w tym olejku CBD i wkładów do e-papierosów, jest przestępstwem.",
        },
      ],
    },
    {
      slug: "palenie-e-papierosy-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Palenie, e-papierosy i alkohol w Korei: od ${F.customsAgeMin} lat według rocznika, kara ${F.smokingFine}`,
      description: `Alkohol i wyroby tytoniowe można kupić od roku, w którym kończy się ${F.customsAgeMin} lat. Palenie lub e-papieros w miejscu zakazanym kosztuje ${F.smokingFine}. Limit alkoholu we krwi: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "jazda-samochodem-korea", "pieniadze-i-napiwki"],
      blocks: [
        { h2: "Minimalny wiek" },
        {
          p: `Sprzedaż alkoholu i wyrobów tytoniowych osobom poniżej ${F.customsAgeMin} lat jest zakazana. W Korei liczy się rok urodzenia: od 1 stycznia roku, w którym kończy się ${F.customsAgeMin} lat, jest się w tym zakresie uznawanym za osobę dorosłą. Sprzedawcy muszą sprawdzać wiek i tożsamość – warto mieć przy sobie paszport.`,
        },
        { source: { label: "Ustawa o ochronie małoletnich (Juvenile Protection Act) (po koreańsku)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Gdzie nie wolno palić" },
        {
          p: "Większość przestrzeni publicznych jest z mocy prawa wolna od dymu tytoniowego. Ustawa o promocji zdrowia (National Health Promotion Act) obejmuje zakazem palenia całe budynki, m.in.:",
        },
        {
          ul: [
            "Poczekalnie i perony lotnisk, dworców kolejowych i autobusowych, przejścia podziemne oraz większe środki transportu",
            "Hotele i inne obiekty noclegowe dla turystów",
            "Restauracje, kawiarnie i piekarnie powyżej określonej powierzchni",
            "Szpitale, szkoły i toalety publiczne",
            "Inne miejsca wyznaczone przez gminy w drodze uchwały – często parki, przystanki autobusowe i ulice",
          ],
        },
        {
          p: `Za palenie w strefie objętej zakazem grozi kara ${F.smokingFine} (w strefach wyznaczonych przez gminy do tej kwoty).`,
        },
        { h2: "Również e-papierosy" },
        {
          p: "Od 24 kwietnia 2026 r. prawo koreańskie uznaje za wyroby tytoniowe także produkty z nikotyną naturalną lub syntetyczną. Ministerstwo Zdrowia potwierdza, że e-papierosy z nikotyną syntetyczną podlegają tym samym zakazom co papierosy.",
        },
        { source: { label: "Ministerstwo Zdrowia i Opieki Społecznej Korei — e-papierosy z nikotyną syntetyczną, 23 czerwca 2026 r. (po koreańsku)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Ustawa o promocji zdrowia (National Health Promotion Act) (po koreańsku)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkohol w miejscach publicznych" },
        {
          p: "Ogólnokrajowego zakazu spożywania alkoholu w miejscach publicznych nie ma. Gminy mogą w drodze uchwały wyznaczać strefy, w których alkohol jest zakazany, z karami do 100 000 wonów – w parkach i podobnych miejscach należy zwracać uwagę na oznakowanie.",
        },
        { h2: "Alkohol a prowadzenie pojazdów" },
        {
          p: `Limit wynosi ${BAC} alkoholu we krwi i dotyczy zarówno rowerów, jak i samochodów.`,
        },
        { source: { label: "Koreańska ustawa o ruchu drogowym (Road Traffic Act) (po koreańsku)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Przy przywozie papierosów i alkoholu do Korei obowiązuje limit celny (${F.customsCigarettes} papierosów; alkohol do ${F.customsAlcoholLitres} litrów i ${F.customsAlcoholValue}); podróżnym poniżej ${F.customsAgeMin} lat nie przysługuje limit na żaden z tych towarów.`,
        },
      ],
      faq: [
        { q: "Od jakiego wieku można pić alkohol w Korei?", a: `Od ${F.customsAgeMin} lat, liczonych według roku urodzenia: od 1 stycznia roku, w którym kończy się ${F.customsAgeMin} lat, można kupować alkohol i wyroby tytoniowe.` },
        { q: "Czy można używać e-papierosa tam, gdzie obowiązuje zakaz palenia?", a: "Nie. E-papierosy, w tym liquidy z nikotyną syntetyczną, są uznawane za wyroby tytoniowe i nie wolno ich używać w strefach objętych zakazem palenia." },
      ],
    },
    {
      slug: "podroz-z-dziecmi",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Z dziećmi do Korei: do ${F.ketaChildMaxAge} lat bez K-ETA, ale z kartą przylotu`,
      description: `Dzieci, które w dniu wjazdu mają najwyżej ${F.ketaChildMaxAge} lat, nie potrzebują K-ETA, ale potrzebują karty przylotu. Co obowiązuje rodziny na granicy i w samolocie.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "karta-przylotu-i-e-bramki", "plyny-i-powerbanki", "zwolnienie-keta-2027"],
      blocks: [
        { h2: "K-ETA: zwolnienie ze względu na wiek" },
        {
          p: `Od 3 lipca 2023 r. podróżni, którzy w dniu wjazdu do Korei mają ${F.ketaChildMaxAge} lat lub mniej – albo ${F.ketaSeniorMinAge} lat lub więcej – są zwolnieni z obowiązku K-ETA. Liczy się wiek w dniu wjazdu: osoba, która przed przylotem ukończy 18 lat, potrzebuje własnej K-ETA, chyba że jej obywatelstwo jest objęte tymczasowym zwolnieniem do ${EXEMPT_UNTIL}, jak obecnie w przypadku polskich paszportów.`,
        },
        { source: { label: "K-ETA — komunikat o zwolnieniu ze względu na wiek (po koreańsku)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Karta przylotu pozostaje obowiązkowa" },
        {
          p: "Ponieważ zwolnione dzieci nie mają K-ETA, muszą złożyć kartę przylotu – online przez e-Arrival card lub w wersji papierowej. Dzieci poniżej 14 lat nie mogą być głównym wnioskodawcą, dlatego kartę dla rodziny wypełnia rodzic; zgłoszenia grupowe dla więcej niż 9 osób są możliwe tylko z komputera.",
        },
        {
          p: "Według oficjalnego komunikatu K-ETA podróżni zwolnieni ze względu na wiek mogą mimo to wystąpić o K-ETA (i uiścić opłatę), jeżeli chcą korzystać z jej zalet, takich jak zwolnienie z karty przylotu.",
        },
        { source: { label: "Ministerstwo Sprawiedliwości Korei — kto musi wypełnić e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Na kontroli granicznej" },
        {
          ul: [
            `Od dzieci poniżej ${F.biometricsMinAge} lat nie pobiera się przy wjeździe odcisków palców ani zdjęcia twarzy`,
            `E-bramki przy przylocie są przeznaczone dla podróżnych w wieku ${F.egateMinAge} lat i starszych – rodziny często się rozdzielają: dorośli przez bramkę, dzieci do obsługiwanego stanowiska`,
          ],
        },
        { h2: "W samolocie powrotnym" },
        {
          p: `Artykuły dla dzieci do ${F.babyItemsMaxAge} lat – mleko, woda, soki, żywność dla dzieci, chusteczki nawilżane – można wnieść na pokład ponad limit ${LIQUID_ML}, w ilości potrzebnej na czas lotu.`,
        },
        {
          note: "Nie znaleźliśmy oficjalnego koreańskiego wymogu przedstawienia zgody rodziców, gdy dziecko podróżuje samo lub z jednym rodzicem. Linie lotnicze lub władze kraju wyjazdu mogą jednak tego wymagać – należy to u nich sprawdzić.",
        },
      ],
      faq: [
        { q: "Czy moje dziecko potrzebuje K-ETA do Korei?", a: `Nie, jeżeli w dniu wjazdu ma ${F.ketaChildMaxAge} lat lub mniej. Osoba, która w dniu wjazdu ukończyła 18 lat, potrzebuje własnej K-ETA – chyba że jej obywatelstwo jest tymczasowo zwolnione, jak w przypadku polskich paszportów do ${EXEMPT_UNTIL}.` },
        { q: "Czy moje dziecko potrzebuje karty przylotu?", a: "Tak. Dzieci bez K-ETA składają kartę przylotu; rodzic może wypełnić ją za nie na stronie e-Arrival card." },
      ],
    },
    {
      slug: "komunikacja-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Poruszanie się po Korei: T-money, autobusy bezgotówkowe i seulska Climate Card",
      description: "Jedna karta przedpłacona działa niemal wszędzie. Wiele autobusów nie przyjmuje gotówki, a od 1 października 2026 r. seulska Climate Card obowiązuje tylko w granicach Seulu.",
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "pieniadze-i-napiwki", "telefon-i-karta-sim"],
      blocks: [
        {
          p: "Korea jest jednym z niewielu krajów, w których z jedną kartą przedpłaconą można podróżować niemal wszędzie autobusem, metrem i taksówką. Dla przyjezdnych zakup takiej karty pierwszego dnia jest najbardziej przydatnym krokiem.",
        },
        { h2: "Karty T-money i EZL" },
        {
          ul: [
            "Według Korea Tourism Organization karty T-money i EZL działają praktycznie we wszystkich środkach transportu publicznego w Korei: metrze, autobusach miejskich, autobusach ekspresowych i międzymiastowych, taksówkach i pociągach",
            "Kupuje się je w sklepach typu convenience w całym kraju oraz w punktach informacji metra w Seulu (linie 1–8); sama karta kosztuje 3000–5000 wonów",
            "Doładowuje się je w automatach na stacjach metra lub w sklepach typu convenience",
            "Płacący kartą otrzymują zniżkę przy przesiadce między autobusem a metrem; płacący gotówką – nie",
          ],
        },
        { source: { label: "Korea Tourism Organization — karty komunikacyjne", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Wiele autobusów nie przyjmuje gotówki" },
        {
          p: "Koreańskie miasta przechodzą na bezgotówkową komunikację autobusową. Seul podaje 183 linie bezgotówkowe (styczeń 2026 r.), a pozostałe autobusy w Seulu nadal przyjmują gotówkę. Według Korea Tourism Organization wszystkie autobusy miejskie w Incheon, Daegu i Gwangju są bezgotówkowe. Również zasady bezpłatnych przesiadek różnią się w zależności od miasta: Seul pozwala na maksymalnie cztery bezpłatne przesiadki, Pusan na dwie.",
        },
        { source: { label: "Urząd Miasta Seulu — bezgotówkowe linie autobusowe, styczeń 2026 r. (po koreańsku)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — autobusy miejskie", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Krótkoterminowe bilety seulskiej Climate Card" },
        {
          ul: [
            "Bilety bez limitu przejazdów na 1, 2, 3, 5 lub 7 dni, w cenach od 5000 do 20 000 wonów, na karcie fizycznej kosztującej 3000 wonów",
            "Bilet obowiązuje od chwili doładowania – nie można go załadować z wyprzedzeniem na późniejszy termin",
            "Od 1 października 2026 r. obowiązuje w metrze w granicach Seulu, w autobusach miejskich i dzielnicowych zarejestrowanych w Seulu (w tym nocnych i okrężnych) oraz przy wysiadaniu na Terminalach 1 i 2 lotniska Incheon",
            "Wcześniej objęte obszary poza Seulem – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju i inne – nie są już uwzględnione",
            "Od 17 marca 2026 r. nowe automaty biletowe na liniach 1–8 metra w Seulu przyjmują zagraniczne karty Visa i Mastercard przy zakupie i doładowaniu biletu, z prowizją wynoszącą średnio 3,7%",
          ],
        },
        { source: { label: "Urząd Miasta Seulu — zakres ważności biletów Climate Card od 1 października 2026 r. (po koreańsku)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Urząd Miasta Seulu — karty zagraniczne w automatach biletowych od 17 marca 2026 r. (po koreańsku)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Niektóre strony anglojęzyczne, także oficjalne, nadal opisują dawny zakres ważności Climate Card i podają, że kart zagranicznych nie można używać. Aktualne informacje zawierają wymienione wyżej komunikaty Urzędu Miasta Seulu z października 2026 r.",
        },
      ],
      faq: [
        { q: "Czy T-money działa także poza Seulem?", a: "Tak. Według Korea Tourism Organization karty T-money i EZL działają praktycznie we wszystkich środkach transportu publicznego w kraju, także w taksówkach i pociągach." },
        { q: "Czy w Korei za autobus można zapłacić gotówką?", a: "Nie zawsze. Wiele autobusów miejskich jest bezgotówkowych – 183 linie w Seulu, a według Korea Tourism Organization wszystkie autobusy miejskie w Incheon, Daegu i Gwangju. Warto wcześniej zaopatrzyć się w kartę komunikacyjną." },
      ],
    },
    {
      slug: "telefon-i-karta-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Karta SIM lub eSIM w Korei: nie zapomnieć paszportu",
      description: "Koreańscy operatorzy komórkowi muszą weryfikować tożsamość – w przypadku podróżnych na podstawie paszportu. Gdzie kupić karty prepaid i eSIM oraz co zmienia się w 2026 r.",
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "komunikacja-t-money", "numery-alarmowe-korea"],
      blocks: [
        { h2: "Gdzie kupić" },
        {
          ul: [
            "Centra roamingowe koreańskich operatorów na głównych lotniskach międzynarodowych – Incheon, Gimpo, Gimhae i Jeju – sprzedają karty prepaid (USIM) i wydają karty zamówione online",
            "W Terminalu 1 w Incheon wszyscy trzej operatorzy mają całodobowe centra roamingowe w hali przylotów",
            "Fizyczne karty USIM sprzedają także duże sieci sklepów typu convenience, ale dostępność różni się w zależności od sklepu",
            "Karty eSIM kupuje się online i aktywuje kodem QR – warto wcześniej sprawdzić, czy telefon obsługuje eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektryczność i łączność", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — usługi telekomunikacyjne", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Weryfikacja tożsamości jest obowiązkowa z mocy prawa" },
        {
          p: "Prawo koreańskie zobowiązuje operatorów komórkowych do weryfikacji tożsamości każdej osoby zawierającej umowę – także za pośrednictwem sprzedawców i sklepów – i pozwala im odmówić zawarcia umowy w razie odmowy. Dla cudzoziemców paszport jest jednym z dopuszczalnych dokumentów. Należy go więc mieć przy sobie przy zakupie karty SIM.",
        },
        { source: { label: "Rozporządzenie wykonawcze do ustawy o telekomunikacji, art. 37-7 (po koreańsku)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Co zmieniło się w 2026 r." },
        {
          ul: [
            "Korea zaostrza zasady aktywacji numerów komórkowych w celu przeciwdziałania oszustwom. Od 6 lipca 2026 r. stopniowo wprowadzana jest weryfikacja twarzy przy aktywacji z koreańskim dowodem osobistym lub prawem jazdy",
            "Według Ministerstwa Nauki i ICT liczbę numerów, które cudzoziemiec może aktywować na jeden paszport, zmniejszono z dwóch do jednego",
            "Weryfikacja zdjęcia ma zostać rozszerzona w drugim półroczu 2026 r. na dokumenty tożsamości cudzoziemców, a w 2027 r. na paszporty",
          ],
        },
        { source: { label: "Ministerstwo Nauki i ICT Korei — działania przeciw nielegalnemu wykorzystaniu numerów komórkowych, 30 czerwca 2026 r. (po koreańsku)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Nie podajemy cen i nie polecamy operatorów. To, czy dana eSIM tylko do transmisji danych wymaga paszportu, zależy od produktu; ustawowa weryfikacja tożsamości dotyczy umów z koreańskimi operatorami komórkowymi.",
        },
      ],
      faq: [
        { q: "Czy do zakupu karty SIM w Korei potrzebny jest paszport?", a: "Tak. Prawo koreańskie zobowiązuje operatorów komórkowych do weryfikacji tożsamości klientów, a dla cudzoziemców paszport jest dopuszczalnym dokumentem." },
        { q: "Czy kartę SIM można kupić na lotnisku Incheon?", a: "Tak. Centra roamingowe operatorów w Incheon sprzedają karty prepaid; w Terminalu 1 wszyscy trzej operatorzy mają całodobowe centra w hali przylotów." },
      ],
    },
    {
      slug: "gniazdka-i-napiecie",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Gniazdka i napięcie w Korei: 220 V, 60 Hz, dwa okrągłe bolce",
      description: "Gniazdka w Korei: dwa okrągłe bolce, 220 woltów, 60 herców. Wtyczki z Europy kontynentalnej z dwoma okrągłymi bolcami zwykle pasują bez adaptera – co sprawdzić na ładowarce.",
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "telefon-i-karta-sim"],
      blocks: [
        {
          p: "Standardowe napięcie w Korei wynosi 220 woltów przy 60 hercach, a gniazdka domowe mają dwa okrągłe otwory. Strona turystyczna miasta Gangneung określa je jako typ C i F – takie same jak w dużej części Europy kontynentalnej, np. w Niemczech, Francji, Austrii, Hiszpanii i Grecji.",
        },
        { h2: "Co to oznacza dla Państwa urządzeń" },
        {
          ul: [
            "Wtyczki z Europy kontynentalnej z dwoma okrągłymi bolcami (typ C i F) zwykle pasują bez adaptera",
            "Wtyczki z płaskimi bolcami – jak w Wielkiej Brytanii, Stanach Zjednoczonych, Chinach kontynentalnych, na Tajwanie i w wielu innych krajach – wymagają adaptera",
            "Warto sprawdzić etykietę ładowarki: jeżeli widnieje na niej INPUT 100–240V, działa ona przy 220 V. Jeżeli podano tylko 110 V lub 120 V, nie jest przystosowana do koreańskiego napięcia",
            "Hotele czasem wypożyczają lub sprzedają adaptery; można je kupić także na lotniskach, w większych sklepach i w sklepach typu convenience",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektryczność i łączność", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Rozporządzenie wykonawcze do ustawy o energetyce, załącznik 3 – standardowe napięcie i częstotliwość (po koreańsku, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Jakie gniazdka są w Korei?", a: "Gniazdka na wtyczki z dwoma okrągłymi bolcami (typ C i F) – jak w większości krajów Europy kontynentalnej. Napięcie wynosi 220 V przy 60 Hz." },
        { q: "Czy w Korei potrzebny jest adapter do wtyczek z Polski?", a: "Do wtyczek z dwoma okrągłymi bolcami (typ C i F) z reguły nie. Niezależnie od tego należy sprawdzić na etykiecie ładowarki oznaczenie INPUT: przy 100–240 V urządzenie działa przy 220 V." },
      ],
    },
    {
      slug: "swieta-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Święta w Korei: pozostała część 2026 r. i rok 2027",
      description: "Oficjalne dni wolne w Korei na koniec 2026 r. i cały 2027 r., z Seollal, Chuseok i dniami zastępczymi – oraz dwa święta wprowadzone w 2026 r.",
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "komunikacja-t-money", "dlugosc-pobytu-korea"],
      blocks: [
        {
          p: "Święta w Korei są ustalane ustawowo, a te według kalendarza księżycowego co roku przypadają w innym terminie. Rząd publikuje oficjalny kalendarz na każdy rok w dzienniku urzędowym. Istotne są dwie zmiany z 2026 r.: Święto Pracy (1 maja) stało się dniem wolnym, podobnie jak wszystkie święta narodowe – dlatego dniem wolnym ponownie jest także Dzień Konstytucji (17 lipca).",
        },
        { h2: "Pozostała część 2026 r." },
        { ul: ["Piątek 25 grudnia — Boże Narodzenie"] },
        { h2: "2027 (oficjalny kalendarz)" },
        {
          ul: [
            "1 stycznia (pt) — Nowy Rok",
            "6–8 lutego (sob–pon) — Seollal (Nowy Rok księżycowy), z dniem zastępczym 9 lutego (wt)",
            "1 marca (pon) — Dzień Ruchu Niepodległościowego",
            "1 maja (sob) — Święto Pracy, dzień zastępczy 3 maja (pon)",
            "5 maja (śr) — Dzień Dziecka",
            "13 maja (czw) — Urodziny Buddy",
            "6 czerwca (nd) — Dzień Pamięci Poległych (bez dnia zastępczego)",
            "17 lipca (sob) — Dzień Konstytucji, dzień zastępczy 19 lipca (pon)",
            "15 sierpnia (nd) — Dzień Wyzwolenia, dzień zastępczy 16 sierpnia (pon)",
            "14–16 września (wt–czw) — Chuseok",
            "3 października (nd) — Święto Założenia Państwa, dzień zastępczy 4 października (pon)",
            "9 października (sob) — Dzień Hangeul, dzień zastępczy 11 października (pon)",
            "25 grudnia (sob) — Boże Narodzenie, dzień zastępczy 27 grudnia (pon)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — oficjalny kalendarz na 2027 r., obwieszczenie w dzienniku urzędowym 2026-0078 (po koreańsku)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Rozporządzenie o dniach wolnych urzędów publicznych (po koreańsku)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Czego spodziewać się w okresie Seollal i Chuseok" },
        {
          p: "Dwa wielkie święta kalendarza księżycowego trwają po trzy dni i wiele osób wyjeżdża wtedy w rodzinne strony. Jeżeli podróż przypada na ten okres, transport i nocleg warto zarezerwować ze sporym wyprzedzeniem. Ustawa określa dni wolne urzędów publicznych, a dni pracy przedsiębiorstw prywatnych pozostawia przepisom prawa pracy – to, czy dany sklep lub restauracja są otwarte, zależy więc od samego lokalu. Warto sprawdzić to wcześniej.",
        },
        {
          note: "Rząd może decyzją Rady Ministrów ustanowić dodatkowe, nadzwyczajne dni wolne, czasem z krótkim wyprzedzeniem. Jeżeli taki dzień zostanie ogłoszony na 2027 r., zaktualizujemy tę stronę.",
        },
      ],
      faq: [
        { q: "Kiedy przypada Chuseok w 2027 r.?", a: "Od 14 do 16 września 2027 r. (od wtorku do czwartku), zgodnie z oficjalnym kalendarzem opublikowanym w dzienniku urzędowym." },
        { q: "Kiedy przypada Seollal (Nowy Rok księżycowy) w 2027 r.?", a: "Od 6 do 8 lutego 2027 r., z zastępczym dniem wolnym we wtorek 9 lutego, ponieważ jeden z dni przypada w niedzielę." },
      ],
    },
    {
      slug: "jazda-samochodem-korea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Prowadzenie samochodu w Korei: z międzynarodowym prawem jazdy, przez rok",
      description: `Samo krajowe prawo jazdy nie wystarcza: podróżni prowadzą na podstawie międzynarodowego prawa jazdy, przez rok od wjazdu. Ruch prawostronny, limit alkoholu we krwi ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "palenie-e-papierosy-alkohol", "numery-alarmowe-korea"],
      blocks: [
        {
          p: "Zasada, która zaskakuje wielu podróżnych: w Korei samo krajowe prawo jazdy nie uprawnia do prowadzenia pojazdu. Koreański urząd ds. bezpieczeństwa ruchu drogowego (Road Traffic Authority) stwierdza to wprost.",
        },
        { h2: "Co jest potrzebne" },
        {
          ul: [
            "Międzynarodowe prawo jazdy (IDP) wydane na podstawie Konwencji genewskiej z 1949 r. lub Konwencji wiedeńskiej z 1968 r. o ruchu drogowym, albo",
            "IDP lub prawo jazdy uznawane na podstawie umowy dwustronnej między Koreą a państwem wydania",
            "Jest ważne przez rok od dnia wjazdu do Korei i tylko dla wskazanych w nim kategorii pojazdów",
            "Pozwala wynająć samochód, ale nie uprawnia do prowadzenia pojazdu zarobkowego, takiego jak taksówka czy wynajmowana ciężarówka",
          ],
        },
        {
          note: "W kwestii uznawania własnego prawa jazdy władze kraju pochodzenia mogą podawać bardziej szczegółowe informacje – warto zapoznać się z ostrzeżeniami i informacjami dla podróżnych własnego ministerstwa spraw zagranicznych oraz przed wyjazdem upewnić się w wypożyczalni lub w Road Traffic Authority.",
        },
        { source: { label: "Koreańska ustawa o ruchu drogowym, art. 96 (po koreańsku)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — zagraniczne prawa jazdy (po koreańsku)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Wynajem samochodu" },
        {
          p: "Według Korea Tourism Organization wypożyczalnie wymagają IDP, paszportu i karty kredytowej wystawionej na kierowcę, a kierowcy muszą mieć ukończone 21 lat. Niektóre proszą również o okazanie krajowego prawa jazdy – warto mieć je przy sobie. Są to warunki wypożyczalni, a nie wymogi ustawowe; należy je sprawdzić w wypożyczalni, w której dokonuje się rezerwacji.",
        },
        { source: { label: "Korea Tourism Organization — prowadzenie samochodu w Korei", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Przepisy drogowe" },
        {
          ul: [
            "Obowiązuje ruch prawostronny",
            "Wszyscy pasażerowie muszą zapinać pasy bezpieczeństwa na wszystkich miejscach; małe dzieci wymagają fotelika",
            `Limit alkoholu we krwi wynosi ${BAC} i dotyczy także jazdy rowerem. Na żądanie policji poddanie się badaniu alkomatem jest obowiązkowe`,
            "Kierowcy i pasażerowie motocykli muszą nosić kask",
            "Odległości podawane są w kilometrach, prędkości w km/h",
          ],
        },
      ],
      faq: [
        { q: "Czy w Korei można prowadzić samochód na podstawie krajowego prawa jazdy?", a: "Nie na podstawie samego krajowego prawa jazdy. Według Road Traffic Authority prawo jazdy wydane za granicą samo w sobie nie wystarcza. Podróżni potrzebują międzynarodowego prawa jazdy zgodnego z Konwencją genewską lub wiedeńską albo uznawanego na podstawie umowy dwustronnej." },
        { q: "Jak długo międzynarodowe prawo jazdy jest ważne w Korei?", a: "Rok od dnia wjazdu do Korei (koreańska ustawa o ruchu drogowym, art. 96)." },
      ],
    },
    {
      slug: "opieka-medyczna-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Opieka medyczna w Korei: leczenie na własny koszt, dlatego potrzebne jest ubezpieczenie",
      description: "Turyści nie są objęci koreańskim państwowym ubezpieczeniem zdrowotnym. Szpitale z tłumaczami, właściwy numer telefonu i dlaczego ubezpieczenie podróżne ma znaczenie.",
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "numery-alarmowe-korea", "leki-w-podrozy"],
      blocks: [
        { h2: "Brak publicznego ubezpieczenia dla turystów" },
        {
          p: "Koreańskie państwowe ubezpieczenie zdrowotne (National Health Insurance) obejmuje cudzoziemców dopiero po rejestracji jako rezydenci (rejestracja cudzoziemców) i określonym okresie pobytu w Korei albo w przypadku zatrudnienia u koreańskiego pracodawcy. Osoby wjeżdżające bez wizy lub z K-ETA nie są ubezpieczone i płacą za leczenie z własnej kieszeni.",
        },
        {
          p: "Nie znaleźliśmy żadnej umowy zapewniającej turystom bezpłatne lub tańsze leczenie w Korei. Zdecydowanie zaleca się więc podróżne ubezpieczenie zdrowotne obejmujące także transport medyczny do kraju. Zalecenia dla podróżnych z danego kraju warto sprawdzić w informacjach dla podróżnych własnego ministerstwa spraw zagranicznych.",
        },
        { source: { label: "Ustawa o państwowym ubezpieczeniu zdrowotnym, art. 109 (po koreańsku)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Szpitale z tłumaczami" },
        {
          p: "Wiele dużych szpitali w Korei ma International Health Care Center z personelem mówiącym po angielsku i w innych językach, który pomaga w umawianiu wizyt i leczeniu. Korea Tourism Organization publikuje ich listę, m.in. Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital i Seoul St. Mary's. Działają w godzinach pracy w dni robocze – w nocy i w weekendy należy zgłosić się na szpitalny oddział ratunkowy.",
        },
        { source: { label: "Korea Tourism Organization — sytuacje nagłe i kliniki międzynarodowe", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Pod jaki numer dzwonić" },
        {
          ul: [
            "119 — pogotowie ratunkowe (i straż pożarna)",
            "1339 — całodobowa linia Koreańskiej Agencji Kontroli i Zapobiegania Chorobom (KDCA) w sprawach chorób i przy podejrzeniu choroby zakaźnej. Nie jest to numer pogotowia. Cudzoziemcy są obsługiwani w trybie rozmowy trójstronnej z 1330 lub 1345",
            "1330 — Korea Travel Helpline, tłumaczenie i informacja turystyczna (+82-2-1330 z zagranicy)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — infolinia 1339 (po koreańsku)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Przywożone leki to osobna kwestia: na niektóre popularne leki na receptę potrzebne jest zezwolenie przed podróżą. Szczegóły na stronie o przywozie leków.",
        },
      ],
      faq: [
        { q: "Czy leczenie w Korei jest dla turystów bezpłatne?", a: "Nie. Podróżni krótkoterminowi nie są objęci koreańskim państwowym ubezpieczeniem zdrowotnym i płacą za leczenie z własnej kieszeni; dlatego zdecydowanie zaleca się podróżne ubezpieczenie zdrowotne." },
        { q: "Czy 1339 to numer alarmowy?", a: "Nie dla pogotowia. 1339 to linia agencji ds. kontroli chorób w sprawach chorób i przy podejrzeniu zakażenia. Po karetkę dzwoni się pod 119." },
      ],
    },
    {
      slug: "numery-alarmowe-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Numery alarmowe w Korei: 112, 119 i pomoc po angielsku",
      description: "112 – policja, 119 – straż pożarna i pogotowie. Które linie oferują tłumaczenie (języka polskiego brak), aplikacja Emergency Ready i alerty na telefon.",
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-korei", "opieka-medyczna-korea", "telefon-i-karta-sim"],
      blocks: [
        { h2: "Numery" },
        {
          ul: [
            "112 — policja",
            "119 — straż pożarna i pogotowie ratunkowe",
            "1339 — pytania dotyczące chorób zakaźnych (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: informacja turystyczna, tłumaczenie i skargi, telefonicznie lub na czacie (+82-2-1330 z zagranicy)",
            "1345 — Immigration Contact Center Ministerstwa Sprawiedliwości Korei (+82-2-1345 z zagranicy)",
          ],
        },
        { source: { label: "Korea Tourism Organization — sytuacje nagłe", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Pomoc we własnym języku" },
        {
          ul: [
            "1345: koreański, chiński i angielski w godz. 9–22; wietnamski, tajski, japoński, mongolski, indonezyjski/malajski, francuski, bengalski, urdu, rosyjski, nepalski, khmerski, birmański, niemiecki, hiszpański, filipiński, arabski i syngaleski w godz. 9–18. Języka polskiego nie ma wśród dostępnych języków – zaleca się korzystanie z angielskiego. Połączenia są płatne",
            "112: od marca 2024 r. linia policji zapewnia całodobowo tłumaczenie na angielski i chiński w trybie rozmowy trójstronnej",
            "1330: Korea Tourism Organization podaje angielski, japoński, chiński, rosyjski, wietnamski, tajski, malajski i indonezyjski – bez polskiego",
            "Pod 119 można zgłaszać zdarzenia także SMS-em, ze zdjęciem lub filmem – przydatne, gdy rozmowa jest utrudniona",
          ],
        },
        { source: { label: "Korean Culture and Information Service — całodobowe tłumaczenie pod numerem 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (po koreańsku)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Aplikacja Emergency Ready i alerty na telefon" },
        {
          p: "Rządowa aplikacja Emergency Ready pokazuje alerty o klęskach żywiołowych, schrony, najbliższe szpitalne oddziały ratunkowe i posterunki policji, a także instrukcje pierwszej pomocy. Korea Tourism Organization podaje, że jest dostępna w 22 językach, w tym w angielskim, chińskim, niemieckim i francuskim. Niezależnie od tego od lutego 2024 r. najpilniejsze alerty SMS, wysyłane na wszystkie telefony w danym rejonie, podają rodzaj zagrożenia i magnitudę trzęsienia ziemi także po angielsku, a nie tylko po koreańsku.",
        },
        { source: { label: "Korea Tourism Organization — przydatne aplikacje i usługi", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Ministerstwo Spraw Wewnętrznych i Bezpieczeństwa Korei — język angielski w alertach, 28 lutego 2024 r. (po koreańsku)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Ćwiczenia obrony cywilnej" },
        {
          p: "W Korei regularnie odbywają się ćwiczenia obrony cywilnej: włączają się syreny, ruch uliczny zostaje wstrzymany, a ludzie są kierowani do schronów, często na stacjach metra lub w podziemnych parkingach. Zalecenia dla podróżnych warto sprawdzić w informacjach dla podróżnych własnego ministerstwa spraw zagranicznych.",
        },
        {
          note: "Zgubione rzeczy? Policja prowadzi portal rzeczy znalezionych lost112.go.kr w językach koreańskim, angielskim, japońskim i chińskim.",
        },
      ],
      faq: [
        { q: "Jaki jest numer alarmowy w Korei?", a: "112 – policja, 119 – straż pożarna i pogotowie ratunkowe." },
        { q: "Czy w Korei działa infolinia w języku polskim?", a: "Nie. Ani Immigration Contact Center 1345, ani Korea Travel Helpline 1330 nie obsługują języka polskiego; zaleca się korzystanie z angielskiego. Linia policji 112 zapewnia całodobowo tłumaczenie na angielski i chiński." },
      ],
    },
  ],
};
