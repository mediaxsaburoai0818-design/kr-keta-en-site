import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Română – pagini practice după sosire (traducere din data/pages-practical.ts după modelul de-practical.ts / cs-practical.ts / pt-practical.ts, 2026-12-19).
 * Cititori: titulari de pașaport românesc. Registru: formal, impersonal / „dumneavoastră”, ca în recomandările de călătorie ale MAE.
 * ⚠️ România NU se află pe lista scutirii temporare (22 de țări/regiuni, valabilă până la EXEMPT_UNTIL) → K-ETA obligatorie
 *    (cu excepția scutirii pe criteriu de vârstă sau a intrării cu viză). Titularii unei K-ETA valabile nu completează cardul de sosire.
 *    România se află pe lista celor 42 de țări pentru e-gate.
 * ⚠️ Cifrele doar prin F. Faptele nu se modifică – doar limba.
 * ⚠️ Nicio afirmație despre recunoașterea permisului de conducere românesc, acorduri româno-coreene de asigurări de sănătate sau recomandările MAE român.
 * ⚠️ 1345 și 1330: limba română nu este disponibilă → se recomandă limba engleză.
 * Fapte și surse: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Forme localizate. ⚠️ Valorile corespund FACTS (nu se introduc alte date). */
const EXEMPT_UNTIL = "31 decembrie 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 martie 2026"; // = F.egateSince
const POWERBANK_SINCE = "20 aprilie 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 litru"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03%"; // = F.bacLimit

const CHECKED = "12 octombrie 2026";
/** Pagină adăugată la 2026-11-15 (aeroporturi-coreea), verificată în sursele oficiale la această dată */
const CHECKED_NEW = "15 noiembrie 2026";
/** Pagină care menționează data de încheiere a scutirii, verificată la 2026-12-19 */
const CHECKED_EXEMPT = "19 decembrie 2026";
const ADDED = "2026-12-19";

export const roPractical: PracticalPack = {
  ui: { faq: "Întrebări frecvente", source: "Sursă", related: "Alte subiecte" },
  articles: [
    {
      slug: "sosirea-in-coreea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Sosirea în Coreea: ghid practic pentru titularii K-ETA și călătorii scutiți",
      description:
        "K-ETA permite îmbarcarea. Ce urmează – cardul de sosire, e-gate, bani, rambursarea taxelor, transport, sănătate, urgențe – verificat în surse oficiale.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["card-de-sosire-si-e-gates", "scutire-keta-2027", "durata-sederii-coreea"],
      blocks: [
        {
          p: `K-ETA – sau scutirea temporară care se aplică până la ${EXEMPT_UNTIL} pentru mai multe cetățenii, dar nu și pentru cea română – răspunde unei singure întrebări: dacă vă puteți îmbarca într-un zbor spre Coreea fără viză. Cu pașaport românesc, K-ETA este necesară înainte de îmbarcare, cu excepția persoanelor care în ziua intrării au 17 ani sau mai puțin ori 65 de ani sau mai mult și a celor care călătoresc cu viză. Nici K-ETA, nici scutirea nu arată însă ce se întâmplă în aeroport, ce puteți aduce cu dumneavoastră, cum plătiți, cum vă deplasați în țară sau ce faceți dacă ceva nu merge bine. Acestor aspecte le sunt dedicate paginile de mai jos. Fiecare a fost verificată la autoritatea coreeană competentă și trimite la aceasta.`,
        },
        { h2: "La frontieră" },
        { links: ["card-de-sosire-si-e-gates", "control-la-frontiera-sosire", "carantina-alimente", "limite-vamale-coreea", "scutire-keta-2027", "medicamente-in-calatorie", "calatorii-cu-copii", "pasaport-si-date"] },
        { h2: "Bani" },
        { links: ["bani-si-bacsis-coreea", "rambursare-taxe-coreea"] },
        { h2: "Transport și comunicații" },
        { links: ["aeroporturi-coreea", "transport-si-t-money", "condus-in-coreea", "telefon-si-cartela-sim", "prize-si-tensiune", "sarbatori-coreea"] },
        { h2: "Sănătate și siguranță" },
        { links: ["asistenta-medicala-coreea", "numere-urgenta-coreea", "fumat-vape-alcool"] },
        { h2: "Zborul de întoarcere" },
        { links: ["lichide-si-baterii-externe", "iesire-si-reintrare", "durata-sederii-coreea"] },
        {
          note: "Un subiect căruia nu îi dedicăm o pagină separată: valabilitatea pașaportului. Legislația coreeană impune un pașaport valabil; nu am găsit o perioadă minimă oficială de valabilitate rămasă pentru intrarea fără viză. Companiile aeriene și țările de tranzit pot aplica propriile reguli, de aceea vă recomandăm să le verificați la acestea.",
        },
      ],
    },
    {
      slug: "aeroporturi-coreea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Principalele aeroporturi internaționale din Coreea: Incheon, Gimpo, Gimhae și Jeju",
      description:
        "Verificați terminalul din Incheon pe biletul electronic, calculați 1–2 ore pentru formalitățile de intrare înainte de a rezerva o legătură și folosiți numai stațiile oficiale de taxi.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["sosirea-in-coreea", "card-de-sosire-si-e-gates", "tranzit-prin-coreea", "transport-si-t-money"],
      blocks: [
        {
          p: "Majoritatea vizitatorilor internaționali sosesc pe Incheon International Airport, administrat de Incheon International Airport Corporation. Aeroporturile Gimpo, Gimhae (Busan) și Jeju sunt administrate de Korea Airports Corporation.",
        },
        { h2: "Incheon: două terminale" },
        {
          ul: [
            "Terminalul 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminalul 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Pentru Terminalul 2 sunt indicate, printre altele, Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan și Delta Air Lines",
            "Pentru Terminalul 1 sunt indicate, printre altele, Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines și alte companii aeriene străine",
            "Informații: 1577-2600 (7:00–22:00, tot anul)",
          ],
        },
        {
          note: "Potrivit aeroportului Incheon, terminalul efectiv poate fi diferit din cauza zborurilor în regim de partajare de cod (code-share) și a altor înțelegeri între companiile aeriene. Terminalul trebuie verificat pe biletul electronic.",
        },
        { h2: "Sosirea la Incheon" },
        {
          ul: [
            "Pasagerii care sosesc la Concourse (clădirea satelit) continuă spre terminal cu trenul-navetă (în funcțiune 24 de ore din 24)",
            "Urmează controlul la frontieră. Potrivit indicațiilor aeroportului Incheon, cardul de sosire îl completează doar străinii neînregistrați; ghidul K-ETA precizează că titularii K-ETA nu trebuie să îl prezinte. Cu pașaport românesc și o K-ETA valabilă, cardul de sosire nu este, așadar, necesar; persoanele scutite de K-ETA pe criteriu de vârstă sau care intră cu viză completează cardul",
            "După controlul la frontieră se coboară cu scara rulantă la parter, la zona de preluare a bagajelor",
          ],
        },
        { h2: "De la Incheon în oraș" },
        {
          ul: [
            "Aeroportul Incheon recomandă să calculați, după aterizare, 1–2 ore pentru formalitățile de intrare atunci când rezervați transportul public",
            "Stațiile Airport Railroad (AREX) se află în Transportation Center, la nivelul -1 al fiecărui terminal. Potrivit hărții liniei, drumul de la Terminalul 1 la aeroportul Gimpo durează aproximativ 44 de minute; la Gimpo se poate face legătura cu liniile de metrou 5 și 9, Gimpo Goldline și Seohae Line",
            "AREX leagă și cele două terminale: aproximativ 6 minute, 1050 de woni – călătoria este cu plată",
            "Biletele de autobuz se vând în Terminalul 1 în interior, la ieșirile 4 și 9, și în exterior, la ieșirile 4, 6, 7, 8, 11 și 13",
            "Taxi: aeroportul Incheon avertizează asupra racolării ilegale de clienți și a tarifelor umflate practicate de microbuze (call-van) care se dau drept taxiuri și recomandă folosirea stațiilor oficiale de taxi",
            "Expedierea bagajelor (T-Luggage): ghișeul din fața ghișeelor de check-in B, la nivelul 3 al Terminalului 1, și din fața ghișeelor de check-in H, la nivelul 3 al Terminalului 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seul)" },
        {
          p: "Gimpo International Airport se află la adresa 112 Haneul-gil, Gangseo-gu, Seul, și are terminale separate pentru zborurile interne și internaționale. Stația Gimpo Airport face legătura între Airport Railroad și liniile de metrou 5 și 9, Gimpo Goldline și Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Gimhae International Airport se află în Gangseo-gu, Busan. Noul terminal internațional a fost deschis în octombrie 2007 și extins în iulie 2017. Autobuzul limuzină spre Seomyeon și Bujeon pleacă de la ambele terminale, internațional și intern, din stația 3 de la parter.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport se află la adresa 2 Gonghang-ro, Jeju-si, Jeju-do. Autobuzul limuzină 600 oprește în fața porții 5",
            `Din 1 septembrie 2022, călătorii din țările cărora li se aplică K-ETA trebuie să obțină K-ETA înainte de a se îmbarca într-un avion sau pe o navă spre Jeju din străinătate, dacă nu beneficiază de o scutire – la fel ca în restul Coreei. Cu pașaport românesc, K-ETA este necesară: România nu se află pe lista scutirii temporare (valabilă până la ${EXEMPT_UNTIL} pentru alte cetățenii)`,
            "Pentru Jeju există, în plus, un regim special fără viză pentru turism și tranzit cu zbor internațional direct sau navă, cu o ședere de 30 de zile limitată la insulă. Unele cetățenii sunt excluse; lista este publicată de Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Înregistrarea pentru e-gate în ziua sosirii – posibilă și pentru călătorii cu pașaport românesc – este descrisă pe pagina dedicată cardului de sosire și e-gate.",
        },
      ],
      faq: [
        { q: "La ce terminal din Incheon voi ajunge?", a: "Depinde de compania aeriană și poate fi diferit în cazul zborurilor în regim de partajare de cod. Potrivit aeroportului Incheon, terminalul trebuie verificat pe biletul electronic." },
        { q: "Cum se ajunge între Terminalul 1 și Terminalul 2 din Incheon?", a: "Cu trenul Airport Railroad. Aeroportul Incheon indică aproximativ 6 minute și un tarif de 1050 de woni; călătoria este cu plată." },
      ],
    },
    {
      slug: "card-de-sosire-si-e-gates",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Cardul de sosire și e-gate în Coreea: cine completează ce și cine trece mai repede",
      description: `Fără K-ETA se completează cardul de sosire (online, cu până la ${F.earrivalDaysBefore} zile înainte). Din ${EGATE_SINCE}, e-gate pot fi folosite de călătorii de la ${F.egateMinAge} ani din ${F.egateCountries} de țări, inclusiv România.`,
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "calatorii-cu-copii", "scutire-keta-2027"],
      blocks: [
        {
          p: "Desfășurarea sosirii în Coreea depinde de două lucruri, iar niciunul dintre ele nu este K-ETA în sine: dacă trebuie prezentat un card de sosire și dacă, în locul ghișeelor cu un ofițer, pot fi folosite porțile automate.",
        },
        { h2: "Cine trebuie să prezinte cardul de sosire" },
        {
          p: "În principiu, toți străinii prezintă un card de sosire la intrarea în Coreea. Principala excepție pentru vizitatori este o K-ETA valabilă: cine o deține și intră fără viză nu trebuie să completeze cardul. Toți ceilalți trebuie să îl completeze – inclusiv cei care nu au nevoie de K-ETA. Pentru călătorii cu pașaport românesc, aceasta înseamnă în prezent: cu o K-ETA valabilă, cardul de sosire nu se completează; fără K-ETA (de exemplu, din cauza scutirii pe criteriu de vârstă) sau cu viză, cardul este necesar.",
        },
        {
          ul: [
            `Cetățenii țărilor cu scutire temporară de K-ETA (până la ${EXEMPT_UNTIL}; România nu se numără printre acestea) – card necesar`,
            `Minorii de până la ${F.ketaChildMaxAge} ani și adulții de la ${F.ketaSeniorMinAge} de ani, scutiți de K-ETA pe criteriu de vârstă – card necesar`,
            "Titularii unei vize – card necesar (chiar dacă au și K-ETA, dacă intră cu viza)",
            "Titularii unei K-ETA valabile care intră fără viză, de exemplu călătorii cu pașaport românesc care au obținut-o – fără card",
          ],
        },
        {
          note: "Autoritățile coreene precizează că persoanele scutite de K-ETA – pe criteriu de cetățenie sau de vârstă – pot totuși să o solicite, să plătească taxa și să evite astfel cardul de sosire. Dacă merită este o alegere personală: cardul în sine este gratuit și se completează în câteva minute.",
        },
        { h2: "e-Arrival card (cardul electronic de sosire)" },
        {
          ul: [
            `Se completează pe e-arrivalcard.go.kr cu cel mult ${F.earrivalDaysBefore} zile înainte de sosire, calculat după ora Coreei și incluzând ziua sosirii (sosire pe 31: trimitere pe 29, 30 sau 31)`,
            "Este gratuit. Site-ul oficial funcționează în browser, pe computer și pe telefonul mobil; nu există o aplicație",
            "Are aceeași valabilitate ca un card pe hârtie, care rămâne disponibil pentru cei care îl preferă",
            `Își pierde valabilitatea la ${F.earrivalValidHours} de ore de la trimitere și după controlul la frontieră: pentru fiecare intrare se completează unul nou`,
            "Poate fi completat și după aterizare, atât timp cât nu ați ajuns la ghișeul de control la frontieră",
            "Este un sistem diferit de K-ETA. Site-urile care le oferă pe amândouă contra cost nu sunt oficiale",
          ],
        },
        { source: { label: "Ministerul Justiției din Coreea — ghid e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Ministerul Justiției din Coreea — cine trebuie să completeze e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Amprente și fotografie" },
        {
          p: `Străinilor cu vârsta de la ${F.biometricsMinAge} ani li se preiau, la intrare, amprentele ambelor degete arătătoare și li se face o fotografie a feței. Persoanele sub ${F.biometricsMinAge} ani sunt scutite.`,
        },
        { source: { label: "Korea Immigration Service — verificarea amprentelor străinilor", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "e-gate pentru vizitatori la sosire" },
        {
          p: `Din ${EGATE_SINCE}, vizitatorii de la ${F.egateMinAge} ani care intră fără viză din ${F.egateCountries} de țări și regiuni se pot înregistra la sosire și pot folosi apoi porțile automate de intrare. România se numără printre acestea: lista cuprinde state din UE și din spațiul Schengen, precum și, printre altele, Regatul Unit, Canada, Japonia, Taiwan, Hong Kong, Macao, Singapore, Emiratele Arabe Unite, Mexic, Australia și Noua Zeelandă. Statele Unite nu figurează pe listă.`,
        },
        {
          ul: [
            "Ghișeele de înregistrare se află în zonele de sosiri ale aeroporturilor Incheon (Terminalele 1 și 2) și Jeju",
            "Procedura: scanarea pașaportului, înregistrarea amprentelor, înregistrarea feței – apoi trecerea prin poartă",
            "După înregistrare, porțile pot fi folosite și la călătoriile următoare, inclusiv pe alte aeroporturi",
          ],
        },
        { h2: "e-gate la plecare" },
        {
          p: `La plecare este mai simplu: vizitatorii pe termen scurt de la ${F.egateMinAge} ani pot folosi e-gate la plecare fără înregistrare prealabilă.`,
        },
        { source: { label: `Comunicat de presă al Ministerului Justiției din Coreea, 16 martie 2026 — e-gate la sosire deschise pentru ${F.egateCountries} de țări (în coreeană, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Folosirea e-gate nu modifică durata șederii. Perioada de ședere permisă rămâne cea stabilită de regimul fără viză pentru țara dumneavoastră, iar accesul la porți nu este acordat de K-ETA.",
        },
      ],
      faq: [
        {
          q: "Am nevoie de card de sosire cu pașaport românesc și K-ETA?",
          a: "Nu. Titularii unei K-ETA valabile care intră fără viză nu completează cardul de sosire. Acesta este necesar călătorilor fără K-ETA – cetățenii țărilor cu scutire temporară, minorii și vârstnicii scutiți pe criteriu de vârstă – și titularilor de viză, online (e-Arrival card) sau pe hârtie.",
        },
        {
          q: "Pot cetățenii români să folosească e-gate la sosirea în Coreea?",
          a: `Da. România se numără printre cele ${F.egateCountries} de țări și regiuni ai căror cetățeni de la ${F.egateMinAge} ani care intră fără viză se pot înregistra, din ${EGATE_SINCE}, la sosirea la Incheon sau Jeju și pot folosi apoi porțile. Statele Unite nu figurează pe listă.`,
        },
        {
          q: "Este e-Arrival card același lucru cu K-ETA?",
          a: `Nu. e-Arrival card este o declarație de intrare gratuită, valabilă pentru o singură intrare; K-ETA este o autorizație de călătorie cu plată, valabilă până la ${F.validYears} ani. Site-ul oficial precizează acest lucru în mod expres.`,
        },
      ],
    },
    {
      slug: "lichide-si-baterii-externe",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Zborul de întoarcere din Coreea: regula de ${LIQUID_ML} și cel mult ${F.powerBankMax} baterii externe`,
      description: `Bagaj de mână: lichide în recipiente de până la ${LIQUID_ML}, într-o pungă de ${LIQUID_BAG}. Din ${POWERBANK_SINCE}, cel mult ${F.powerBankMax} baterii externe de persoană, fără încărcare la bord.`,
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "rambursare-taxe-coreea", "medicamente-in-calatorie"],
      blocks: [
        {
          p: "Regulile privind lichidele la controlul de securitate din aeroporturile coreene sunt regulile internaționale cunoscute. Noutatea anului 2026 privește bateriile externe: Coreea aplică acum una dintre cele mai stricte reguli, care a fost preluată ca standard internațional.",
        },
        { h2: "Lichide în bagajul de mână (zboruri internaționale)" },
        {
          ul: [
            `Fiecare recipient de cel mult ${LIQUID_ML} – contează capacitatea recipientului, nu cantitatea rămasă în el`,
            `Toate recipientele într-o pungă de plastic transparentă, resigilabilă, de cel mult ${LIQUID_BAG} de persoană`,
            "Intră aici și alimentele lichide sau sub formă de gel – inclusiv gochujang și kimchi",
            "Pe zborurile interne din Coreea limita pentru lichide nu se aplică",
          ],
        },
        { h2: "Excepții" },
        {
          ul: [
            `Articole pentru sugari și copii de până la ${F.babyItemsMaxAge} ani – lapte, apă, sucuri, hrană pentru copii, șervețele umede – în cantitatea necesară pentru zbor`,
            `Medicamente lichide de peste ${LIQUID_ML} (de exemplu, insulină), cu adeverință medicală sau rețetă în coreeană ori engleză, în cantitatea necesară la bord; restul se pune în bagajul de cală`,
            "Lichide cumpărate din duty free în orice cantitate, dar numai în punga sigilată de la duty free, nedeschisă până la îmbarcarea în zborul spre destinația finală",
          ],
        },
        {
          note: "La o escală pe alt aeroport se aplică regulile aeroportului respectiv, iar lichidele pot fi confiscate acolo, chiar dacă au trecut de controlul de la Incheon. Înainte de a cumpăra din duty free pentru un zbor de legătură, vă recomandăm să verificați situația la compania aeriană.",
        },
        { source: { label: "Incheon International Airport — articole interzise și restricționate (în coreeană)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — întrebări frecvente despre articolele restricționate (în coreeană)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Baterii externe din ${POWERBANK_SINCE}` },
        {
          ul: [
            `Cel mult ${F.powerBankMax} baterii externe de persoană, fiecare de până la ${F.powerBankWh}`,
            "Bateriile externe între 100 și 160 Wh necesită acordul companiei aeriene; cele de peste 160 Wh nu sunt permise",
            "Numai în bagajul de mână – în bagajul de cală bateriile externe nu sunt permise",
            "La bord, bateria externă nu poate fi încărcată și nici folosită pentru încărcarea telefonului sau a altor dispozitive",
          ],
        },
        {
          p: "Coreea a introdus regula după incendiul unei baterii externe la bordul unui avion Air Busan în ianuarie 2025. Organizația Aviației Civile Internaționale (ICAO) a inclus-o la 27 martie 2026 în standardele sale privind mărfurile periculoase. Unele țări aplică deja reguli mai stricte, de aceea vă recomandăm să verificați limitele companiei aeriene și pentru zborul de întoarcere.",
        },
        { source: { label: "Ministerul Teritoriului, Infrastructurii și Transporturilor din Coreea — reguli privind bateriile externe, 8 aprilie 2026 (în coreeană)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Uneori se poate citi că aeroporturile coreene au relaxat limita pentru lichide datorită noilor scanere. Nu am găsit o confirmare în acest sens pe site-urile ministerului transporturilor sau al aeroportului Incheon: acolo este indicată în continuare regula de ${LIQUID_ML}, pe care vă recomandăm să o respectați.`,
        },
      ],
      faq: [
        {
          q: "Pot lua kimchi în bagajul de mână?",
          a: `Numai în recipiente de până la ${LIQUID_ML}, într-o pungă de ${LIQUID_BAG} – aeroportul Incheon îl consideră aliment lichid. Cantitățile mai mari se pun în bagajul de cală.`,
        },
        {
          q: "Câte baterii externe se pot lua într-un zbor din Coreea?",
          a: `Din ${POWERBANK_SINCE}: cel mult ${F.powerBankMax} de persoană, fiecare de până la ${F.powerBankWh}, numai în bagajul de mână, iar în timpul zborului nu pot fi încărcate sau folosite.`,
        },
      ],
    },
    {
      slug: "bani-si-bacsis-coreea",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Bani în Coreea: wonul, cardurile, bacșișul și numerar de peste ${F.cashDeclareOver}`,
      description: `Cardurile sunt acceptate aproape peste tot, în piețe se plătește adesea numerar, bacșișul nu se obișnuiește. Numerarul și cecurile de peste ${F.cashDeclareOver} trebuie declarate la intrare.`,
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "rambursare-taxe-coreea", "transport-si-t-money"],
      blocks: [
        { p: "Moneda Coreei este wonul (KRW, ₩). În circulație se află bancnote de 1000, 5000, 10.000 și 50.000 de woni și monede de 10, 50, 100 și 500 de woni." },
        { h2: "Carduri și numerar" },
        {
          ul: [
            "Potrivit Korea Tourism Organization, cardurile Visa, Mastercard, American Express, JCB și UnionPay sunt acceptate în majoritatea magazinelor, hotelurilor și magazinelor universale",
            "În piețele tradiționale și la tarabele stradale se acceptă adesea numai numerar, de aceea este util să aveți asupra dumneavoastră",
            "Cardurile de transport preplătite reîncărcabile, precum T-money, servesc și ca mijloc de plată în unitățile participante, marcate cu logoul cardului",
            "Banii pot fi schimbați la o bancă sau la un schimb valutar autorizat; băncile au de regulă program în zilele lucrătoare, între 9:00 și 16:00",
          ],
        },
        { source: { label: "Korea Tourism Organization — monedă și schimb valutar", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Bacșiș" },
        {
          p: "Korea Tourism Organization este clară: în Coreea bacșișul nu este necesar și nici așteptat. Apa suplimentară și completarea garniturilor în restaurant sunt gratuite.",
        },
        { source: { label: "Korea Tourism Organization — bucătăria coreeană", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Mai mult de ${F.cashDeclareOver} asupra dumneavoastră` },
        {
          p: `Dacă valuta străină, bancnotele în woni și cecurile – inclusiv cecurile bancare în woni – pe care le aveți asupra dumneavoastră depășesc în total ${F.cashDeclareOver}, este obligatoriu să le declarați la vamă la intrare. În declarația vamală se bifează punctul 3 și se indică suma; vama eliberează o dovadă a declarării. Dovada nu mai poate fi eliberată după ieșirea din zona de intrare, de aceea declarația trebuie făcută la sosire.`,
        },
        {
          ul: [
            "Este o obligație de declarare, nu o limită – se poate aduce și o sumă mai mare, dacă este declarată",
            `Pentru nedeclarare se poate aplica o amendă administrativă de până la ${F.cashAdminFineMax}`,
            `Dacă suma nedeclarată depășește ${F.cashCriminalOver}, fapta constituie infracțiune (până la un an de închisoare sau amendă penală)`,
            "La plecare, vizitatorii pot scoate din țară, fără o nouă declarație, cel mult suma declarată la intrare",
          ],
        },
        { source: { label: "Korea Customs Service — declararea valutei", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Legea privind operațiunile valutare (Foreign Exchange Transactions Act) (în coreeană)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Se lasă bacșiș în restaurantele din Coreea?", a: "Nu. Potrivit Korea Tourism Organization, în Coreea bacșișul nu este necesar și nici așteptat." },
        {
          q: "Câți bani numerar se pot aduce în Coreea?",
          a: `Nu există o limită maximă. Dacă însă valuta străină, bancnotele în woni și cecurile depășesc în total ${F.cashDeclareOver}, suma trebuie declarată la vamă la intrare.`,
        },
      ],
    },
    {
      slug: "rambursare-taxe-coreea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Rambursarea taxelor în Coreea: de la ${F.taxRefundMin} – chiar și direct în magazin`,
      description: `Vizitatorii pot obține rambursarea TVA pentru achiziții de la ${F.taxRefundMin}. Direct în magazin: sub ${F.immediateRefundPerPurchase} pe achiziție, ${F.immediateRefundTotal} pe călătorie.`,
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "bani-si-bacsis-coreea", "lichide-si-baterii-externe"],
      blocks: [
        {
          p: "În Coreea, prețurile includ TVA. Vizitatorii străini pot obține rambursarea acesteia pentru bunurile pe care le iau acasă, dacă cumpără dintr-un magazin tax free participant, iar bunurile părăsesc Coreea în termenul stabilit.",
        },
        { h2: "Cine are dreptul" },
        {
          ul: [
            "Persoanele fără domiciliu în Coreea – Korea Tourism Organization le descrie drept străini care stau în Coreea mai puțin de șase luni",
            "Nu au dreptul persoanele cu domiciliul în Coreea, companiile și personalul diplomatic sau militar trimis în Coreea",
          ],
        },
        { h2: "Reguli" },
        {
          ul: [
            `Cel puțin ${F.taxRefundMin} pe achiziție (cu taxe incluse) într-un magazin care oferă cumpărături tax free`,
            `Bunurile trebuie să părăsească Coreea în cel mult ${F.taxRefundExportMonths} luni de la cumpărare`,
            "Sunt excluse produsele din tutun, medicamentele care creează dependență și bunurile supuse unei interdicții de import sau export",
          ],
        },
        { h2: "Rambursare imediată în magazin" },
        {
          p: `Multe magazine scad taxa direct la casă. Acest lucru este posibil numai dacă fiecare achiziție este sub ${F.immediateRefundPerPurchase}, iar achizițiile cu rambursare imediată nu depășesc în total ${F.immediateRefundTotal} pe întreaga călătorie. Peste aceste limite, rambursarea trebuie solicitată ulterior.`,
        },
        { h2: "Rambursare la aeroport sau în oraș" },
        {
          ul: [
            "La plecarea din Coreea trebuie să aveți la îndemână pașaportul, bonurile și bunurile (nedesfăcute și nefolosite) – vama poate solicita prezentarea lor",
            "Pe aeroporturile cu chioșcuri vamale, datele din pașaport și de pe bonuri se introduc la chioșc; la ghișeul vamal trebuie să mergeți numai dacă sunteți selectat pentru control",
            `Ghișeele de rambursare din oraș acceptă bonuri de până la ${F.downtownRefundCap} pe bucată; pe aeroporturi și în terminalele de feribot limita nu se aplică`,
          ],
        },
        { source: { label: "Korea Customs Service — rambursarea taxelor", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — duty free și rambursarea taxelor", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Reguli speciale privind TVA pentru turiștii străini – decret prezidențial (în coreeană)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Valoarea sumei rambursate trebuie verificată în magazin, nu într-un ghid: depinde de achiziție și de operatorul de rambursare, iar un tabel oficial pe care să îl putem prelua nu am găsit.",
        },
      ],
      faq: [
        { q: "De la ce sumă am dreptul la rambursarea TVA în Coreea?", a: `De la ${F.taxRefundMin} pe achiziție, cu taxe incluse, într-un magazin tax free participant.` },
        {
          q: "Se poate rambursa taxa direct în magazin?",
          a: `Da, în magazinele care oferă acest serviciu – dacă achiziția este sub ${F.immediateRefundPerPurchase}, iar rambursările imediate pe călătorie nu depășesc în total ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "medicamente-in-calatorie",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Medicamente în călătoria spre Coreea: ce necesită autorizație înainte de plecare",
      description: `Medicamente obișnuite: până la ${F.medsBottles} cutii sau ${F.medsMonths} luni de tratament. Medicamentele pentru ADHD, codeina, somniferele și alte substanțe controlate numai cu autorizație.`,
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "asistenta-medicala-coreea", "lichide-si-baterii-externe"],
      blocks: [
        {
          p: "Majoritatea călătorilor au asupra lor câteva cutii de medicamente obișnuite și nu au motive de îngrijorare. O minoritate transportă însă ceva ce, potrivit legislației coreene, este o substanță controlată – adesea un medicament complet obișnuit în țara lor –, iar în acest caz este necesară o autorizație înainte de plecare, nu o declarație la aeroport.",
        },
        { h2: "Medicamente obișnuite pentru uz personal" },
        {
          ul: [
            `Până la ${F.medsBottles} cutii sau până la ${F.medsMonths} luni de tratament, conform dozajului prescris`,
            `Se includ în scutirea vamală de ${F.customsGoodsAllowance} – nu se adaugă la aceasta`,
            "Unele medicamente pe care vama le consideră cu risc de abuz (de exemplu, unele medicamente pentru disfuncția erectilă) sunt limitate la rețeta unui medic coreean",
          ],
        },
        { source: { label: "Vama Incheon — medicamente la intrare (în coreeană)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Medicamente cu substanțe stupefiante sau psihotrope" },
        {
          p: "Dacă un medicament conține o substanță activă stupefiantă sau psihotropă, legislația coreeană îl tratează ca atare – chiar dacă în țara dumneavoastră se eliberează fără rețetă sau este prescris de medic. Cine îl introduce fără autorizația prealabilă a Ministerului Siguranței Alimentelor și Medicamentelor (MFDS) poate fi urmărit penal.",
        },
        {
          p: "Vama coreeană indică, printre altele, următoarele substanțe active:",
        },
        {
          ul: [
            "Codeină, morfină, oxicodonă, tapentadol, metadonă",
            "Metilfenidat și amfetamine – medicamente obișnuite pentru ADHD",
            "Zolpidem, alprazolam, diazepam, lorazepam, clonazepam – somnifere și anxiolitice",
            "Dextrometorfan – conținut în unele medicamente împotriva tusei și a răcelii",
          ],
        },
        { h2: "Cum se obține autorizația" },
        {
          ul: [
            "Se solicită înainte de plecare, online, la MFDS, prin portalul nedrug.mfds.go.kr (cerere de import de stupefiante pentru uz terapeutic personal)",
            "Sunt necesare o copie a documentelor de călătorie, un document care indică medicamentul, cantitatea, durata șederii și scopul, precum și un diagnostic medical (de la o unitate medicală coreeană sau străină) – sau o autorizație de export eliberată de guvernul țării de plecare",
            "Regula se aplică la fel cetățenilor coreeni și străinilor",
          ],
        },
        { source: { label: "Korea Customs Service — medicamente cu substanțe stupefiante (în coreeană)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministerul Siguranței Alimentelor și Medicamentelor (MFDS) — importul de stupefiante pentru uz terapeutic personal", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Canabis și CBD" },
        {
          p: "Introducerea în Coreea a oricărui produs din canabis – inclusiv ulei CBD și rezerve pentru țigări electronice – constituie infracțiune. Acest lucru este valabil chiar dacă produsele respective sunt legale în țara dumneavoastră.",
        },
        {
          note: "Nu știm cât durează soluționarea cererii de către MFDS: termenele de procesare nu sunt publicate. Vă recomandăm să depuneți cererea cât mai devreme și, dacă aveți îndoieli cu privire la statutul controlat al unei substanțe active, să vă informați la MFDS înainte de plecare.",
        },
      ],
      faq: [
        {
          q: "Se pot introduce în Coreea medicamente pentru ADHD?",
          a: "Metilfenidatul și amfetaminele sunt substanțe controlate în Coreea. Înainte de plecare este necesară autorizația Ministerului Siguranței Alimentelor și Medicamentelor, care se solicită online, pe baza unui diagnostic medical.",
        },
        {
          q: "Este permis uleiul CBD în Coreea?",
          a: "Nu. Potrivit vămii coreene, introducerea oricărui produs din canabis, inclusiv ulei CBD și rezerve pentru țigări electronice, constituie infracțiune.",
        },
      ],
    },
    {
      slug: "fumat-vape-alcool",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Fumat, țigări electronice și alcool în Coreea: de la ${F.customsAgeMin} ani după anul nașterii, amendă de ${F.smokingFine}`,
      description: `Alcoolul și tutunul pot fi cumpărate din anul în care persoana împlinește ${F.customsAgeMin} ani. Fumatul sau vapatul în locurile interzise costă ${F.smokingFine}. Limita de alcoolemie: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "condus-in-coreea", "bani-si-bacsis-coreea"],
      blocks: [
        { h2: "Vârsta minimă" },
        {
          p: `Vânzarea de alcool și tutun către persoanele sub ${F.customsAgeMin} ani este interzisă. În Coreea, vârsta se calculează în acest scop după anul nașterii: de la 1 ianuarie al anului în care împlinește ${F.customsAgeMin} ani, persoana este considerată adultă. Vânzătorii trebuie să verifice vârsta și identitatea, de aceea este util să aveți pașaportul asupra dumneavoastră.`,
        },
        { source: { label: "Legea privind protecția tinerilor (Juvenile Protection Act) (în coreeană)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Unde nu se fumează" },
        {
          p: "O mare parte a spațiilor publice sunt, prin lege, zone pentru nefumători. Legea privind promovarea sănătății (National Health Promotion Act) declară zone pentru nefumători clădiri întregi, printre care:",
        },
        {
          ul: [
            "Sălile de așteptare și peroanele aeroporturilor, gărilor și autogărilor, pasajele subterane și mijloacele de transport mai mari",
            "Hotelurile și alte unități de cazare turistică",
            "Restaurantele, cafenelele și brutăriile peste o anumită suprafață",
            "Spitalele, școlile și toaletele publice",
            "Alte locuri stabilite de autoritățile locale prin hotărâre – adesea parcuri, stații de autobuz și străzi",
          ],
        },
        {
          p: `Cine fumează într-o zonă pentru nefumători plătește o amendă de ${F.smokingFine} (în zonele stabilite de autoritățile locale, până la această valoare).`,
        },
        { h2: "Și țigările electronice" },
        {
          p: "Din 24 aprilie 2026, legislația coreeană consideră tutun și produsele cu nicotină naturală sau sintetică. Ministerul Sănătății confirmă că țigărilor electronice cu nicotină sintetică li se aplică aceleași interdicții ca țigărilor.",
        },
        { source: { label: "Ministerul Sănătății și Bunăstării din Coreea — țigări electronice cu nicotină sintetică, 23 iunie 2026 (în coreeană)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Legea privind promovarea sănătății (National Health Promotion Act) (în coreeană)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alcoolul în public" },
        {
          p: "Nu există o interdicție la nivel național privind consumul de alcool în public. Autoritățile locale pot însă delimita prin hotărâre zone în care alcoolul este interzis, cu amenzi de până la 100.000 de woni, de aceea în parcuri și în locuri similare este bine să urmăriți indicatoarele.",
        },
        { h2: "Alcoolul la volan" },
        {
          p: `Limita este de ${BAC} alcool în sânge și se aplică bicicletelor la fel ca autoturismelor.`,
        },
        { source: { label: "Legea privind circulația rutieră din Coreea (Road Traffic Act) (în coreeană)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Introducerii de țigări și alcool în Coreea i se aplică o scutire vamală (${F.customsCigarettes} de țigări; alcool de până la ${F.customsAlcoholLitres} litri și ${F.customsAlcoholValue}); călătorii sub ${F.customsAgeMin} ani nu beneficiază de scutire pentru niciuna dintre acestea.`,
        },
      ],
      faq: [
        { q: "De la ce vârstă se poate consuma alcool în Coreea?", a: `De la ${F.customsAgeMin} ani, calculat după anul nașterii: de la 1 ianuarie al anului în care persoana împlinește ${F.customsAgeMin} ani se pot cumpăra alcool și tutun.` },
        { q: "Se poate vapa acolo unde fumatul este interzis?", a: "Nu. Țigările electronice, inclusiv rezervele cu nicotină sintetică, sunt considerate tutun și nu pot fi folosite în zonele pentru nefumători." },
      ],
    },
    {
      slug: "calatorii-cu-copii",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Călătorii în Coreea cu copii: până la ${F.ketaChildMaxAge} ani fără K-ETA, dar cu card de sosire`,
      description: `Minorii care în ziua intrării au cel mult ${F.ketaChildMaxAge} ani nu au nevoie de K-ETA, dar au nevoie de card de sosire. Ce se aplică familiilor la frontieră și în avion.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["sosirea-in-coreea", "card-de-sosire-si-e-gates", "lichide-si-baterii-externe", "scutire-keta-2027"],
      blocks: [
        { h2: "K-ETA: scutirea pe criteriu de vârstă" },
        {
          p: `Din 3 iulie 2023, călătorii care în ziua intrării în Coreea au ${F.ketaChildMaxAge} ani sau mai puțin – ori ${F.ketaSeniorMinAge} de ani sau mai mult – sunt scutiți de obligația K-ETA. Contează vârsta din ziua intrării: cine împlinește 18 ani înainte de sosire are nevoie de propria K-ETA, dacă cetățeniei sale nu i se aplică scutirea temporară până la ${EXEMPT_UNTIL}. Nu este cazul pașapoartelor românești: cu pașaport românesc, un călător de 18 ani are nevoie de propria K-ETA.`,
        },
        { source: { label: "K-ETA — anunț privind scutirea pe criteriu de vârstă (în coreeană)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Cardul de sosire rămâne obligatoriu" },
        {
          p: "Deoarece minorii scutiți nu au K-ETA, aceștia trebuie să prezinte cardul de sosire – online, prin e-Arrival card, sau pe hârtie. Acest lucru este valabil și atunci când părinții călătoresc cu K-ETA și, prin urmare, nu completează cardul. Copiii sub 14 ani nu pot fi solicitant principal, așa că unul dintre părinți completează cardul pentru copil; înregistrările de grup cu mai mult de 9 persoane sunt posibile numai de pe computer.",
        },
        {
          p: "Potrivit anunțului oficial K-ETA, călătorii scutiți pe criteriu de vârstă pot totuși solicita K-ETA (și plăti taxa) dacă doresc să beneficieze de avantajele acesteia, de exemplu scutirea de cardul de sosire.",
        },
        { source: { label: "Ministerul Justiției din Coreea — cine trebuie să completeze e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "La controlul la frontieră" },
        {
          ul: [
            `Persoanele sub ${F.biometricsMinAge} ani nu furnizează la intrare amprente sau fotografie a feței`,
            `e-gate la sosire sunt destinate numai vizitatorilor de la ${F.egateMinAge} ani – de aceea familiile se despart adesea: adulții trec prin poarta automată, copiii prin ghișeul cu ofițer`,
          ],
        },
        { h2: "Pe zborul de întoarcere" },
        {
          p: `Articolele pentru copii de până la ${F.babyItemsMaxAge} ani – lapte, apă, sucuri, hrană pentru copii, șervețele umede – pot fi luate în cabină peste limita de ${LIQUID_ML}, în cantitatea necesară pentru zbor.`,
        },
        {
          note: "Nu am găsit nicio obligație oficială coreeană de a prezenta acordul părinților atunci când un minor călătorește singur sau doar cu unul dintre părinți. Companiile aeriene sau autoritățile țării de plecare îl pot însă solicita, de aceea vă recomandăm să verificați acest aspect la acestea.",
        },
      ],
      faq: [
        { q: "Are copilul meu nevoie de K-ETA pentru Coreea?", a: `Nu, dacă în ziua intrării are ${F.ketaChildMaxAge} ani sau mai puțin. Cine are 18 ani împliniți în ziua intrării are nevoie de propria K-ETA – cu pașaport românesc, da, deoarece România nu se află pe lista scutirii temporare (valabilă până la ${EXEMPT_UNTIL} pentru alte cetățenii).` },
        { q: "Are copilul meu nevoie de card de sosire?", a: "Da. Minorii fără K-ETA prezintă cardul de sosire chiar dacă părinții au K-ETA; unul dintre părinți îl poate completa pentru ei pe site-ul e-Arrival card." },
      ],
    },
    {
      slug: "transport-si-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Transportul în Coreea: T-money, autobuze fără numerar și Climate Card din Seul",
      description: "Un singur card preplătit funcționează aproape peste tot. Multe autobuze nu acceptă numerar, iar din 1 octombrie 2026 Climate Card din Seul este valabil numai în Seul.",
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "bani-si-bacsis-coreea", "telefon-si-cartela-sim"],
      blocks: [
        {
          p: "Coreea este una dintre puținele țări în care, cu un singur card preplătit, se poate circula aproape peste tot cu autobuzul, metroul și taxiul. Pentru vizitatori, cel mai util este să și-l procure încă din prima zi.",
        },
        { h2: "Cardurile T-money și EZL" },
        {
          ul: [
            "Potrivit Korea Tourism Organization, cardurile T-money și EZL funcționează practic în toate mijloacele de transport public din Coreea: metrou, autobuze urbane, autobuze expres și interurbane, taxiuri și trenuri",
            "Se vând în magazinele de proximitate (convenience stores) din toată țara și la ghișeele de informații ale metroului din Seul (liniile 1–8); cardul în sine costă 3000–5000 de woni",
            "Se reîncarcă la automatele din metrou sau în magazinele de proximitate",
            "Cine plătește cu cardul obține o reducere la transferul între autobuz și metrou; cine plătește numerar, nu",
          ],
        },
        { source: { label: "Korea Tourism Organization — carduri de transport", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Multe autobuze nu acceptă numerar" },
        {
          p: "Orașele coreene trec la transportul cu autobuzul fără numerar. Seulul indică 183 de linii fără numerar (ianuarie 2026), în timp ce alte autobuze din Seul acceptă încă numerar. Potrivit Korea Tourism Organization, toate autobuzele urbane din Incheon, Daegu și Gwangju circulă fără numerar. Și regulile pentru transferurile gratuite diferă de la un oraș la altul: Seulul permite până la patru transferuri gratuite, Busanul două.",
        },
        { source: { label: "Primăria Seulului — linii de autobuz fără numerar, ianuarie 2026 (în coreeană)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — autobuze urbane", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Abonamentele de scurtă durată Climate Card din Seul" },
        {
          ul: [
            "Abonamente cu un număr nelimitat de călătorii pentru 1, 2, 3, 5 sau 7 zile, la prețuri între 5000 și 20.000 de woni, pe un card fizic care costă 3000 de woni",
            "Valabilitatea abonamentului începe la încărcare – nu poate fi încărcat în avans pentru o dată ulterioară",
            "Din 1 octombrie 2026 este valabil în metrou în limitele Seulului, în autobuzele urbane și locale înregistrate în Seul (inclusiv cele de noapte și circulare) și pentru coborârea la Terminalele 1 și 2 ale aeroportului Incheon",
            "Zonele din afara Seulului incluse anterior – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju și altele – nu mai sunt incluse",
            "Din 17 martie 2026, noile automate de pe liniile 1–8 ale metroului din Seul acceptă carduri străine Visa și Mastercard pentru cumpărarea și reîncărcarea abonamentului, cu un comision mediu de 3,7%",
          ],
        },
        { source: { label: "Primăria Seulului — aria de valabilitate a abonamentelor Climate Card din 1 octombrie 2026 (în coreeană)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Primăria Seulului — carduri străine la automate din 17 martie 2026 (în coreeană)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Unele pagini în limba engleză, inclusiv oficiale, descriu încă aria anterioară de valabilitate a Climate Card și indică faptul că nu pot fi folosite carduri străine. Informațiile actuale se găsesc în anunțurile Primăriei Seulului din octombrie 2026, menționate mai sus.",
        },
      ],
      faq: [
        { q: "Funcționează T-money și în afara Seulului?", a: "Da. Potrivit Korea Tourism Organization, cardurile T-money și EZL funcționează practic în toate mijloacele de transport public din țară, inclusiv taxiuri și trenuri." },
        { q: "Se poate plăti numerar în autobuz în Coreea?", a: "Nu întotdeauna. Multe autobuze urbane nu acceptă numerar – 183 de linii în Seul și, potrivit Korea Tourism Organization, toate autobuzele urbane din Incheon, Daegu și Gwangju. Vă recomandăm să vă procurați mai întâi un card de transport." },
      ],
    },
    {
      slug: "telefon-si-cartela-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM sau eSIM în Coreea: nu uitați pașaportul",
      description: "Operatorii de telefonie mobilă din Coreea trebuie să verifice identitatea – în cazul vizitatorilor, pe baza pașaportului. Unde se cumpără cartele SIM preplătite și eSIM și ce se schimbă în 2026.",
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "transport-si-t-money", "numere-urgenta-coreea"],
      blocks: [
        { h2: "De unde se cumpără" },
        {
          ul: [
            "Centrele de roaming ale operatorilor coreeni de telefonie mobilă din principalele aeroporturi internaționale – Incheon, Gimpo, Gimhae și Jeju – vând cartele SIM preplătite (USIM) și eliberează cartelele comandate online",
            "În Terminalul 1 din Incheon, toți cei trei operatori au, la nivelul sosirilor, centre de roaming deschise 24 de ore din 24",
            "Cartele USIM fizice vând și marile lanțuri de magazine de proximitate, însă disponibilitatea diferă de la un magazin la altul",
            "Cartelele eSIM se cumpără online și se activează cu un cod QR – este bine să verificați în prealabil dacă telefonul acceptă eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — electricitate și comunicații", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — servicii de telecomunicații", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Verificarea identității este o obligație legală" },
        {
          p: "Legislația coreeană obligă operatorii de telefonie mobilă să verifice identitatea persoanei care contractează serviciul – inclusiv prin intermediul distribuitorilor și magazinelor – și le permite să refuze contractul dacă clientul refuză verificarea. Pentru străini, pașaportul este unul dintre documentele acceptate. Așadar, aveți-l asupra dumneavoastră când cumpărați o cartelă SIM.",
        },
        { source: { label: "Decretul de aplicare a Legii telecomunicațiilor, articolul 37-7 (în coreeană)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Ce s-a schimbat în 2026" },
        {
          ul: [
            "Coreea înăsprește activarea serviciilor mobile pentru combaterea fraudelor. Din 6 iulie 2026 se introduce treptat verificarea facială la activările cu carte de identitate sau permis de conducere coreean",
            "Potrivit Ministerului Științei și TIC, numărul de servicii pe care un străin le poate activa pe un singur pașaport a fost redus de la două la unul",
            "Verificarea pe baza fotografiei urmează să fie extinsă în a doua jumătate a anului 2026 la permisele de ședere pentru străini, iar în 2027 la pașapoarte",
          ],
        },
        { source: { label: "Ministerul Științei și TIC din Coreea — măsuri împotriva utilizării abuzive a serviciilor mobile, 30 iunie 2026 (în coreeană)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Nu indicăm prețuri și nu recomandăm operatori. Dacă o anumită eSIM doar pentru date necesită pașaport depinde de produs; verificarea legală a identității se aplică contractelor cu operatorii coreeni de telefonie mobilă.",
        },
      ],
      faq: [
        { q: "Am nevoie de pașaport pentru a cumpăra o cartelă SIM în Coreea?", a: "Da. Legislația coreeană obligă operatorii de telefonie mobilă să verifice identitatea clienților, iar pentru străini pașaportul este un document acceptat." },
        { q: "Se poate cumpăra o cartelă SIM la aeroportul Incheon?", a: "Da. Centrele de roaming ale operatorilor din Incheon vând cartele SIM preplătite; în Terminalul 1, toți cei trei operatori au, la nivelul sosirilor, centre deschise 24 de ore din 24." },
      ],
    },
    {
      slug: "prize-si-tensiune",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Prize și tensiune în Coreea: 220 V, 60 Hz, două fișe rotunde",
      description: "Prizele coreene: două fișe rotunde, 220 de volți, 60 de herți. Ștecherele europene cu două fișe rotunde se potrivesc de regulă fără adaptor – ce trebuie verificat pe încărcător.",
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "telefon-si-cartela-sim"],
      blocks: [
        {
          p: "Tensiunea standard în Coreea este de 220 de volți la 60 de herți, iar prizele casnice au două orificii rotunde. Pagina turistică a orașului Gangneung indică aceste prize ca tipurile C și F – aceleași care sunt obișnuite în mare parte din Europa continentală.",
        },
        { h2: "Ce înseamnă acest lucru pentru aparatele dumneavoastră" },
        {
          ul: [
            "Ștecherele din Europa continentală se potrivesc de regulă fără adaptor",
            "Ștecherele cu fișe plate – ca în Regatul Unit, Statele Unite, China continentală, Taiwan și multe alte țări – necesită adaptor",
            "Vă recomandăm să verificați eticheta încărcătorului: dacă indică INPUT 100–240V, funcționează la 220 V. Dacă indică numai 110 V sau 120 V, nu este destinat tensiunii din Coreea",
            "Hotelurile împrumută sau vând uneori adaptoare; acestea se găsesc și în aeroporturi, în magazinele mai mari și în magazinele de proximitate",
          ],
        },
        { source: { label: "Korea Tourism Organization — electricitate și comunicații", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Norme de aplicare a Legii energiei electrice, anexa 3 – tensiunea și frecvența standard (în coreeană, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Ce prize sunt în Coreea?", a: "Prize pentru ștechere cu două fișe rotunde (tipurile C și F) – ca în majoritatea țărilor din Europa continentală. Tensiunea este de 220 V la 60 Hz." },
        { q: "Am nevoie în Coreea de adaptor pentru ștecherele din România?", a: "De regulă, nu – ștecherele din Europa continentală se potrivesc de obicei fără adaptor. În orice caz, verificați mențiunea INPUT de pe eticheta încărcătorului: la 100–240 V funcționează și la 220 V." },
      ],
    },
    {
      slug: "sarbatori-coreea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Sărbătorile legale din Coreea: restul anului 2026 și anul 2027",
      description: "Sărbătorile legale oficiale din Coreea pentru sfârșitul anului 2026 și întregul an 2027, inclusiv Seollal, Chuseok și zilele libere compensatorii – și două sărbători introduse în 2026.",
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "transport-si-t-money", "durata-sederii-coreea"],
      blocks: [
        {
          p: "Sărbătorile legale din Coreea sunt stabilite prin lege, iar cele după calendarul lunar își schimbă data în fiecare an. Guvernul publică în fiecare an calendarul oficial în Monitorul Oficial. Sunt importante două modificări din 2026: Ziua Muncii (1 mai) a devenit sărbătoare legală, la fel ca toate zilele naționale – de aceea și Ziua Constituției (17 iulie) este din nou sărbătoare legală.",
        },
        { h2: "Restul anului 2026" },
        { ul: ["Vineri, 25 decembrie — Crăciunul"] },
        { h2: "2027 (calendarul oficial)" },
        {
          ul: [
            "1 ianuarie (vi) — Anul Nou",
            "6–8 februarie (sâ–lu) — Seollal (Anul Nou lunar), cu zi liberă compensatorie pe 9 februarie (ma)",
            "1 martie (lu) — Ziua Mișcării pentru Independență",
            "1 mai (sâ) — Ziua Muncii, zi liberă compensatorie pe 3 mai (lu)",
            "5 mai (mi) — Ziua Copilului",
            "13 mai (jo) — Ziua nașterii lui Buddha",
            "6 iunie (du) — Ziua Comemorării (fără zi liberă compensatorie)",
            "17 iulie (sâ) — Ziua Constituției, zi liberă compensatorie pe 19 iulie (lu)",
            "15 august (du) — Ziua Eliberării, zi liberă compensatorie pe 16 august (lu)",
            "14–16 septembrie (ma–jo) — Chuseok",
            "3 octombrie (du) — Ziua Fondării Statului, zi liberă compensatorie pe 4 octombrie (lu)",
            "9 octombrie (sâ) — Ziua Hangeul, zi liberă compensatorie pe 11 octombrie (lu)",
            "25 decembrie (sâ) — Crăciunul, zi liberă compensatorie pe 27 decembrie (lu)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — calendarul oficial pentru 2027, anunț în Monitorul Oficial 2026-0078 (în coreeană)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Regulamentul privind sărbătorile autorităților publice (în coreeană)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "La ce să vă așteptați în perioada Seollal și Chuseok" },
        {
          p: "Ambele mari sărbători după calendarul lunar durează câte trei zile, iar mulți oameni se întorc atunci în localitățile natale. Dacă vizita dumneavoastră cade în această perioadă, vă recomandăm să rezervați transportul și cazarea din timp. Legea stabilește sărbătorile autorităților publice și lasă zilele lucrătoare ale companiilor private în seama legislației muncii; dacă un anumit magazin sau restaurant va fi deschis depinde, așadar, de unitatea respectivă. Vă recomandăm să verificați acest lucru în prealabil.",
        },
        {
          note: "Guvernul poate declara, prin hotărâre de guvern, zile libere suplimentare excepționale, uneori cu puțin timp înainte. Dacă va fi declarată vreuna pentru 2027, vom actualiza această pagină.",
        },
      ],
      faq: [
        { q: "Când este Chuseok în 2027?", a: "Între 14 și 16 septembrie 2027 (de marți până joi), potrivit calendarului oficial publicat în Monitorul Oficial." },
        { q: "Când este Seollal (Anul Nou lunar) în 2027?", a: "Între 6 și 8 februarie 2027, cu zi liberă compensatorie marți, 9 februarie, deoarece una dintre zile cade duminica." },
      ],
    },
    {
      slug: "condus-in-coreea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Condusul în Coreea: cu permis de conducere internațional, timp de un an",
      description: `Permisul de conducere național singur nu este suficient: vizitatorii conduc cu permis de conducere internațional, timp de un an de la intrare. Se circulă pe dreapta, limita de alcoolemie ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "fumat-vape-alcool", "numere-urgenta-coreea"],
      blocks: [
        {
          p: "O regulă care îi surprinde pe mulți: în Coreea, permisul de conducere național singur nu dă dreptul de a conduce. Autoritatea coreeană pentru siguranța rutieră (Road Traffic Authority) precizează acest lucru în mod expres.",
        },
        { h2: "Ce este necesar" },
        {
          ul: [
            "Un permis de conducere internațional (IDP) eliberat în temeiul Convenției de la Geneva privind circulația rutieră din 1949 sau al Convenției de la Viena privind circulația rutieră din 1968, sau",
            "Un IDP sau un permis de conducere recunoscut în baza unui acord bilateral între Coreea și țara emitentă",
            "Este valabil timp de un an de la data intrării în Coreea și numai pentru categoriile de vehicule indicate",
            "Permite închirierea unui autoturism, dar nu și conducerea unui vehicul în scop lucrativ, cum ar fi un taxi sau un camion închiriat",
          ],
        },
        {
          note: "Autoritățile din țara dumneavoastră pot avea informații mai concrete privind recunoașterea permisului de conducere: vă recomandăm să consultați și recomandările de călătorie ale ministerului afacerilor externe din țara dumneavoastră și să verificați totul înainte de plecare la compania de închirieri auto sau la Road Traffic Authority.",
        },
        { source: { label: "Legea privind circulația rutieră din Coreea, articolul 96 (în coreeană)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — permise de conducere străine (în coreeană)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Închirierea unui autoturism" },
        {
          p: "Potrivit Korea Tourism Organization, companiile de închirieri auto solicită IDP, pașaportul și un card de credit pe numele șoferului, iar șoferii trebuie să aibă peste 21 de ani. Unele solicită și permisul de conducere național, de aceea este util să îl aveți asupra dumneavoastră. Acestea sunt condiții ale companiilor de închirieri, nu obligații legale; vă recomandăm să le verificați la compania la care faceți rezervarea.",
        },
        { source: { label: "Korea Tourism Organization — condusul în Coreea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Reguli de circulație" },
        {
          ul: [
            "Se circulă pe dreapta",
            "Toți pasagerii trebuie să poarte centura de siguranță pe toate locurile; copiii mici au nevoie de scaun auto pentru copii",
            `Limita de alcoolemie este de ${BAC} și se aplică și bicicletelor. La solicitarea poliției, testarea cu etilotestul este obligatorie`,
            "Conducătorii și pasagerii motocicletelor trebuie să poarte cască",
            "Distanțele se indică în kilometri, vitezele în km/h",
          ],
        },
      ],
      faq: [
        { q: "Se poate conduce în Coreea cu permisul de conducere național?", a: "Numai cu acesta, nu. Potrivit Road Traffic Authority, un permis de conducere eliberat în străinătate nu este suficient. Vizitatorii au nevoie de un permis de conducere internațional conform Convenției de la Geneva sau de la Viena ori de un permis recunoscut în baza unui acord bilateral." },
        { q: "Cât timp este valabil permisul de conducere internațional în Coreea?", a: "Un an de la data intrării în Coreea (Legea privind circulația rutieră din Coreea, articolul 96)." },
      ],
    },
    {
      slug: "asistenta-medicala-coreea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Asistența medicală în Coreea: tratamentul se plătește de către pacient, de aceea asigurarea este necesară",
      description: "Turiștii nu sunt acoperiți de asigurarea națională de sănătate din Coreea. Spitale cu interpreți, numărul corect de apelat și de ce contează asigurarea de călătorie.",
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "numere-urgenta-coreea", "medicamente-in-calatorie"],
      blocks: [
        { h2: "Turiștii nu au acoperire publică" },
        {
          p: "Asigurarea națională de sănătate din Coreea (National Health Insurance) acoperă străinii numai după înregistrarea șederii (înregistrarea ca străin) și o anumită perioadă de ședere în Coreea sau dacă lucrează pentru un angajator coreean. Cine intră fără viză sau cu K-ETA nu este asigurat și își plătește singur tratamentul.",
        },
        {
          p: "Nu am găsit niciun acord care să garanteze turiștilor tratament gratuit sau cu reducere în Coreea. Vă recomandăm, prin urmare, în mod insistent o asigurare medicală de călătorie care să acopere și repatrierea. Recomandările pentru călătorii din țara dumneavoastră se găsesc în informațiile de călătorie ale ministerului afacerilor externe din țara dumneavoastră.",
        },
        { source: { label: "Legea privind asigurarea națională de sănătate, articolul 109 (în coreeană)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Spitale cu interpreți" },
        {
          p: "Multe spitale mari din Coreea au un International Health Care Center, cu personal care vorbește engleza și alte limbi și care ajută la programare și tratament. Korea Tourism Organization publică lista acestora, care include Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital și Seoul St. Mary's. Funcționează în timpul programului de lucru, în zilele lucrătoare – seara și în weekend trebuie să vă adresați unității de primiri urgențe.",
        },
        { source: { label: "Korea Tourism Organization — urgențe și clinici internaționale", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Ce număr să apelați" },
        {
          ul: [
            "119 — ambulanța (și pompierii)",
            "1339 — linia permanentă a Agenției Coreene pentru Controlul și Prevenirea Bolilor (KDCA), pentru întrebări despre boli și în caz de suspiciune de boală infecțioasă. Nu este un număr pentru ambulanță. Străinii o pot accesa printr-un apel tripartit cu linia 1330 sau 1345",
            "1330 — Korea Travel Helpline, pentru interpretare și informații turistice (+82-2-1330 din străinătate)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — call center 1339 (în coreeană)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Medicamentele pe care le aveți cu dumneavoastră sunt o chestiune separată: pentru unele medicamente obișnuite eliberate pe bază de rețetă este necesară o autorizație înainte de plecare. Consultați pagina despre medicamentele în călătorie.",
        },
      ],
      faq: [
        { q: "Este tratamentul medical gratuit pentru turiști în Coreea?", a: "Nu. Vizitatorii pe termen scurt nu sunt acoperiți de asigurarea națională de sănătate din Coreea și își plătesc singuri tratamentul; de aceea vă recomandăm în mod insistent o asigurare medicală de călătorie." },
        { q: "Este 1339 un număr de urgență?", a: "Nu pentru ambulanță. 1339 este linia agenției pentru controlul bolilor, pentru întrebări despre boli și în caz de suspiciune de infecție. Ambulanța se cheamă la numărul 119." },
      ],
    },
    {
      slug: "numere-urgenta-coreea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Numere de urgență în Coreea: 112, 119 și asistență în limba engleză",
      description: "112 pentru poliție, 119 pentru pompieri și ambulanță. Ce linii oferă interpretare (limba română nu este disponibilă), aplicația Emergency Ready și alertele pe telefonul mobil.",
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-coreea", "asistenta-medicala-coreea", "telefon-si-cartela-sim"],
      blocks: [
        { h2: "Numerele" },
        {
          ul: [
            "112 — poliția",
            "119 — pompierii și ambulanța",
            "1339 — întrebări despre bolile infecțioase (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: informații turistice, interpretare și reclamații, telefonic sau prin chat (+82-2-1330 din străinătate)",
            "1345 — Immigration Contact Center al Ministerului Justiției din Coreea (+82-2-1345 din străinătate)",
          ],
        },
        { source: { label: "Korea Tourism Organization — urgențe", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Asistență în limba dumneavoastră" },
        {
          ul: [
            "1345: coreeană, chineză și engleză între 9:00 și 22:00; vietnameză, thailandeză, japoneză, mongolă, indoneziană/malaeză, franceză, bengaleză, urdu, rusă, nepaleză, khmeră, birmană, germană, spaniolă, filipineză, arabă și singaleză între 9:00 și 18:00. Limba română nu se numără printre limbile disponibile: vă recomandăm limba engleză. Apelurile sunt cu plată",
            "112: din martie 2024, linia poliției oferă 24 de ore din 24 interpretare în engleză și chineză, prin apel tripartit",
            "1330: Korea Tourism Organization indică engleza, japoneza, chineza, rusa, vietnameza, thailandeza, malaeza și indoneziana – nu și limba română",
            "Linia 119 primește sesizări și prin SMS, cu fotografii sau videoclipuri, ceea ce este util atunci când vorbitul este dificil",
          ],
        },
        { source: { label: "Korean Culture and Information Service — interpretare permanentă pentru linia 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (în coreeană)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Aplicația Emergency Ready și alertele pe telefonul mobil" },
        {
          p: "Aplicația Emergency Ready a guvernului coreean afișează alerte privind dezastrele, adăposturile, cele mai apropiate unități de primiri urgențe și secții de poliție, precum și instrucțiuni de prim ajutor. Korea Tourism Organization precizează că este disponibilă în 22 de limbi, printre care engleza, chineza, germana și franceza. Independent de aceasta, din februarie 2024 cele mai urgente mesaje SMS de alertă, transmise tuturor telefoanelor mobile din zona respectivă, indică tipul dezastrului și magnitudinea cutremurului și în limba engleză, nu doar în coreeană.",
        },
        { source: { label: "Korea Tourism Organization — aplicații și servicii utile", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Ministerul de Interne și Siguranței din Coreea — limba engleză în alertele de urgență, 28 februarie 2024 (în coreeană)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Exerciții de protecție civilă" },
        {
          p: "În Coreea au loc periodic exerciții de protecție civilă: sună sirenele, traficul se oprește, iar oamenii sunt îndrumați spre adăposturi, adesea în stațiile de metrou sau în parcările subterane. Recomandările pentru călători se găsesc în informațiile de călătorie ale ministerului afacerilor externe din țara dumneavoastră.",
        },
        {
          note: "Ați pierdut ceva? Poliția administrează portalul pentru obiecte pierdute și găsite lost112.go.kr, în coreeană, engleză, japoneză și chineză.",
        },
      ],
      faq: [
        { q: "Care este numărul de urgență în Coreea?", a: "112 pentru poliție, 119 pentru pompieri și ambulanță." },
        { q: "Există în Coreea o linie de asistență în limba română?", a: "Nu. Nici Immigration Contact Center 1345, nici Korea Travel Helpline 1330 nu oferă limba română; vă recomandăm limba engleză. Linia poliției 112 oferă interpretare permanentă în engleză și chineză." },
      ],
    },
  ],
};
