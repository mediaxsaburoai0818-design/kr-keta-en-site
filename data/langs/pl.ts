import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31 grudnia 2027"; // = F.exemptionUntilExtended
const REQUIRED_FROM = "1 stycznia 2028"; // = dzień po F.exemptionUntilExtended
const DECISION = "72 godzin"; // = F.decisionTypical
const USD_APPROX = "ok. 7–8 USD"; // = F.feeUsdApprox
const STAY_RANGE = "od 30 do 90 dni"; // = F.stayRange
const STAY_PL = "90 dni"; // = F.stayByCountry.poland
const CHECKED = "19 grudnia 2026";

/**
 * ポーランド語（/pl/）。読者＝ポーランドのパスポート保持者。
 *
 * ⚠️ ポーランドは K-ETA の一時免除の対象（2027-12-31 まで延長・2026-11-23 公式告知、2026-12-19 確認）。
 *    読者にとっての事実は「いまは要らない。2028年1月1日以降は、再延長がなければ要る見込み」。
 *    「今すぐ申請」と書かない。任意申請は選択肢として触れるだけ。
 * ⚠️ 滞在日数はK-ETAでは決まらない。ポーランド旅券は F.stayByCountry.poland（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。敬語は非人称（Pan/Pani を避ける）。
 * ⚠️ validYears=3 → 「3 lata」（数が変わったら語形も見直す）。
 */
export const pl: LangContent = {
  code: "pl",
  htmlLang: "pl",
  label: "Polski",
  audience: "Polska",
  meta: {
    title: `Z polskim paszportem K-ETA nie jest potrzebna do ${EXEMPT_UNTIL} — a co potem?`,
    description: `Dla posiadaczy polskich paszportów obowiązek uzyskania K-ETA jest zawieszony do ${EXEMPT_UNTIL}. Później, o ile zwolnienie nie zostanie ponownie przedłużone, K-ETA będzie znów wymagana: opłata ${F.fee}, ważność ${F.validYears} lata.`,
  },
  header: {
    site: "Przewodnik po K-ETA",
    tagline: "Korea Południowa · Elektroniczne zezwolenie na podróż (K-ETA)",
    official: "Strona oficjalna",
  },
  hero: {
    eyebrow: "Korea Południowa · Elektroniczne zezwolenie na podróż · K-ETA",
    h1Before: "Z polskim paszportem obecnie ",
    h1Highlight: "K-ETA nie jest potrzebna",
    h1After: "",
    lead: `Korea Południowa czasowo zawiesiła obowiązek uzyskania K-ETA dla części państw, w tym dla Polski. Zawieszenie przedłużono do ${EXEMPT_UNTIL}. Do tego dnia można podróżować bez składania wniosku. Od ${REQUIRED_FROM}, o ile zwolnienie nie zostanie ponownie przedłużone, obowiązek ma zostać przywrócony: opłata ${F.fee}, ważność ${F.validYears} lata.`,
    ctaPrimary: "Sprawdź na stronie oficjalnej",
    ctaSecondary: "Czy K-ETA jest teraz potrzebna?",
    disclaimer: "Niezależny przewodnik · brak powiązań z rządem Korei Południowej · Stan na",
    imageAlt: "Zakrzywiony dach koreańskiego pałacu na tle panoramy Seulu",
  },
  stats: [
    { v: "Bez wniosku", l: `do ${EXEMPT_UNTIL}`, s: "dotyczy polskich paszportów" },
    { v: F.fee, l: "Opłata w przyszłości", s: USD_APPROX },
    { v: `${F.validYears} lata`, l: "Ważność", s: "wielokrotny wjazd" },
    { v: `do ${DECISION}`, l: "Rozpatrzenie", s: "wniosek należy złożyć z wyprzedzeniem" },
  ],
  whatIs: {
    h2: "Czy K-ETA jest teraz potrzebna? Tak czy nie?",
    p1: `Nie. W ramach działań na rzecz turystyki Korea Południowa zawiesiła obowiązek uzyskania K-ETA dla szeregu państw, a zawieszenie było już przedłużane więcej niż jeden raz. Oficjalnym komunikatem z 23 listopada 2026 przedłużono je do ${EXEMPT_UNTIL}. Do tego czasu z polskim paszportem podróżuje się bez K-ETA.`,
    p2: `Zwolnienie pozostaje jednak tymczasowe. Jeżeli nie zostanie ponownie przedłużone, od ${REQUIRED_FROM} obowiązek złożenia wniosku zostanie przywrócony. Polska znajduje się na liście państw zwolnionych opublikowanej przez ambasadę Republiki Korei; ostatecznym potwierdzeniem jest jednak komunikat wyświetlany w oknie na ${F.officialHost} po zeskanowaniu strony paszportu z danymi w oficjalnym wniosku.`,
  },
  features: [
    {
      h: "Złożenie wniosku nadal jest możliwe",
      p: "Osoby zwolnione mogą złożyć wniosek dobrowolnie. Praktyczna korzyść polega na tym, że posiadacz K-ETA nie wypełnia karty przylotu. Opłata jest jednak pobierana i nie podlega zwrotowi — decyzja należy do podróżnego.",
    },
    {
      h: "K-ETA nie określa długości pobytu",
      p: `Zezwolenie umożliwia jedynie wejście na pokład samolotu. Długość pobytu wynika z zasad ruchu bezwizowego dla danego obywatelstwa (zwykle ${STAY_RANGE}; dla polskich paszportów ${STAY_PL}); o wjeździe decyduje straż graniczna.`,
    },
    {
      h: "Wiarygodne są wyłącznie kanały oficjalne",
      p: `Wniosek składa się wyłącznie na ${F.officialHost} oraz w oficjalnej aplikacji. Opłata rządowa wynosi ${F.fee}. Strony żądające znacznie wyższych kwot są pośrednikami.`,
    },
  ],
  eligibility: {
    h2: "Co należy zrobić teraz",
    lead: "Odpowiedź zależy od paszportu i daty wjazdu. Zwolnienie było już przedłużane więcej niż jeden raz. Ambasada Republiki Korei opublikowała listę państw zwolnionych i Polska się na niej znajduje; ostatecznym potwierdzeniem jest komunikat wyświetlany po zeskanowaniu paszportu w oficjalnym wniosku (na stronie lub w aplikacji).",
    th: ["Sytuacja", "Czy K-ETA jest potrzebna?", "Co zrobić", "Koszt"],
    rows: [
      [
        `Polski paszport, wjazd do ${EXEMPT_UNTIL}`,
        "Nie",
        "Można podróżować. Kto chce uniknąć wypełniania karty przylotu, może złożyć wniosek dobrowolnie",
        "0 bez wniosku",
      ],
      [
        `Wjazd od ${REQUIRED_FROM}`,
        "Prawdopodobnie tak",
        `Krótko przed wyjazdem sprawdzić na ${F.officialHost}, czy zwolnienie przedłużono, a jeśli nie — złożyć wniosek z wyprzedzeniem`,
        F.fee,
      ],
      [
        "Państwo objęte ruchem bezwizowym, ale niezwolnione z K-ETA",
        "Tak",
        `Wniosek na ${F.officialHost}`,
        F.fee,
      ],
      ["Paszport bez prawa do ruchu bezwizowego", "Nie dotyczy", "Potrzebna jest wiza, a nie K-ETA", "zależnie od wizy"],
    ],
    note: `Listę 22 zwolnionych państw i regionów opublikowała ambasada Republiki Korei; obejmuje ona Polskę. Często przytaczana liczba 67 oznacza natomiast, według oficjalnych FAQ, państwa i regiony objęte ruchem bezwizowym, do których stosuje się K-ETA, a nie państwa zwolnione. Oficjalny komunikat o przedłużeniu nie wymienia państw: osoby zwolnione widzą komunikat w oknie po zeskanowaniu strony paszportu z danymi we wniosku na ${F.officialHost}. Stan na ${CHECKED}.`,
  },
  steps: {
    h2: "Procedura — gdy wniosek jest wymagany",
    items: [
      {
        h: "Najpierw sprawdzić, czy przysługuje zwolnienie",
        p: `Zwolnienie obowiązuje do ${EXEMPT_UNTIL}. Po rozpoczęciu wniosku na ${F.officialHost} lub w oficjalnej aplikacji i zeskanowaniu strony paszportu z danymi wyświetla się komunikat informujący, czy dana osoba jest zwolniona.`,
      },
      {
        h: "Korzystać ze strony oficjalnej lub oficjalnej aplikacji",
        p: `Wiarygodne są wyłącznie ${F.officialHost} i oficjalna aplikacja. Opłata rządowa wynosi ${F.fee}; wyższe ceny obejmują wynagrodzenie za wypełnienie formularza.`,
      },
      {
        h: "Załączyć zdjęcie i uiścić opłatę",
        p: "Należy wprowadzić dane paszportu, zdjęcie twarzy i informacje o podróży, a następnie zapłacić kartą. Wszystkie pola muszą dokładnie odpowiadać danym w paszporcie.",
      },
      {
        h: "Wyruszyć dopiero po otrzymaniu decyzji",
        p: `Rozpatrzenie trwa zwykle do ${DECISION}, bez gwarancji. Nie należy składać wniosku w dniu wylotu; ponadto zezwolenie nie gwarantuje wjazdu.`,
      },
    ],
    cta: `Przejdź do ${F.officialHost}`,
  },
  rules: {
    h2: "Co jest dozwolone, a co nie",
    allowedH: "Dozwolone",
    allowed: [
      "Turystyka oraz odwiedziny u rodziny i znajomych",
      "Krótkie wyjazdy służbowe, np. spotkania i konferencje",
      "Wielokrotny wjazd w okresie ważności",
      "Dobrowolny wniosek, aby nie wypełniać karty przylotu",
    ],
    deniedH: "Niedozwolone",
    denied: [
      "Podejmowanie pracy zarobkowej w Korei Południowej",
      "Pozostawanie dłużej, niż pozwalają zasady ruchu bezwizowego",
      "Korzystanie z K-ETA zamiast wizy (bez prawa do ruchu bezwizowego wiza nadal jest wymagana)",
      "Składanie wniosku przez nieoficjalne strony w przekonaniu, że będzie szybciej",
    ],
  },
  border: {
    h2: "Po przylocie",
    p: "Podróżuje się z tym samym paszportem, który podano we wniosku: zezwolenie jest z nim powiązane elektronicznie i nie trzeba niczego drukować. Długość pobytu wynika z zasad ruchu bezwizowego; decyzję podejmuje straż graniczna, a zatwierdzona K-ETA nie gwarantuje wjazdu. Posiadacze K-ETA nie wypełniają karty przylotu; osoby bez K-ETA, w tym obywatele państw zwolnionych, wypełniają ją (również w formie elektronicznej). Z tego powodu część podróżnych składa wniosek także w okresie zwolnienia.",
  },
  faq: {
    h2: "Najczęściej zadawane pytania",
    items: [
      {
        q: "Czy z polskim paszportem K-ETA jest teraz potrzebna?",
        a: `Nie. Obowiązek jest zawieszony dla Polski i innych państw do ${EXEMPT_UNTIL}. Do tego czasu podróżuje się bez wniosku. Polska znajduje się na liście państw zwolnionych opublikowanej przez ambasadę Republiki Korei; ostatecznym potwierdzeniem jest komunikat wyświetlany po zeskanowaniu paszportu w oficjalnym wniosku na ${F.officialHost}.`,
      },
      {
        q: `Co nastąpi po ${EXEMPT_UNTIL}?`,
        a: `Jeżeli zwolnienie nie zostanie ponownie przedłużone, od ${REQUIRED_FROM} obowiązek złożenia wniosku zostanie przywrócony. Zwolnienie było już kilkakrotnie przedłużane, więc rozstrzygnięcie nie jest pewne. Osoby, których podróż przypada na przełom tych dat, powinny sprawdzić to z odpowiednim wyprzedzeniem.`,
      },
      {
        q: "Dlaczego niektórzy składają wniosek mimo zwolnienia?",
        a: "Ponieważ posiadacz K-ETA nie musi wypełniać karty przylotu. Opłata jest jednak pobierana — to jedyny czynnik, który należy rozważyć.",
      },
      {
        q: "Ile kosztuje K-ETA?",
        a: `Opłata rządowa wynosi ${F.fee} (${USD_APPROX}) i uiszcza się ją kartą we wniosku. Znacznie wyższe ceny pochodzą od pośredników.`,
      },
      {
        q: "Jak długo jest ważna?",
        a: `${F.validYears} lata od wydania albo do upływu ważności paszportu, jeśli nastąpi on wcześniej. W tym okresie dozwolony jest wielokrotny wjazd.`,
      },
      {
        q: "Jak długo można przebywać w Korei?",
        a: `Nie określa tego K-ETA, lecz zasady ruchu bezwizowego dla danego obywatelstwa (zwykle ${STAY_RANGE}; dla polskich paszportów strona oficjalna podaje ${STAY_PL}). Faktyczną długość pobytu ustala straż graniczna.`,
      },
      {
        q: "Czy K-ETA jest wizą?",
        a: "Nie. Jest to uprzednie zezwolenie dla osób, które i tak mogą wjechać bez wizy. Bez prawa do ruchu bezwizowego potrzebna jest wiza.",
      },
    ],
  },
  cta: {
    h2: "Prosimy sprawdzić swoją sytuację na stronie oficjalnej",
    p: `Wiarygodne są wyłącznie ${F.officialHost} i oficjalna aplikacja. Niniejszy przewodnik jest niezależny i nie przyjmuje wniosków.`,
    button: `Otwórz ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Niezależny przewodnik. Brak powiązań z rządem Korei Południowej, urzędem imigracyjnym oraz ${F.officialHost}. Nie przyjmujemy wniosków — wniosek składa się wyłącznie za pośrednictwem kanałów oficjalnych.`,
  },
  ui: {
    updated: "Stan na",
    backToTop: "Do góry",
    languages: "Język",
    articles: "Inne tematy",
    readMore: "Czytaj dalej",
    updatedLabel: "19 grudnia 2026",
  },
  pages: [
    {
      slug: "koszt-keta",
      title: "Ile kosztuje K-ETA — i czy trzeba za nią płacić?",
      description:
        "Oficjalna opłata, czy trzeba płacić w okresie zwolnienia i dlaczego niektóre strony żądają znacznie wyższych kwot.",
      blocks: [
        { h2: "Przed opłatą: czy wniosek jest w ogóle potrzebny?" },
        {
          p: `Polskie paszporty są obecnie zwolnione z K-ETA (do ${EXEMPT_UNTIL}). W większości przypadków nie trzeba więc ani składać wniosku, ani płacić. Warto najpierw wyjaśnić tę kwestię, a dopiero potem zajmować się opłatą.`,
        },
        { h2: "Oficjalna opłata — gdy wniosek jest wymagany" },
        {
          p: `Jeżeli wniosek jest wymagany, opłata wynosi ${F.fee} (${USD_APPROX}). Jest to kwota uiszczana na rzecz władz koreańskich. Nie ma innych obowiązkowych kosztów.`,
        },
        { h2: "Skąd w internecie wyższe ceny" },
        {
          p: `Strony żądające kwot znacznie wyższych niż ${F.fee} to zazwyczaj pośrednicy, którzy pobierają opłatę za wypełnienie formularza. Nie przyspiesza to rozpatrzenia ani nie zwiększa szans na zatwierdzenie.`,
        },
        {
          ul: [
            `Strona oficjalna: ${F.officialHost}`,
            "Oficjalnie nie istnieje płatna procedura przyspieszona",
            "Osoba zwolniona, która mimo to złoży wniosek, ponosi opłatę; według oficjalnego komunikatu korzyścią jest brak obowiązku wypełniania karty przylotu",
          ],
        },
        {
          note: "Najkosztowniejszym błędem nie jest wybór niewłaściwego dostawcy, lecz zapłata bez takiego obowiązku. Najpierw należy sprawdzić, a dopiero potem płacić.",
        },
      ],
    },
    {
      slug: "dokumenty-keta",
      title: "Co jest potrzebne do wniosku o K-ETA",
      description: "Dane faktycznie wymagane we wniosku oraz wymagania dotyczące zdjęcia.",
      blocks: [
        { h2: "Co należy przygotować" },
        {
          ul: [
            "Ważny paszport (podaje się numer i datę ważności)",
            "Cyfrowe zdjęcie twarzy (do załączenia we wniosku)",
            "Adres e-mail, do którego jest dostęp",
            "Miejsce zakwaterowania w Korei (nazwa i adres)",
            "Środek płatności (karta kredytowa)",
          ],
        },
        { h2: "Wymagania dotyczące zdjęcia" },
        {
          p: "Zdjęcie powinno być aktualne, wykonane na wprost i na jednolitym tle. Według oficjalnych FAQ: kolorowe, w formacie JPG, nie większe niż 20 MB, bez kapelusza, szalika i okularów przeciwsłonecznych, twarz na wprost (ok. 75 % kadru), oczy otwarte i skierowane w obiektyw. Najbezpieczniejszym rozwiązaniem jest biała ściana i równomierne oświetlenie.",
        },
        { h2: "Gdy zakwaterowanie nie jest jeszcze ustalone" },
        {
          p: "Należy podać planowane miejsce zakwaterowania. Późniejsza zmiana nie unieważnia wydanej już K-ETA. Ważne jest, aby nie pozostawiać pola pustego i nie wpisywać zmyślonego adresu.",
        },
        {
          note: "Imię i nazwisko należy wpisać dokładnie tak, jak w paszporcie. W razie rozbieżności linia lotnicza może nie odnaleźć zezwolenia podczas odprawy.",
        },
      ],
    },
    {
      slug: "czas-rozpatrzenia-keta",
      title: "Ile trwa rozpatrzenie wniosku o K-ETA?",
      description: `Co w praktyce oznacza „zwykle w ciągu ${DECISION}”, co wydłuża rozpatrzenie i dlaczego nie istnieje opcja przyspieszona.`,
      blocks: [
        { h2: "Informacja oficjalna" },
        {
          p: `Według informacji oficjalnych decyzja zapada zwykle w ciągu ${DECISION}. Jest to orientacyjny termin, a nie zobowiązanie. W okresach wzmożonego ruchu może to potrwać dłużej.`,
        },
        { h2: "Co wydłuża rozpatrzenie" },
        {
          ul: [
            "Dane niezgodne z paszportem",
            "Niezgodne z wymaganiami zdjęcie, które trzeba załączyć ponownie",
            "Wcześniejsza odmowa wjazdu na granicy lub przekroczenie dozwolonego okresu pobytu",
            "Duża liczba wniosków przed okresami świątecznymi",
          ],
        },
        { h2: "Nie istnieje płatna procedura przyspieszona" },
        {
          p: "Urząd nie oferuje przyspieszonego rozpatrzenia. Podmioty, które je reklamują, mogą co najwyżej szybciej wypełnić formularz, ale nie zmieniają kolejności rozpatrywania wniosków.",
        },
        {
          note: "Nie należy składać wniosku w przeddzień wylotu. Właściwy moment to chwila, w której podróż jest już ustalona.",
        },
      ],
    },
    {
      slug: "waznosc-keta",
      title: "Ważność K-ETA i co się dzieje po wymianie paszportu",
      description:
        "Jak długo można korzystać z wydanej K-ETA, dlaczego nowy paszport powoduje utratę jej ważności i czym ważność różni się od długości pobytu.",
      blocks: [
        { h2: "Okres ważności" },
        {
          p: `K-ETA można wykorzystywać przez ${F.validYears} lata od wydania; w tym okresie dozwolony jest wielokrotny wjazd. Jeżeli paszport traci ważność wcześniej, K-ETA wygasa wraz z nim.`,
        },
        { h2: "Nowy paszport — nowa K-ETA" },
        {
          p: "Zezwolenie jest powiązane z numerem paszportu. Po wymianie, utracie lub wydaniu nowego paszportu dotychczasowa K-ETA nie może być dalej używana i trzeba złożyć nowy wniosek z nowym paszportem. Jest to kwestia, którą łatwo przeoczyć.",
        },
        { h2: "Ważność to nie długość pobytu" },
        {
          p: `Te dwie kwestie są często mylone. ${F.validYears} lata oznaczają, jak długo można korzystać z zezwolenia, a nie jak długo można przebywać w Korei przy każdym wjeździe. To drugie wynika z zasad ruchu bezwizowego i wynosi zwykle ${STAY_RANGE}.`,
        },
        {
          note: "Faktycznie przyznaną liczbę dni ustala straż graniczna po przylocie.",
        },
      ],
    },
    {
      slug: "status-keta",
      title: "Sprawdzanie statusu K-ETA — gdy e-mail nie dociera",
      description:
        "Jak sprawdzić status wniosku i gdzie w żadnym wypadku nie należy wpisywać numeru paszportu.",
      blocks: [
        { h2: "Decyzja przychodzi pocztą elektroniczną" },
        {
          p: "Po zakończeniu rozpatrzenia wysyłane jest powiadomienie. K-ETA jest powiązana elektronicznie z paszportem i nie trzeba jej drukować. Zrzut ekranu może jednak okazać się przydatny.",
        },
        { h2: "Gdy e-mail nie dociera" },
        {
          ul: [
            "Najpierw sprawdzić foldery ze spamem i ofertami",
            "Upewnić się, że podany adres nie zawiera literówek",
            `Sprawdzić status za pomocą numeru wniosku na ${F.officialHost}`,
          ],
        },
        { h2: "Numer paszportu podaje się wyłącznie na stronie oficjalnej" },
        {
          p: `Jedynym miejscem, w którym należy wpisywać numer paszportu, jest ${F.officialHost}. Podmioty oferujące płatne „sprawdzenie statusu” są zbędne, a przy okazji otrzymują dane paszportowe.`,
        },
        {
          note: "Podczas odprawy linia lotnicza sprawdza status bezpośrednio w systemie koreańskim. Brak wydruku nie powoduje więc żadnych niedogodności.",
        },
      ],
    },
    {
      slug: "pytania-keta",
      title: "K-ETA: najczęściej zadawane pytania",
      description: "Krótkie odpowiedzi na najczęstsze pytania osób podróżujących z polskim paszportem.",
      checked: CHECKED,
      blocks: [
        { h2: "Czy K-ETA jest teraz potrzebna, czy nie?" },
        {
          p: `Polska jest obecnie zwolniona z K-ETA do ${EXEMPT_UNTIL} na podstawie przedłużenia ogłoszonego 23 listopada 2026; zwolnienie było już wcześniej przedłużane. Polska znajduje się na liście państw zwolnionych opublikowanej przez ambasadę Republiki Korei; ostatecznym potwierdzeniem jest komunikat wyświetlany po zeskanowaniu paszportu w oficjalnym wniosku. Jeżeli zwolnienie nie zostanie ponownie przedłużone, K-ETA będzie wymagana od ${REQUIRED_FROM}.`,
        },
        {
          source: {
            label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
            url: F.exemptionExtensionNoticeUrl,
          },
        },
        {
          source: {
            label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
            url: F.exemptionListUrl,
          },
        },
        { h2: "Co, jeśli mimo zwolnienia złożę wniosek?" },
        {
          p: "Jest to dobrowolne i nie wiąże się z negatywnymi skutkami. Opłata jest pobierana i nie podlega zwrotowi; według oficjalnego komunikatu korzyścią jest brak obowiązku składania karty przylotu. Wydane już K-ETA pozostają ważne do upływu terminu ważności.",
        },
        { h2: "Czy K-ETA jest wizą?" },
        {
          p: "Nie. Jest to uprzednie zezwolenie elektroniczne. Również przy posiadaniu zezwolenia o wjeździe decyduje straż graniczna.",
        },
        { h2: "Jak długo można przebywać w Korei?" },
        {
          p: `Decydują o tym zasady ruchu bezwizowego, zwykle ${STAY_RANGE}; dla polskich paszportów strona oficjalna podaje ${STAY_PL}. Sama K-ETA nie określa tego okresu.`,
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Czy K-ETA jest potrzebna przy przesiadce?" },
        {
          p: "Jeżeli podróżny nie wjeżdża do kraju i nie opuszcza strefy tranzytowej, zasadniczo nie. Opuszczenie lotniska oznacza wjazd, a więc obowiązują warunki wjazdu.",
        },
        { h2: "Czy można pracować?" },
        {
          p: "Nie. Dozwolone są turystyka, odwiedziny i krótkie wyjazdy służbowe, ale nie praca zarobkowa.",
        },
      ],
    },
    {
      slug: "o-nas",
      title: "O nas i informacje o serwisie",
      description: "Kto prowadzi ten niezależny przewodnik po południowokoreańskiej K-ETA.",
      blocks: [
        { h2: "Operator" },
        {
          p: "Jest to niezależny przewodnik po elektronicznym zezwoleniu na podróż do Korei Południowej (K-ETA). Nie jesteśmy instytucją publiczną i nie mamy żadnych powiązań z rządem Korei Południowej ani z urzędem imigracyjnym. Operator: MediaX Co., Ltd. (Japonia). Kontakt: webmaster@mediax.biz",
        },
        { h2: "Czego nie robimy" },
        {
          ul: [
            "Nie przyjmujemy wniosków.",
            "Nie pobieramy opłat za wnioski.",
            "Nie udzielamy porad prawnych ani imigracyjnych.",
          ],
        },
        { h2: "O rzetelności informacji" },
        {
          p: "Wszystkie informacje opierają się na oficjalnych publikacjach według stanu na wskazany dzień. Przepisy się zmieniają; rozstrzygające są zawsze informacje na stronie oficjalnej. Zgłoszenia błędów są mile widziane i zostaną uwzględnione.",
        },
      ],
    },
    {
      slug: "prywatnosc",
      title: "Polityka prywatności",
      description: "Jakie dane przetwarza ten serwis, w jakim celu i jakie prawa przysługują użytkownikom.",
      blocks: [
        { h2: "Informacje ogólne" },
        {
          p: "Serwis składa się ze statycznych stron informacyjnych. Nie przewiduje rejestracji, sprzedaży ani zbierania danych paszportowych. Dane osobowe są przetwarzane wyłącznie w zakresie niezbędnym z technicznego punktu widzenia.",
        },
        { h2: "Logi serwera" },
        {
          p: "Serwis jest udostępniany za pośrednictwem Cloudflare Pages. Podczas odwiedzin rejestrowane są adres IP, data i godzina, żądany adres oraz dane przeglądarki — w celu zapewnienia stabilnego działania i ochrony przed atakami.",
        },
        { h2: "Pliki cookie i statystyki" },
        {
          p: "Nie stosujemy reklamowych plików cookie ani skryptów śledzących podmiotów trzecich. Jeżeli w przyszłości zostanie wprowadzony pomiar odwiedzin, zostanie on wcześniej opisany w tej sekcji.",
        },
        { h2: "Linki zewnętrzne" },
        {
          p: "Strony zawierają odnośniki do serwisów oficjalnych, w których obowiązują ich własne polityki prywatności.",
        },
        { h2: "Kontakt" },
        { p: "W sprawach dotyczących prywatności: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "regulamin",
      title: "Regulamin korzystania z serwisu",
      description: "Warunki, na jakich można korzystać z informacji zamieszczonych w serwisie.",
      blocks: [
        { h2: "Cel" },
        {
          p: "Treści mają charakter ogólnych informacji o południowokoreańskiej K-ETA. Nie stanowią porady prawnej ani imigracyjnej i nie tworzą żadnego stosunku zlecenia.",
        },
        { h2: "Brak obsługi wniosków" },
        {
          p: "Nie jesteśmy ani pośrednikiem, ani instytucją publiczną. Wnioski składa się wyłącznie za pośrednictwem kanałów oficjalnych; nie przyjmujemy formularzy, opłat ani danych paszportowych.",
        },
        { h2: "Odpowiedzialność" },
        {
          p: "Dokładamy starań, aby informacje były aktualne i poprawne, nie możemy jednak zagwarantować ich kompletności i bezbłędności. Za szkody wynikłe z korzystania z serwisu odpowiadamy wyłącznie w przypadku winy umyślnej lub rażącego niedbalstwa.",
        },
        { h2: "Prawa autorskie" },
        {
          p: "Teksty i grafika są chronione prawem autorskim. Powielanie w całości bez zgody jest niedozwolone; krótkie cytaty z podaniem źródła i linkiem są mile widziane.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "zwolnienie-keta-2027",
      title: `Zwolnienie z K-ETA przedłużone do ${EXEMPT_UNTIL} — co powinni wiedzieć podróżni z Polski`,
      description:
        "Skąd wzięło się zwolnienie, do kiedy obowiązuje i jak postąpić, gdy podróż przypada na przełom terminu.",
      checked: CHECKED,
      blocks: [
        {
          p: `Korea Południowa zawiesiła obowiązek uzyskania K-ETA dla części państw, w tym dla Polski. Oficjalnym komunikatem z 23 listopada 2026 zawieszenie przedłużono o kolejny rok, od 1 stycznia 2027 do ${EXEMPT_UNTIL} (czasu koreańskiego). W tym okresie posiadacze polskich paszportów wchodzą na pokład samolotu bez K-ETA.`,
        },
        {
          source: {
            label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
            url: F.exemptionExtensionNoticeUrl,
          },
        },
        { h2: "Dlaczego istnieje zwolnienie" },
        {
          p: "Wprowadzono je, aby przyciągnąć więcej odwiedzających, i od tego czasu przedłużano je więcej niż jeden raz. Jest to więc rozwiązanie tymczasowe — sam system nie został zniesiony.",
        },
        { h2: "Polska jest na liście państw zwolnionych" },
        {
          p: "Komunikat o przedłużeniu dotyczy państw i regionów obecnie zwolnionych, ale ich nie wymienia. Listę 22 zwolnionych państw i regionów opublikowała ambasada Republiki Korei; obejmuje ona Polskę. Często przytaczana liczba 67 oznacza państwa i regiony objęte ruchem bezwizowym, do których stosuje się K-ETA, a nie państwa zwolnione. Ostatecznym potwierdzeniem pozostaje komunikat wyświetlany na k-eta.go.kr po zeskanowaniu strony paszportu z danymi.",
        },
        {
          source: {
            label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
            url: F.exemptionListUrl,
          },
        },
        { h2: "Uwaga przy podróżach na przełomie terminu" },
        {
          ul: [
            `Wjazd do ${EXEMPT_UNTIL}: obecnie K-ETA nie jest potrzebna`,
            `Wjazd od ${REQUIRED_FROM}: o ile zwolnienie nie zostanie ponownie przedłużone, wniosek znów będzie obowiązkowy`,
            "Podróż na przełomie terminu: liczą się przepisy obowiązujące w dniu wjazdu, a nie w dniu rezerwacji",
          ],
        },
        {
          note: `Zwolnienie i jego termin mogą się jeszcze zmienić. Nie należy polegać na starszych wpisach na blogach — przed wyjazdem warto sprawdzić informacje na ${F.officialHost}.`,
        },
        { h2: "Jeśli mimo zwolnienia chce się złożyć wniosek" },
        {
          p: `Jest to możliwe. Korzyścią jest to, że po przylocie nie trzeba wypełniać karty przylotu; opłata w wysokości ${F.fee} jest jednak pobierana i nie podlega zwrotowi. Wydane już K-ETA pozostają ważne do upływu terminu ważności. Rozwiązanie to może być korzystne dla osób, które chcą oszczędzić sobie jednego kroku na lotnisku; w innych przypadkach nie ma powodu, aby z niego korzystać.`,
        },
      ],
    },
    {
      slug: "jak-zlozyc-wniosek-keta",
      title: "Jak złożyć wniosek o K-ETA: procedura i typowe błędy",
      description: `Kanały oficjalne, opłata ${F.fee}, czas rozpatrzenia i błędy, które rzeczywiście blokują wnioski.`,
      blocks: [
        {
          p: `Gdy wniosek jest wymagany, składa się go wyłącznie na ${F.officialHost} lub w oficjalnej aplikacji. Opłata rządowa wynosi ${F.fee} (${USD_APPROX}), a decyzja zapada zwykle w ciągu ${DECISION}.`,
        },
        { h2: "Co warto mieć pod ręką" },
        {
          ul: [
            "Ważny paszport",
            "Zdjęcie twarzy spełniające wymagania",
            "Miejsce zakwaterowania i orientacyjne daty podróży",
            "Kartę kredytową do płatności online",
          ],
        },
        { h2: "Typowe błędy" },
        {
          ul: [
            "Imię i nazwisko zapisane inaczej niż w paszporcie",
            "Zdjęcie niespełniające wymagań, które zostaje odrzucone",
            "Pomylenie strony pośrednika ze stroną oficjalną i zapłata opłaty serwisowej",
            "Złożenie wniosku dopiero dzień lub dwa przed wylotem: w razie ręcznej weryfikacji czasu jest bardzo mało",
          ],
        },
        {
          note: `Oficjalny adres to ${F.officialHost}. W wynikach wyszukiwania reklamy pośredników często pojawiają się wyżej — przed wpisaniem danych osobowych należy sprawdzić adres strony.`,
        },
        { h2: "Po zatwierdzeniu" },
        {
          p: "Zezwolenie jest powiązane elektronicznie z paszportem i nie trzeba go drukować. Podróżuje się z tym samym paszportem; po wymianie paszportu potrzebny jest nowy wniosek.",
        },
      ],
    },
    {
      slug: "dlugosc-pobytu-korea",
      title: "Jak długo można przebywać w Korei Południowej — nie decyduje o tym K-ETA",
      description:
        "Długość pobytu wynika z zasad ruchu bezwizowego, a nie z K-ETA. Jak te elementy się ze sobą łączą i dlaczego to rozróżnienie jest ważne.",
      blocks: [
        {
          p: "Wiele zestawień podaje „z K-ETA 90 dni”. W ten sposób myli się dwie różne rzeczy. K-ETA jest uprzednim zezwoleniem na wejście na pokład; długość pobytu wynika z zasad ruchu bezwizowego obowiązujących dla danego obywatelstwa.",
        },
        { h2: "Różnica" },
        {
          ul: [
            `Ważność K-ETA: ${F.validYears} lata, wielokrotny wjazd`,
            `Dozwolona długość każdego pobytu: zgodnie z zasadami ruchu bezwizowego, zwykle ${STAY_RANGE}; dla polskich paszportów strona oficjalna podaje ${STAY_PL}`,
            "Faktycznie przyznany okres pobytu: ustala go straż graniczna po przylocie",
          ],
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Dlaczego należy je rozróżniać" },
        {
          p: "Ponieważ zasady ruchu bezwizowego są ustalane i zmieniane między poszczególnymi państwami. Kto planuje długą podróż, bo „ktoś mógł zostać 90 dni”, robi to na własne ryzyko. Przed rezerwacją należy sprawdzić, jakie zasady obowiązują dla własnego paszportu.",
        },
        {
          note: "Zatwierdzona K-ETA nie gwarantuje wjazdu. Po przylocie mogą zostać sprawdzone bilet powrotny, zakwaterowanie i cel podróży.",
        },
      ],
    },
  ],
};
