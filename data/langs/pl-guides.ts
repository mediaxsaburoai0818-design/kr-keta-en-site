import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * Polska wersja tematów dodatkowych (struktura = de-guides.ts, źródło = data/pages.ts według enSlug).
 * ⚠️ Liczby pochodzą z F (data/facts.ts). Nie wpisywać ich bezpośrednio w tekst.
 * ⚠️ Czytelnicy = polski paszport = ZWOLNIENI z K-ETA do 31 grudnia 2027 r.
 *    (oficjalny komunikat K-ETA z 23 listopada 2026 r., F.exemptionExtensionNoticeUrl).
 *    Nie przerabiać na „proszę złożyć wniosek od razu”. Wniosek w okresie zwolnienia jest dobrowolny
 *    (opłata jest pobierana; korzyść wskazana w komunikacie = brak karty przylotu).
 *    Polska figuruje na liście krajów zwolnionych opublikowanej przez Ambasadę Korei (F.exemptionListUrl);
 *    ostatecznym sprawdzeniem pozostaje komunikat pop-up po zeskanowaniu paszportu na k-eta.go.kr.
 */

/** Zapisy zlokalizowane. ⚠️ Wartości odpowiadają FACTS (nie wprowadzać innych danych). */
const EXEMPT_UNTIL = "31 grudnia 2027 r."; // = F.exemptionUntilExtended
const DECISION = "72 godzin"; // = F.decisionTypical
const USD_APPROX = "około 7–8 dolarów amerykańskich"; // = F.feeUsdApprox
const STAY_RANGE = "od 30 do 90 dni"; // = F.stayRange
const STAY_POLAND = "90 dni"; // = F.stayByCountry.poland
const QUARANTINE_MAX_FINE = "5 mln wonów (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `ustawy o zapobieganiu zakaźnym chorobom zwierząt (${F.quarantineLaw})`;

/** Daty weryfikacji na stronach oficjalnych (= NEW_CHECKED stron angielskich) */
const CHECKED = "15 listopada 2026 r.";
/** Strony podające datę przedłużonego zwolnienia */
const CHECKED_EXEMPT = "19 grudnia 2026 r.";
const ADDED = "2026-12-19";

const SRC_PORTAL = { label: "K-ETA official portal", url: "https://www.k-eta.go.kr/portal/apply/index.do" };
const SRC_FAQ = { label: "K-ETA — Frequently asked questions", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=faq2" };
const SRC_FEE = { label: "K-ETA — Fee information", url: "https://www.k-eta.go.kr/portal/guide/viewetafeeinformation.do" };
const SRC_GUIDE = { label: "K-ETA — Application guide", url: "https://www.k-eta.go.kr/portal/guide/viewetaapplication.do" };
const SRC_RESTRICTION = { label: "K-ETA notice — Restriction on the number of applications", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=38748" };
const SRC_GMAIL = { label: "K-ETA notice — Delay in Gmail email reception", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=307497" };
const SRC_QIA = { label: "Animal and Plant Quarantine Agency — Rules for overseas travellers", url: "https://www.qia.go.kr/english/html/Animal_livestock/02AnimalLivestock_003-5.jsp" };
const SRC_EXTENSION = { label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)", url: F.exemptionExtensionNoticeUrl };
const SRC_EXEMPT_LIST = { label: "Embassy of the Republic of Korea — K-ETA temporary exemption: list of countries and regions", url: F.exemptionListUrl };

export const plGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "czym-jest-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    title: "Czym jest K-ETA? Koreańskie zezwolenie na podróż w skrócie",
    description:
      "K-ETA to elektroniczne zezwolenie na podróż do Korei Południowej dla osób podróżujących bez wizy: czym jest, kogo dotyczy i dlaczego obywatele polscy obecnie go nie potrzebują.",
    related: ["przylot-do-korei", "czy-potrzebuje-keta", "dlugosc-pobytu-korea"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) to zezwolenie online, które osoby podróżujące bez wizy co do zasady uzyskują przed lotem do Korei Południowej. Kosztuje ${F.fee} (${USD_APPROX}) i jest ważne ${F.validYears} lata.`,
      },
      { h2: "Przed złożeniem wniosku należy sprawdzić zwolnienie" },
      {
        p: `W tym miejscu myli się większość poradników. Korea Południowa czasowo zawiesiła obowiązek K-ETA dla szeregu państw i regionów do ${EXEMPT_UNTIL}, a Polska jest wśród nich. Jeżeli dane obywatelstwo jest zwolnione, K-ETA nie jest potrzebne. Można je jednak uzyskać dobrowolnie – oficjalny komunikat jako korzyść wskazuje brak obowiązku wypełniania karty przylotu – wówczas jednak trzeba uiścić opłatę.`,
      },
      {
        note: `Oficjalny komunikat o przedłużeniu nie wymienia państw zwolnionych; listę opublikowała Ambasada Republiki Korei i znajduje się na niej Polska. Rozstrzygającym sprawdzeniem pozostaje komunikat pop-up, który wyświetla się osobom zwolnionym po zeskanowaniu strony paszportu z danymi we wniosku na ${F.officialHost}. Warto sprawdzić swój paszport w ten sposób przed podjęciem jakichkolwiek dalszych kroków.`,
      },
      { h2: "To nie jest wiza" },
      {
        p: "K-ETA nie daje prawa wjazdu. Potwierdza jedynie, że można wejść na pokład. Po przylocie o wjeździe i tak decyduje straż graniczna, która może go odmówić.",
      },
      { h2: "Nie określa, jak długo można przebywać" },
      {
        p: `Dozwolona długość pobytu wynika z umowy o zniesieniu obowiązku wizowego między Koreą a danym państwem – zwykle ${STAY_RANGE}; dla paszportów polskich oficjalna strona podaje ${STAY_POLAND}. Dwie osoby lecące tym samym samolotem z takim samym K-ETA mogą otrzymać różną długość pobytu.`,
      },
      { source: { label: "K-ETA — Eligible countries and allowed period of stay", url: F.stayByCountryUrl } },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "czy-potrzebuje-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    title: "Czy potrzebuję K-ETA? Jak sprawdzić, czy obowiązuje zwolnienie",
    description:
      "Wiele państw, w tym Polska, jest czasowo zwolnionych z K-ETA do 31 grudnia 2027 r. Jak sprawdzić swój paszport i co dotyczy osób, które zwolnione nie są.",
    related: ["karta-przylotu-i-e-bramki", "podroz-z-dziecmi", "zwolnienie-keta-2027"],
    blocks: [
      {
        p: `Zanim wyda się pieniądze, trzeba wyjaśnić jedną kwestię: czy dany paszport jest obecnie zwolniony? Zwolnienie obowiązuje do ${EXEMPT_UNTIL} i zależy od obywatelstwa – nie od miejsca zamieszkania ani od linii lotniczej. Dla paszportów polskich jest ono obecnie w mocy: od 1 stycznia 2028 r. K-ETA ma ponownie stać się obowiązkowe, chyba że zwolnienie zostanie znowu przedłużone.`,
      },
      { h2: "Jak to sprawdzić" },
      {
        ul: [
          `Rozpocząć wniosek na oficjalnej stronie (${F.officialHost}) lub w aplikacji K-ETA. Zgodnie z oficjalnym komunikatem osoby zwolnione otrzymują komunikat pop-up po zeskanowaniu strony paszportu z danymi.`,
          "Liczy się paszport, z którym faktycznie się podróżuje – nie ewentualne drugie obywatelstwo.",
          "Osoby zwolnione nie muszą składać wniosku ani płacić. Mogą to jednak zrobić, aby uniknąć karty przylotu; wówczas opłata jest pobierana.",
          "Osoby niezwolnione muszą złożyć wniosek przed wyjazdem.",
        ],
      },
      { h2: "Lista państw zwolnionych" },
      {
        p: "Zwolnienie było przedłużane i zmieniane więcej niż raz, a liczba państw jest w mediach podawana różnie. Komunikat o przedłużeniu z 23 listopada 2026 r. nie wymienia państw: dotyczy tych, które są obecnie zwolnione. Listę opublikowała Ambasada Republiki Korei i figuruje na niej Polska. Liczba 67, pojawiająca się w niektórych artykułach, to według oficjalnego FAQ liczba państw i regionów zwolnionych z obowiązku wizowego, których dotyczy K-ETA, a nie liczba państw zwolnionych z K-ETA. Lista przepisana do poradnika może się zdezaktualizować niezauważona: ostatecznym sprawdzeniem pozostaje komunikat pop-up we wniosku oficjalnym.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "Zwolnienie nie oznacza, że nie trzeba się przygotować" },
      {
        p: "Także bez K-ETA potrzebne są ważny paszport, bilet na dalszą podróż lub powrotny oraz adres w Korei do karty przylotu. Od niektórych podróżnych wymaga się ponadto deklaracji wjazdowej.",
      },
      {
        note: "Osób podróżujących na podstawie wizy (praca, studia, pobyt długoterminowy) K-ETA nie dotyczy. Istnieje wyłącznie dla wjazdu bez wizy.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "paszport-i-dane",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "K-ETA jest przypisane do paszportu",
    description:
      "K-ETA jest powiązane z paszportem, na który zostało wydane. Nowy paszport powoduje jego wcześniejszą utratę ważności, a niezgodne dane blokują odprawę.",
    related: ["przylot-do-korei", "karta-przylotu-i-e-bramki", "czeste-bledy"],
    blocks: [
      {
        p: `K-ETA jest ważne ${F.validYears} lata, ale pod warunkiem, który wiele osób pomija: jest powiązane z paszportem, na który zostało wydane. Jeżeli ten paszport zostanie wymieniony, zezwolenia nie można już użyć, nawet jeśli ${F.validYears} lata jeszcze nie upłynęły.`,
      },
      { h2: "Kiedy potrzebny jest nowy wniosek" },
      {
        ul: [
          "Paszport został odnowiony lub wymieniony",
          "Paszport został wydany ponownie po utracie lub uszkodzeniu",
          "Podróżuje się na podstawie innego obywatelstwa",
        ],
      },
      { h2: "Dane należy wpisać dokładnie tak, jak są wydrukowane" },
      {
        ul: [
          "Imię i nazwisko jak w strefie odczytu maszynowego, a nie tak, jak zwykle się je zapisuje",
          "Numer paszportu znak po znaku – 0 i O, 1 i I",
          "Obywatelstwo podane w paszporcie, a nie kraj zamieszkania",
          "Zdjęcie spełniające wymagania",
        ],
      },
      { h2: "Tylko jeden oficjalny kanał" },
      {
        p: `Wniosek składa się wyłącznie na ${F.officialHost}. Opłata wynosi ${F.fee}. Strony żądające więcej to podmioty trzecie doliczające własną marżę – a wpisywanie numeru paszportu w innym miejscu to ryzyko, którego nie trzeba podejmować.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Przed każdym wnioskiem warto sprawdzić, czy dane obywatelstwo jest obecnie zwolnione: dla paszportów polskich zwolnienie obowiązuje do ${EXEMPT_UNTIL} Wniosek złożony w okresie zwolnienia jest dobrowolny: opłata jest należna i nie podlega zwrotowi, a korzyścią wskazaną w oficjalnym komunikacie jest brak obowiązku wypełniania karty przylotu.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-zwolnieni-co-robic",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    title: `Zwolnienie z K-ETA do ${EXEMPT_UNTIL} – co to oznacza`,
    description:
      "Wiele obywatelstw, w tym polskie, obecnie nie wymaga K-ETA. Wniosek jest dobrowolny i wiąże się z opłatą. Co obowiązuje mimo zwolnienia.",
    related: ["przylot-do-korei", "karta-przylotu-i-e-bramki", "zwolnienie-keta-2027"],
    blocks: [
      {
        p: `Wiele państw jest czasowo zwolnionych z obowiązku K-ETA do ${EXEMPT_UNTIL}, a Polska jest wśród nich. Jeżeli dane obywatelstwo jest zwolnione, nie trzeba składać wniosku. Można to jednak zrobić: zgodnie z oficjalnym komunikatem osoby zwolnione, które chcą korzystać z zalet zezwolenia K-ETA – na przykład z braku obowiązku wypełniania karty przylotu – mogą złożyć wniosek; wówczas opłata jest pobierana.`,
      },
      { h2: "Najpierw sprawdzić, potem płacić" },
      {
        p: "Oficjalny komunikat o przedłużeniu z 23 listopada 2026 r. nie wymienia zwolnionych państw i regionów: przedłużenie dotyczy tych, które są obecnie zwolnione, a osoby zwolnione otrzymują komunikat pop-up po zeskanowaniu strony paszportu z danymi we wniosku. Listę opublikowała Ambasada Republiki Korei i figuruje na niej Polska. Media podawały różne liczby państw zwolnionych. Liczba 67, pojawiająca się w niektórych artykułach, to według oficjalnego FAQ liczba państw i regionów zwolnionych z obowiązku wizowego, których dotyczy K-ETA – a nie liczba państw zwolnionych z K-ETA. Zamiast polegać na liczbie z artykułu, warto sprawdzić swój paszport we wniosku oficjalnym.",
      },
      { h2: "Jeżeli osoba zwolniona mimo to składa wniosek" },
      {
        ul: [
          `Płaci się ${F.fee} za coś, co nie jest potrzebne`,
          "Zwrot opłaty nie jest przewidziany",
          "Korzyść według oficjalnego komunikatu: nie trzeba wypełniać karty przylotu",
          "Wydane już K-ETA pozostaje ważne do upływu swojego terminu ważności",
        ],
      },
      { h2: "Co obowiązuje mimo zwolnienia" },
      {
        ul: [
          `Długość pobytu dozwolona na podstawie umowy o zniesieniu obowiązku wizowego z danym państwem (dla paszportów polskich ${STAY_POLAND})`,
          "Deklaracja kwarantannowa i związane z nią kary",
          "Limity celne",
          "Kontrola straży granicznej po przylocie",
        ],
      },
      {
        p: "Zwolnienie oszczędza więc jeden krok przed wyjazdem. Nie zmienia niczego, co dzieje się po wylądowaniu.",
      },
      { h2: "Kiedy zwolnienie się kończy" },
      {
        p: `Zwolnienie obowiązuje obecnie do ${EXEMPT_UNTIL} Jeżeli nie zostanie ponownie przedłużone, od 1 stycznia 2028 r. podróżni z tych państw znów będą potrzebować K-ETA. Warto sprawdzić oficjalny portal tuż przed datą podróży, zamiast opierać się na sytuacji z poprzedniego wyjazdu.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_FAQ },
      {
        note: "Najwięcej pieniędzy przy K-ETA traci się nie na opłacie, lecz płacąc pośrednikowi za wniosek, który w ogóle nie był potrzebny.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "koniec-zwolnienia",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    title: `Co się stanie, gdy zwolnienie wygaśnie ${EXEMPT_UNTIL}?`,
    description: `Wiele obywatelstw, w tym polskie, jest zwolnionych z K-ETA do ${EXEMPT_UNTIL} Co to oznacza dla podróży przypadających na przełom tej daty.`,
    related: ["aktualnosci-keta", "keta-zwolnieni-co-robic", "zwolnienie-keta-2027"],
    blocks: [
      {
        p: `Obecne zwolnienie jest czasowe: komunikatem z 23 listopada 2026 r. przedłużono je o kolejny rok, a ogłoszona data zakończenia to ${EXEMPT_UNTIL} Polska figuruje wśród państw zwolnionych. Jeżeli podróż przypada w pobliżu tej daty, należy planować przy założeniu, że obowiązek powróci od 1 stycznia 2028 r., a nie przy założeniu kolejnego przedłużenia.`,
      },
      { h2: "Która data się liczy" },
      {
        p: "Liczy się dzień przylotu do Korei – nie dzień rezerwacji ani dzień wylotu z Polski. Lot, który ląduje po zakończeniu zwolnienia, wymaga zezwolenia, nawet jeśli wystartował wcześniej.",
      },
      { h2: "Podróż na przełomie terminu" },
      {
        ul: [
          `Jeżeli przylot przypada blisko końca zwolnienia, warto mimo wszystko złożyć wniosek. K-ETA jest ważne ${F.validYears} lata, więc zbędny wniosek nie jest stratą. Przy przylocie na długo przed końcem zwolnienia z paszportem polskim nie jest ono potrzebne.`,
          "Nie należy liczyć na to, że poinformuje o tym linia lotnicza. Kontrola odbywa się w dniu wylotu – za późno, by cokolwiek naprawić.",
          "Warto sprawdzić oficjalny portal tuż przed podróżą: przedłużenia i zmiany są ogłaszane najpierw tam.",
        ],
      },
      {
        note: "Zwolnienie było wielokrotnie zmieniane. Komunikat o przedłużeniu nie wymienia państw; lista opublikowana przez Ambasadę Republiki Korei obejmuje Polskę, ale rozstrzygającym sprawdzeniem jest komunikat pop-up wyświetlany po zeskanowaniu strony paszportu z danymi we wniosku oficjalnym. Każdą listę znalezioną gdzie indziej – także zestawienia takie jak to – należy traktować jako odesłanie do strony oficjalnej, a nie jako jej zastępstwo.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "czeste-bledy",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Częste błędy we wniosku K-ETA – i co mówi o nich oficjalne FAQ",
    description:
      "Brak możliwości poprawek po wysłaniu, nowy paszport oznacza nowe K-ETA, zmiany planu podróży trzeba zaktualizować: błędy, przed którymi ostrzegają oficjalne strony K-ETA.",
    related: ["jak-zlozyc-wniosek-keta", "waznosc-keta", "odmowa-keta", "dokumenty-keta"],
    blocks: [
      {
        p: "Oficjalna strona K-ETA nie publikuje rankingu najczęstszych błędów, a K-ETA Center nie podaje wnioskodawcom dokładnej przyczyny odmowy, ponieważ kryteria są poufne. Publikuje jednak szczegółowe FAQ i szereg komunikatów. Przed każdym z poniższych punktów te oficjalne strony wyraźnie ostrzegają.",
      },
      {
        note: `Z paszportem polskim K-ETA nie jest potrzebne do ${EXEMPT_UNTIL} Ta strona jest przeznaczona dla osób składających wniosek dobrowolnie (na przykład, aby uniknąć karty przylotu) lub planujących podróż od 1 stycznia 2028 r., na wypadek gdyby zwolnienie nie zostało przedłużone.`,
      },
      { h2: "1. Liczenie na poprawienie danych po wysłaniu" },
      {
        p: "Przed wysłaniem można poprawić wszystkie dane. Po wysłaniu – już nie. Zgodnie z oficjalnym FAQ danych paszportowych (danych osobowych) nie można zmienić po wysłaniu, niezależnie od wyniku; należy złożyć nowy wniosek z poprawnymi danymi. Uiszczona opłata nie podlega zwrotowi, niezależnie od wyniku.",
      },
      { h2: "2. Uznawanie zezwolenia z błędnymi danymi za ważne" },
      {
        p: "Jeżeli dane wydanego K-ETA nie zgadzają się z paszportem – numer paszportu, obywatelstwo, data urodzenia itp. –, może się okazać, że nie można wejść na pokład samolotu lub statku do Korei albo że wjazd zostanie odmówiony. Oficjalne zalecenie: sprawdzić poprawność wszystkich danych przed dokonaniem płatności.",
      },
      { h2: "3. Wpisanie imienia i nazwiska tak, jak zwykle się je zapisuje" },
      {
        ul: [
          "Imię i nazwisko wpisuje się alfabetem łacińskim (angielskim); znaków specjalnych, takich jak łącznik (-), nie można wpisać",
          "Zgodnie z FAQ korzysta się z pierwszego wiersza strefy odczytu maszynowego (MRZ) u dołu strony paszportu z danymi",
          "Jeżeli paszport nie rozdziela nazwiska i imienia, dopuszczalne jest wpisanie pełnego imienia i nazwiska dokładnie tak, jak widnieje w MRZ",
          "Jeżeli paszport podaje tylko rok urodzenia (na przykład 1999-XX-XX), wpisuje się 1999-00-00",
        ],
      },
      { h2: "4. Podróż z innym paszportem" },
      {
        p: "Paszport z karty pokładowej, paszport, z którym wjeżdża się do Korei, i paszport wskazany w zezwoleniu K-ETA muszą być tym samym dokumentem. Po otrzymaniu nowego paszportu – z powodu zmiany nazwiska, utraty lub odnowienia – potrzebny jest nowy wniosek, nawet jeśli dla starego paszportu istniało zezwolenie. Nowy wniosek jest wymagany także w razie zmiany obywatelstwa, imienia lub nazwiska, płci, daty urodzenia, numeru paszportu, daty ważności paszportu, sytuacji dotyczącej chorób zakaźnych lub karalności. Sama zmiana zawodu nie wymaga nowego wniosku.",
      },
      { h2: "5. Brak aktualizacji danych podróży" },
      {
        p: "Jeżeli po wydaniu zezwolenia zmieni się cel wjazdu, adres pobytu, dane kontaktowe, planowana data przylotu lub wylotu albo osoby towarzyszące, zgodnie z oficjalnymi instrukcjami należy je zaktualizować na stronie [Update Travel Information] w serwisie K-ETA. W przeciwnym razie grozi odmowa wjazdu lub inne niekorzystne konsekwencje.",
      },
      { h2: "6. Zbyt późne złożenie wniosku" },
      {
        ul: [
          "Wniosek złożony dopiero po wejściu na pokład lub po przybyciu do Korei może skutkować odmową K-ETA lub ograniczeniami wjazdu",
          "Jeden z komunikatów K-ETA zaleca złożenie wniosku od 1 do 2 miesięcy przed planowaną datą wjazdu",
          `Rozpatrzenie trwa zwykle do ${DECISION} i może potrwać dłużej, jeżeli wpływa wiele wniosków`,
          "Wnioski są rozpatrywane w kolejności wpływu – tryb pilny nie istnieje",
          "Formularz zapisany jako wersja robocza jest automatycznie usuwany, jeżeli nie zostanie ponownie otwarty w ciągu 7 dni",
        ],
      },
      { h2: "7. Wielokrotne ponawianie wniosku po odmowie" },
      {
        p: "Kto złoży 3 lub więcej wniosków w ciągu 6 miesięcy, może złożyć kolejny dopiero po 6 miesiącach od dnia, w którym powiadomiono go o wyniku pierwszego. Nie dotyczy to nowego wniosku składanego dlatego, że dane osobowe – numer paszportu, imię i nazwisko, data urodzenia, płeć, obywatelstwo, zdjęcie itp. – zostały wpisane błędnie. Jeżeli trzeba podróżować w okresie blokady, oficjalny komunikat odsyła do wniosku wizowego w ambasadzie lub konsulacie Korei.",
      },
      { h2: "8. Zdjęcie niespełniające wymagań" },
      {
        ul: [
          "Kolorowe, w formacie JPG, maksymalnie 20 MB",
          "Bez dodatków takich jak czapka, szal czy okulary przeciwsłoneczne",
          "Cała twarz, en face, około 75 % kadru, oczy otwarte i skierowane bezpośrednio w obiektyw",
          "Strój religijny jest dopuszczalny, ale twarz musi być wyraźnie widoczna od czoła do podbródka",
        ],
      },
      { h2: "9. Adres e-mail, na który wynik może nie dotrzeć" },
      {
        p: "Jeden z komunikatów K-ETA informuje o opóźnieniach w doręczaniu wiadomości e-mail użytkownikom Gmaila i prosi o podanie innego adresu. Dodaje, że amerykańskie usługi, takie jak outlook.com i hotmail.com, mogą mieć takie same opóźnienia.",
      },
      { h2: "10. Nieudana płatność" },
      {
        p: "Jeżeli pojawi się błąd 3DS (uwierzytelnienie posiadacza karty), zgodnie z FAQ należy skontaktować się z wydawcą karty. Strona z opłatami wyjaśnia, że płatność może się nie powieść, jeżeli karta jest zablokowana dla płatności zagranicznych.",
      },
      { h2: "11. Przekonanie, że o uprawnieniu decyduje miejsce zamieszkania" },
      {
        p: "Liczy się obywatelstwo podane na stronie paszportu z danymi. Miejsce zamieszkania, miejsce wylotu, wiza państwa trzeciego ani status szczepień nie mają znaczenia.",
      },
      { h2: "Dwie sprawy, które nie są błędami formalnymi" },
      {
        ul: [
          "Fałszywe oświadczenia: wniosek zawierający nieprawdziwe dane może zostać odrzucony lub cofnięty w dowolnym momencie, także po wydaniu zezwolenia, a grożą za to kary lub ograniczenia wjazdu",
          "Wykorzystywanie K-ETA do pracy lub nauki: zatrudnienie, studia i inna działalność zarobkowa wymagają wizy wydanej przez ambasadę lub konsulat Korei",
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
      { q: "Czy mogę poprawić K-ETA po wysłaniu wniosku?", a: "Nie. Dane można poprawić wyłącznie przed wysłaniem. Jeżeli dane paszportowe są błędne, zgodnie z oficjalnym FAQ należy złożyć nowy wniosek z poprawnymi danymi." },
      { q: "Czy po zmianie pracy potrzebuję nowego K-ETA?", a: "Nie. Zgodnie z oficjalnym FAQ zmiana zawodu nie wymaga nowego wniosku. Nowy paszport, nowe nazwisko lub inne obywatelstwo – tak." },
      { q: "Dlaczego moje K-ETA zostało odrzucone?", a: "K-ETA Center nie podaje dokładnej przyczyny, ponieważ kryteria są poufne. Osobom, które chcą wjechać do Korei, FAQ zaleca złożenie wniosku wizowego w ambasadzie lub konsulacie Korei." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "oficjalna-aplikacja-keta",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Oficjalna aplikacja K-ETA: skąd ją pobrać i co można w niej zrobić",
    description:
      "Wniosek składa się wyłącznie na k-eta.go.kr lub w oficjalnej aplikacji K-ETA koreańskiego Ministerstwa Sprawiedliwości. Co umożliwia aplikacja – i czego nie zmienia.",
    related: ["oficjalna-strona-keta", "jak-zlozyc-wniosek-keta", "status-keta", "czeste-bledy"],
    blocks: [
      {
        p: "Zgodnie z oficjalną stroną K-ETA wniosek można złożyć wyłącznie na www.k-eta.go.kr lub w aplikacji mobilnej o nazwie K-ETA. Aplikacja jest drugim dostępem do tego samego systemu, a nie odrębną usługą.",
      },
      {
        note: `Z paszportem polskim K-ETA nie jest potrzebne do ${EXEMPT_UNTIL} Jeżeli mimo to rozpocznie się wniosek, zgodnie z oficjalnym komunikatem po zeskanowaniu strony paszportu z danymi komunikat pop-up poinformuje o zwolnieniu. Dobrowolny wniosek pozostaje możliwy; wówczas opłata jest pobierana.`,
      },
      { h2: "Skąd pobrać aplikację" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Należy wyszukać „K-ETA”",
          "W Google Play jako wydawca widnieje 법무부 (Ministerstwo Sprawiedliwości), w App Store dostawcą jest Ministry of Justice",
          "Opis w sklepie przedstawia ją jako oficjalną aplikację rządu Republiki Korei i wskazuje www.k-eta.go.kr jako stronę oficjalną",
          `Pobranie jest bezpłatne. Opłatę za K-ETA w wysokości ${F.fee} za osobę uiszcza się we wniosku`,
        ],
      },
      {
        note: "Przed instalacją warto sprawdzić nazwę dostawcy. Oficjalną aplikację publikuje koreańskie Ministerstwo Sprawiedliwości.",
      },
      { h2: "Co ułatwia aplikacja" },
      {
        p: "Na stronie internetowej zdjęcie twarzy i skan strony paszportu z danymi trzeba przesłać osobno, każde w formacie JPG poniżej 20 MB. Zgodnie z oficjalnym FAQ w aplikacji wymiary i rozmiar pliku są dostosowywane automatycznie.",
      },
      { h2: "Co jeszcze można zrobić w aplikacji" },
      {
        ul: [
          "Sprawdzić wynik w [K-ETA Application Results]",
          "Zmienić dane podróży w [Update Travel Information] w zakładce [Application Results]",
          "Sprawdzić status wniosku – zgodnie z FAQ na stronie internetowej lub w aplikacji",
        ],
      },
      { h2: "Jeżeli coś nie działa" },
      {
        ul: [
          "Błędy płatności w przeglądarce komputera: oficjalny komunikat zaleca ponowienie próby w aplikacji K-ETA lub w wersji mobilnej strony na urządzeniu mobilnym",
          "Błędy w aplikacji: zgodnie z oficjalnym komunikatem należy odinstalować i ponownie zainstalować aplikację K-ETA",
          "Błąd 3DS (uwierzytelnienie posiadacza karty): zgodnie z FAQ należy skontaktować się z wydawcą karty",
        ],
      },
      { h2: "Czego aplikacja nie zmienia" },
      {
        ul: [
          `Opłata za wniosek wynosi ${F.fee} za osobę (${USD_APPROX}); może dojść prowizja za płatność online, zwykle około 3 %. Strony oficjalne nie podają odrębnej ceny dla aplikacji`,
          `Rozpatrzenie trwa zwykle do ${DECISION}, a tryb pilny nie istnieje dla żadnego wniosku`,
          `Wydane K-ETA jest ważne ${F.validYears} lata – niezależnie od kanału, którym złożono wniosek`,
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
      { q: "Czy aplikacja K-ETA jest bezpłatna?", a: `Pobranie jest bezpłatne. Opłatę za wniosek K-ETA w wysokości ${F.fee} za osobę uiszcza się przy składaniu wniosku.` },
      { q: "Czy przez aplikację jest szybciej niż przez stronę internetową?", a: "Strony oficjalne tego nie podają. Wnioski są rozpatrywane w kolejności wpływu, a tryb pilny nie istnieje." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "oficjalna-strona-keta",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Oficjalna strona K-ETA – i jak ją rozpoznać",
    description: `Wniosek należy składać wyłącznie na www.k-eta.go.kr lub w oficjalnej aplikacji K-ETA. Korea nie upoważniła żadnego pośrednika. Opłata: ${F.fee} za osobę.`,
    related: ["oficjalna-aplikacja-keta", "koszt-keta", "jak-zlozyc-wniosek-keta", "karta-przylotu-i-e-bramki"],
    blocks: [
      {
        p: "Istnieją dwa oficjalne kanały składania wniosku: strona www.k-eta.go.kr oraz aplikacja mobilna o nazwie K-ETA. Oficjalna strona ostrzega przed łudząco podobnymi pośrednikami i stronami phishingowymi, które pod pretekstem wniosku K-ETA lub trybu pilnego żądają wysokich opłat.",
      },
      { h2: "Nie ma upoważnionych pośredników" },
      {
        p: "Zgodnie z komunikatem K-ETA rząd Republiki Korei nie powierzył obsługi wniosków K-ETA żadnemu pośrednikowi, a wykryto nieoficjalne strony pobierające wyższą opłatę. Korea Immigration Service ponowił to ostrzeżenie w sierpniu 2025 r.: nie upoważniono żadnego pośrednika, a wnioski należy składać za pośrednictwem oficjalnej strony lub aplikacji K-ETA.",
      },
      { h2: "Ile pobiera oficjalna strona" },
      {
        ul: [
          `${F.fee} za osobę (${USD_APPROX})`,
          "Może dojść prowizja za płatność online – zwykle około 3 %",
          "Uiszczona opłata nie podlega zwrotowi, niezależnie od wyniku",
          "Akceptowane karty: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay oraz Alipay+",
          "Dla wniosków złożonych po godz. 9:00 (czasu koreańskiego) 3 lipca 2023 r. potwierdzenie płatności jest automatycznie wysyłane na adres e-mail wnioskodawcy",
        ],
      },
      { h2: "Ile to trwa" },
      {
        p: `Zgodnie z oficjalną stroną rozpatrzenie trwa zwykle do ${DECISION} i może potrwać dłużej, jeżeli wpłynie nieoczekiwanie dużo wniosków. Wnioski są rozpatrywane w kolejności wpływu; tryb pilny nie istnieje.`,
      },
      { h2: "Kto prowadzi stronę i jak się skontaktować" },
      {
        ul: [
          "Stronę prowadzi Korea Electronic Travel Authorization (K-ETA) Center przy Ministerstwie Sprawiedliwości Republiki Korei",
          "K-ETA Center co do zasady nie udziela informacji telefonicznie ani osobiście. Pytania przesyła się przez [Ask Us] w języku koreańskim, angielskim, tajskim lub rosyjskim",
          "Formularz wniosku i najważniejsze komunikaty są dostępne w 10 językach, ale pola wniosku przyjmują wyłącznie język angielski",
          "Na stronie internetowej osoby niezarejestrowane mogą dołączyć do wniosku do 9 innych osób, zarejestrowane – do 1000",
        ],
      },
      { h2: "e-Arrival card ma własną oficjalną stronę" },
      {
        p: "Korea Immigration Service ostrzega przed fałszywymi stronami e-Arrival card. Jedyną oficjalną stroną jest www.e-arrivalcard.go.kr; każda strona, która żąda w tym celu danych płatniczych, nie jest usługą oficjalną. Dla osób podróżujących z paszportem polskim jest to obecnie najważniejszy adres: dopóki obowiązuje zwolnienie z K-ETA i nie złożono wniosku, wypełnia się kartę przylotu – online na tej stronie lub w wersji papierowej.",
      },
      {
        note: `Niniejszy poradnik jest niezależny i nie jest stroną oficjalną. Nie przyjmujemy wniosków ani płatności. Wniosek należy składać wyłącznie na ${F.officialHost} lub w aplikacji K-ETA.`,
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
      { q: "Czy istnieje oficjalnie upoważniony pośrednik K-ETA?", a: "Nie. Rząd Korei oświadcza, że nie upoważnił żadnego pośrednika do obsługi wniosków K-ETA." },
      { q: "Czy mogę zadzwonić do K-ETA Center?", a: "K-ETA Center co do zasady nie udziela informacji telefonicznie ani osobiście. Należy skorzystać z [Ask Us] na oficjalnej stronie." },
    ],
  },

  /* ── news ── */
  {
    slug: "aktualnosci-keta",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPT,
    title: `Aktualności K-ETA: zwolnienie przedłużone do ${EXEMPT_UNTIL} i wcześniejsze zmiany`,
    description: `23 listopada 2026 r. czasowe zwolnienie z K-ETA przedłużono do ${EXEMPT_UNTIL} Oficjalne zmiany od 2021 r.`,
    related: ["zwolnienie-keta-2027", "pytania-keta", "karta-przylotu-i-e-bramki"],
    blocks: [
      {
        p: "Na tej stronie zestawiono zmiany dotyczące K-ETA opublikowane na oficjalnych stronach rządu Korei, każdą z datą podaną na stronie oficjalnej. Aktualizujemy ją przy każdej weryfikacji tych stron; data ostatniej weryfikacji jest podana na górze.",
      },
      { h2: `23 listopada 2026 r. – zwolnienie przedłużone do ${EXEMPT_UNTIL}` },
      {
        ul: [
          `Czasowe zwolnienie przedłużono o kolejny rok. Przedłużony okres trwa od 1 stycznia 2027 r. do ${EXEMPT_UNTIL} (czasu koreańskiego)`,
          "Przedłużenie dotyczy państw i regionów obecnie zwolnionych. Komunikat ich nie wymienia; osoby zwolnione otrzymują komunikat pop-up po zeskanowaniu strony paszportu z danymi we wniosku",
          "Osoby zwolnione, które chcą korzystać z zalet zezwolenia K-ETA, na przykład z braku obowiązku wypełniania karty przylotu, mogą mimo to złożyć wniosek; wówczas opłata jest pobierana",
          "Osoby posiadające już K-ETA mogą z niego korzystać do upływu terminu ważności. Uiszczona opłata nie podlega zwrotowi",
        ],
      },
      {
        note: `Dla osób podróżujących z paszportem polskim oznacza to, że do ${EXEMPT_UNTIL} K-ETA nie jest potrzebne. Polska figuruje na liście państw zwolnionych opublikowanej przez Ambasadę Republiki Korei.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23 grudnia 2025 r. – zwolnienie przedłużone na cały 2026 r." },
      {
        ul: [
          "Ministerstwo Sprawiedliwości przedłużyło czasowe zwolnienie o rok w celu wsparcia turystyki – od 1 stycznia 2026 r. do końca tego roku (czasu koreańskiego)",
          "Również tamten komunikat nie wymieniał państw zwolnionych i odsyłał do komunikatu pop-up we wniosku",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Po ${EXEMPT_UNTIL}` },
      {
        p: "Jeżeli zwolnienie nie zostanie ponownie przedłużone, od 1 stycznia 2028 r. K-ETA ma ponownie stać się obowiązkowe także dla paszportów polskich. W dniu naszej ostatniej weryfikacji kolejne przedłużenie nie zostało ogłoszone. W przypadku podróży od 1 stycznia 2028 r. warto sprawdzić komunikaty K-ETA tuż przed datą wyjazdu.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Wcześniejsze zmiany" },
      {
        ul: [
          "1 września 2021 r. – wprowadzenie K-ETA",
          "1 września 2022 r. – podróżni ze 112 państw objętych wówczas K-ETA muszą je uzyskać przed wejściem na pokład samolotu lub statku lecącego bądź płynącego z zagranicy na Czedżu (Jeju)",
          "9 stycznia 2023 r. – posiadacze paszportów dyplomatycznych i służbowych zostają zwolnieni z K-ETA",
          `3 lipca 2023 r. – zwolnieni zostają podróżni bez wizy w wieku ${F.ketaChildMaxAge} lat i mniej oraz ${F.ketaSeniorMinAge} lat i więcej, a ważność wydłużono z 2 do ${F.validYears} lat. Dla wniosków złożonych od tego dnia od godz. 9:00 (czasu koreańskiego) potwierdzenie płatności przychodzi automatycznie e-mailem`,
          "18 marca 2024 r. – dodano cel wjazdu „Tour (Incentive Travel)” dla podróży i spotkań co najmniej 10 osób opłacanych przez przedsiębiorstwo",
          "31 sierpnia 2025 r. – Korea Immigration Service otwiera na lotnisku Incheon stanowisko kontroli wjazdowej przeznaczone dla zagranicznych podróżnych służbowych, działające do grudnia",
          "2026 r. (komunikat z 11 marca 2026 r.) – K-ETA Center informuje o opóźnieniach w doręczaniu e-maili użytkownikom Gmaila i prosi o podanie innego adresu",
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
        note: "Nie podajemy daty rozpoczęcia czasowego zwolnienia ani dat przedłużeń sprzed 2025 r. Starsze komunikaty nie są już dostępne na k-eta.go.kr i nie udało nam się potwierdzić tych dat na żadnej stronie oficjalnej.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "wiza-c3-krotki-pobyt",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Koreańska wiza krótkoterminowa (C-3): kiedy zamiast K-ETA potrzebna jest wiza",
    description:
      "Odmowa K-ETA, blokada wniosków, praca lub nauka: w takich przypadkach droga prowadzi przez wizę. Przegląd kategorii wizy krótkoterminowej C-3.",
    related: ["odmowa-keta", "dlugosc-pobytu-korea", "czeste-bledy"],
    blocks: [
      {
        p: "K-ETA istnieje wyłącznie dla podróżnych, którzy mogą wjechać do Korei bez wizy. W kilku sytuacjach oficjalne strony K-ETA odsyłają zamiast tego do wizy, o którą należy wystąpić za pośrednictwem ambasady lub konsulatu Korei.",
      },
      { h2: "Kiedy zamiast tego potrzebna jest wiza" },
      {
        ul: [
          "K-ETA zostało odrzucone – zgodnie z FAQ należy wtedy wystąpić o wizę w najbliższej ambasadzie lub konsulacie Korei",
          "Obowiązuje blokada wniosków (3 lub więcej wniosków w ciągu 6 miesięcy), a podróż musi się odbyć w tym okresie",
          "Planowane jest zatrudnienie, nauka lub inna działalność zarobkowa",
          "Dane obywatelstwo nie jest zwolnione z obowiązku wizowego – uprawnienie do K-ETA zależy od obywatelstwa podanego na stronie paszportu z danymi. Paszportów polskich to nie dotyczy",
        ],
      },
      { h2: "Jeżeli ma się już wizę" },
      {
        p: "Osoba posiadająca ważną koreańską wizę nie potrzebuje K-ETA. Zgodnie z oficjalnymi instrukcjami przy ważnej wizie status i długość pobytu określa ta wiza, niezależnie od posiadania K-ETA.",
      },
      { h2: "Kategorie wizy krótkoterminowej C-3" },
      {
        p: "W Korea Visa Portal pozycja „Short Term Visit” dotyczy pobytów do 90 dni i dzieli się na następujące kategorie:",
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
        p: "Visa Navigator opisuje Short-Term General (C-3-1) jako kategorię dla odwiedzin u krewnych, towarzyskich spotkań sportowych, udziału w wydarzeniach i spotkaniach lub ich odwiedzania, kultury i sztuki, szkoleń ogólnych, kursów, uroczystości religijnych, gromadzenia materiałów naukowych i podobnych celów. Działalność zarobkowa i zatrudnienie nie są dozwolone.",
      },
      {
        p: "Posiadacze APEC Business Travel Card otrzymują przy wjeździe status Short-Term Business (C-3-4) i mogą przebywać do 90 dni.",
      },
      { h2: "Jak złożyć wniosek" },
      {
        p: "Visa Navigator wskazuje trzy kanały: wniosek w koreańskim przedstawicielstwie za granicą, wniosek o wizę elektroniczną oraz wniosek o potwierdzenie wydania wizy (Confirmation of Visa Issuance). To, który kanał jest dostępny, jakie dokumenty są potrzebne, ile to kosztuje i jak długo trwa, zależy od obywatelstwa oraz od właściwej ambasady lub konsulatu. Przed złożeniem wniosku warto zasięgnąć informacji u nich lub w Visa Navigator.",
      },
      {
        note: "Immigration Contact Center jest dostępne pod numerem +82-1345. Język polski nie należy do języków obsługi; zaleca się korzystanie z języka angielskiego.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Czy potrzebuję K-ETA, jeżeli mam koreańską wizę?", a: "Nie. Zgodnie z oficjalnym FAQ posiadacze ważnej koreańskiej wizy nie potrzebują K-ETA." },
      { q: "Jakie dokumenty są potrzebne do wizy C-3?", a: "Zależy to od obywatelstwa oraz od właściwej ambasady lub konsulatu Korei. Warto zasięgnąć informacji u nich lub w Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "odmowa-keta",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "Odmowa K-ETA – co dalej?",
    description:
      "Odmowa nie oznacza automatycznie, że podróż jest niemożliwa, ale droga online jest zamknięta. Jaki jest właściwy następny krok.",
    related: ["wiza-c3-krotki-pobyt", "czeste-bledy"],
    blocks: [
      {
        p: `Większość wniosków jest rozpatrywana w ciągu ${DECISION}. Jeżeli wynikiem jest odmowa, w praktyce nie można wjechać bez wizy i trzeba zamiast tego wystąpić o wizę.`,
      },
      {
        note: `Z paszportem polskim obowiązuje zwolnienie z K-ETA do ${EXEMPT_UNTIL} Ta strona dotyczy osób, które złożyły wniosek dobrowolnie lub składają go na podróż od 2028 r.`,
      },
      { h2: "Ponowny wniosek rzadko pomaga" },
      {
        p: "Kto ponownie wyśle te same dane, zwykle otrzyma ten sam wynik. Jeżeli coś zostało wpisane błędnie – numer paszportu, data urodzenia, imię lub nazwisko zapisane inaczej niż w paszporcie – warto to poprawić. W przeciwnym razie drogą jest wniosek wizowy w koreańskim przedstawicielstwie za granicą.",
      },
      { h2: "Nie wyruszać na próbę" },
      {
        p: "Linie lotnicze sprawdzają status przed wejściem na pokład. Osoba, która przyjeżdża na lotnisko z odmową w systemie, zostaje zawrócona już przy odprawie, a nie dopiero na granicy.",
      },
      {
        note: "Odmowa jest decyzją w sprawie tego jednego wniosku, a nie stałym zakazem. Wniosek wizowy jest rozpatrywany odrębnie, na podstawie własnej dokumentacji.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "tranzyt-przez-koree",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Tranzyt przez Koreę: czy potrzebne jest K-ETA?",
    description:
      "To, czy podczas przesiadki potrzebne jest K-ETA, zależy od tego, czy przechodzi się kontrolę wjazdową. Pozostanie w strefie tranzytowej i wjazd do kraju to dwie różne rzeczy.",
    related: ["przylot-do-korei", "plyny-i-powerbanki", "lotniska-korea"],
    blocks: [
      {
        p: "Przesiadka w Incheon to jeden z najczęstszych powodów tego pytania, a odpowiedź zależy od jednej kwestii: czy opuszcza się międzynarodową strefę tranzytową?",
      },
      { h2: "Pozostanie w strefie tranzytowej" },
      {
        p: "Kto pozostaje w międzynarodowej strefie tranzytowej i wsiada do samolotu w ramach przesiadki, nie wjeżdża do Korei. Zezwolenie na wjazd nie jest więc potrzebne, ponieważ wjazd nie następuje.",
      },
      { h2: "Opuszczenie lotniska" },
      {
        p: "Kto przechodzi kontrolę wjazdową – aby odebrać bagaż rejestrowany, przenocować poza lotniskiem lub zwiedzić miasto między lotami – wjeżdża do kraju. Wtedy liczy się K-ETA lub obowiązujące zwolnienie, dokładnie tak jak w przypadku wyjazdu wypoczynkowego.",
      },
      { h2: "Przy długich przesiadkach sprawa się komplikuje" },
      {
        ul: [
          "Bagaż nienadany do miejsca docelowego wymusza wjazd do kraju",
          "Przesiadka z noclegiem w hotelu poza lotniskiem oznacza wjazd",
          "Zmiana terminalu wymagająca ponownego przejścia kontroli wjazdowej oznacza wjazd",
        ],
      },
      {
        note: `Tę kwestię warto wyjaśnić przed rezerwacją, a nie przy stanowisku tranzytowym. Z paszportem polskim K-ETA nie jest potrzebne przy wjeździe do ${EXEMPT_UNTIL} W przypadku późniejszych podróży: jeżeli istnieje możliwość opuszczenia lotniska, warto złożyć wniosek odpowiednio wcześnie i mieć zezwolenie w ręku – jest ważne ${F.validYears} lata, więc nie przepadnie.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "kontrola-graniczna-przylot",
    enSlug: "border-questions",
    added: ADDED,
    title: "Co dzieje się po przylocie do Korei",
    description:
      "Kontrola wjazdowa, kwarantanna i cło to trzy odrębne kontrole. Kto wie, czego dotyczy każda z nich, przechodzi je w dziesięć minut zamiast w godzinę.",
    related: ["przylot-do-korei", "karta-przylotu-i-e-bramki", "leki-w-podrozy"],
    blocks: [
      {
        p: "Pasażerowie przylatujący przechodzą trzy kontrole prowadzone przez trzy różne urzędy. Każda dotyczy czegoś innego, a formularze są osobne.",
      },
      { h2: "1. Kontrola wjazdowa" },
      {
        ul: [
          "Jak długo i gdzie się przebywa",
          "Czy ma się bilet na dalszą podróż lub powrotny",
          "Cel wizyty",
          "Odciski palców i zdjęcie twarzy u większości przylatujących podróżnych",
        ],
      },
      {
        p: "Tutaj ustalana jest dozwolona długość pobytu. Ważne K-ETA – lub obowiązujące zwolnienie, jak obecnie w przypadku paszportów polskich – pozwala dotrzeć do tego stanowiska; nie przesądza o wyniku.",
      },
      { h2: "2. Kwarantanna" },
      {
        p: `Korea kontroluje przylatujących podróżnych pod kątem produktów pochodzenia zwierzęcego i roślinnego. To nie jest formalność: za niezgłoszenie grozi, na podstawie ${QUARANTINE_LAW}, kara do ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Cło" },
      {
        p: `Wszyscy podróżni składają deklarację dotyczącą przewożonych rzeczy. Towary przekraczające limit zwolnienia w wysokości ${F.customsGoodsAllowance} należy zgłosić.`,
      },
      { h2: "Co przygotować przed lądowaniem" },
      {
        ul: [
          "Pełny adres zakwaterowania w Korei",
          "Dane lotu w dalszą podróż",
          "Szczerą odpowiedź na pytanie o żywność i rośliny w bagażu",
        ],
      },
      { source: SRC_QIA },
      {
        note: "W razie wątpliwości, czy coś trzeba zgłosić, należy to zgłosić. Za zgłoszenie przedmiotu, który okaże się dozwolony, nie grozi żadna kara.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "kwarantanna-zywnosc",
    enSlug: "quarantine",
    added: ADDED,
    title: "Kwarantanna w Korei: mięso, rośliny i kara za brak zgłoszenia",
    description: `Za niezgłoszenie produktów pochodzenia zwierzęcego lub roślinnego po przylocie do Korei grozi kara do ${QUARANTINE_MAX_FINE}.`,
    related: ["przylot-do-korei", "leki-w-podrozy", "limity-celne-korea"],
    blocks: [
      {
        p: "Korea znacznie zaostrzyła kontrolę kwarantannową na granicy z powodu afrykańskiego pomoru świń i innych chorób zwierząt. Produkty mięsne w bagażu są jedną z dróg rozprzestrzeniania się tych chorób, a przepisy są egzekwowane po przylocie.",
      },
      { h2: "Kara" },
      {
        p: `Za niezłożenie deklaracji kwarantannowej można otrzymać, na podstawie ${QUARANTINE_LAW}, karę do ${QUARANTINE_MAX_FINE}. Kara dotyczy braku zgłoszenia, a nie tylko towarów, które okażą się zakazane.`,
      },
      { h2: "Co należy zgłosić" },
      {
        ul: [
          "Mięso i przetwory mięsne wszelkiego rodzaju – także solone, suszone lub w puszkach",
          "Nabiał i jaja",
          "Świeże owoce, warzywa, nasiona i orzechy",
          "Rośliny, ziemię i przedmioty z przylegającą ziemią",
          "Żywe zwierzęta oraz wszystko, co miało kontakt ze zwierzętami",
        ],
      },
      { h2: "Co podróżni uważają za nieszkodliwe – a nie jest" },
      {
        ul: [
          "Wędliny lub suszone mięso kupione na lotnisku wylotu",
          "Domowe jedzenie zapakowane do walizki przez rodzinę",
          "Suszone mięso w opakowaniach zupek błyskawicznych",
          "Owoce zabrane do samolotu",
        ],
      },
      { h2: "Zasada, która chroni" },
      {
        p: "Zgłoszenie nic nie kosztuje. Jeżeli towar jest dozwolony, zostaje u podróżnego; jeżeli nie – zostaje zutylizowany i sprawa jest zamknięta. Kara dotyczy braku zgłoszenia – przemilczenie nie jest więc w żadnym wypadku lepszym wyborem.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "limity-celne-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Limity celne przy wjeździe do Korei",
    description: `Ogólny limit zwolnienia wynosi ${F.customsGoodsAllowance}, z odrębnymi limitami dla alkoholu, tytoniu i perfum. Osoby poniżej ${F.customsAgeMin} lat nie korzystają z limitów na alkohol i tytoń.`,
    related: ["przylot-do-korei", "pieniadze-i-napiwki", "zwrot-podatku-korea", "palenie-e-papierosy-alkohol"],
    blocks: [
      {
        p: "Cło i kwarantanna to odrębne sprawy. Kwarantanna sprawdza, czy towar stanowi zagrożenie sanitarne; cło – czy należą się opłaty. Obie deklaracje składa się po przylocie, a przejście jednej kontroli nie zwalnia z drugiej.",
      },
      { h2: "Limity zwolnienia" },
      {
        ul: [
          `Towary ogółem: łącznie ${F.customsGoodsAllowance} wartości towarów podlegających opodatkowaniu`,
          `Alkohol: łącznie do ${F.customsAlcoholLitres} litrów i ${F.customsAlcoholValue}, liczone odrębnie od ogólnego limitu`,
          `Tytoń: ${F.customsCigarettes} papierosów`,
          `Perfumy: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Granica wieku" },
      {
        p: `Podróżni w wieku poniżej ${F.customsAgeMin} lat – liczonym według roku urodzenia, a nie dnia urodzin – nie korzystają z limitów na alkohol i tytoń. W tym miejscu mylą się rodziny, które liczą na wykorzystanie także limitu nastoletniego dziecka.`,
      },
      { h2: "Przekroczenie limitu" },
      {
        p: "Należy to zgłosić. Cło i podatki są naliczane od nadwyżki. Niezgłoszenie towarów ponad limit to odrębny problem, niezależny od samego cła – i droższy.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Do limitu wliczają się także zakupy w strefie wolnocłowej dokonane w drodze do Korei. Zakup w strefie zastrzeżonej lotniska nie zwalnia z limitu.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "wyjazd-i-ponowny-wjazd",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Wyjazd z Korei i ponowny wjazd – z tym samym K-ETA",
    description: `K-ETA jest ważne ${F.validYears} lata i uprawnia do wielokrotnych wjazdów; nie trzeba składać nowego wniosku przed każdą podróżą. Przy każdym wjeździe długość pobytu ustalana jest jednak na nowo.`,
    related: ["przylot-do-korei", "zwrot-podatku-korea", "plyny-i-powerbanki"],
    blocks: [
      {
        p: `K-ETA jest ważne ${F.validYears} lata i uprawnia do wielokrotnych wjazdów. Krótkie wyjazdy poza Koreę i powroty nie wymagają więc nowego wniosku. Każdy wjazd jest jednak rozpatrywany odrębnie, a straż graniczna za każdym razem ustala na nowo dozwoloną długość pobytu.`,
      },
      {
        note: `Z paszportem polskim do ${EXEMPT_UNTIL} K-ETA w ogóle nie jest potrzebne do podróży tego rodzaju. Przed jakąkolwiek płatnością warto sprawdzić swoją sytuację.`,
      },
      { h2: "Co się nie zeruje" },
      {
        ul: [
          "Samo zwolnienie z obowiązku wizowego – 30-dniowy reżim nie staje się stałym pobytem dzięki wielokrotnym wjazdom",
          "Ważność K-ETA – wygasa i tak w pierwotnym terminie",
          "Zapis tego, jak dotąd z niego korzystano",
        ],
      },
      { h2: "Powtarzające się wizyty są zauważane" },
      {
        p: "Jak większość państw, Korea traktuje wjazd bez wizy jako wjazd w celach odwiedzin. Kto wyjeżdża na kilka dni i wraca za każdym razem, gdy kończy się dozwolony pobyt, jest widoczny w systemie, a straż graniczna może odmówić wjazdu nawet przy ważnym K-ETA.",
      },
      { h2: "Co przygotować przy ponownym wjeździe" },
      {
        ul: [
          "Bilet na dalszą podróż lub powrotny",
          "Adres zakwaterowania w Korei",
          "Coś, co potwierdza zamiar powrotu do domu: praca, studia, rodzina",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "zezwolenia-na-podroz-porownanie",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Jakie zezwolenie na podróż jest potrzebne? NZeTA, eVisitor, K-ETA, ESTA i inne w porównaniu",
    description:
      "Podobne nazwy, bardzo różne zasady. Który system obowiązuje w którym kraju docelowym, ile kosztuje i jakie błędy wynikają z pomyłek.",
    related: ["koszt-keta", "dlugosc-pobytu-korea", "oficjalna-strona-keta"],
    blocks: [
      {
        p: "Elektroniczne zezwolenia na podróż wydają się wymienne. Nie są. Każde państwo prowadzi własny system, z własną listą uprawnionych państw, własną ceną i własnym rozumieniem tego, czym jest dokument – niektóre są wizami, inne wyraźnie nie.",
      },
      {
        p: `Ta strona wyjaśnia, co jest czym. W przypadku Korei Południowej chodzi o K-ETA, które kosztuje ${F.fee}.`,
      },
      {
        note: "Jedna zasada obowiązuje wszędzie: wniosek składa się na stronie właściwego rządu, a żaden pośrednik nie może przyspieszyć decyzji. Strony żądające wielokrotności oficjalnej opłaty wypełniają w imieniu podróżnego ten sam formularz.",
      },
      { h2: "Korea Południowa – K-ETA" },
      {
        p: `Kosztuje ${F.fee} i jest ważne ${F.validYears} lata. Wiele obywatelstw jest czasowo zwolnionych do ${EXEMPT_UNTIL} – obecnie także Polska. Przed złożeniem wniosku warto więc sprawdzić, czy jest on rzeczywiście potrzebny. Długość pobytu określa umowa o zniesieniu obowiązku wizowego dla danego obywatelstwa, a nie samo K-ETA – zwykle ${STAY_RANGE}; dla paszportów polskich ${STAY_POLAND}.`,
      },
      { h2: "Nowa Zelandia – NZeTA" },
      {
        p: "Zezwolenie uprzednie dla paszportów zwolnionych z obowiązku wizowego, a nie wiza. Koszt składa się z dwóch części: opłaty za wniosek i odrębnej opłaty na ochronę środowiska i turystykę. Dlatego łączne kwoty różnią się w zależności od źródła.",
      },
      { h2: "Australia – eVisitor lub ETA" },
      {
        p: "Australia stosuje dwa systemy w zależności od paszportu. eVisitor (subclass 651) jest wizą i jest bezpłatny. ETA (subclass 601) to płatna alternatywa, o którą występuje się w oficjalnej aplikacji.",
      },
      { h2: "Wielka Brytania – ETA" },
      {
        p: "Dotyczy wizyt do 6 miesięcy w Wielkiej Brytanii, na Jersey, Guernsey i Wyspie Man. GOV.UK podaje koszt 20 £. Wniosek składa się za pośrednictwem oficjalnej usługi.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Stany Zjednoczone – ESTA i Kanada – eTA" },
      {
        p: "Oba państwa prowadzą podobne systemy dla podróżnych zwolnionych z obowiązku wizowego. Nie podajemy tu ich opłat, ponieważ w chwili przygotowywania tej strony nie udało nam się potwierdzić aktualnych kwot w źródłach oficjalnych – nieaktualna cena jest gorsza niż żadna. Należy sprawdzić je bezpośrednio na stronach oficjalnych i wyłącznie tam.",
      },
      {
        ul: [
          "Stany Zjednoczone: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Błędy, które naprawdę kosztują" },
      {
        ul: [
          "Przekonanie, że jedno zezwolenie obejmuje podróż do kilku państw. Każdy kraj docelowy należy rozpatrywać osobno, także przesiadkę, podczas której opuszcza się lotnisko.",
          "Przekonanie, że to wiza. Niektóre są wizami, inne nie – a od tej różnicy zależy, co wolno robić na miejscu.",
          "Przekonanie, że cena jest ostateczna. Kilka systemów dolicza dodatkową opłatę lub pobiera inną kwotę w zależności od kanału składania wniosku.",
          "Składanie wniosku przez płatnego pośrednika w przekonaniu, że będzie szybciej. To ten sam formularz i ta sama decyzja.",
        ],
      },
      { h2: "Warto sprawdzić swój paszport, a nie zestawienie" },
      {
        p: "Listy uprawnionych państw się zmieniają, a osoby z dwoma paszportami często otrzymują dwie różne odpowiedzi. Każdy z wymienionych systemów oferuje oficjalne sprawdzenie. Warto z niego skorzystać dla paszportu, z którym faktycznie się podróżuje.",
      },
    ],
  },
];
