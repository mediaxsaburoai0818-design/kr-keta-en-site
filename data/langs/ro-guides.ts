import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * 英語ページの横展開（ro 版・2026-12-19）。構成は de-guides.ts / cs-guides.ts / pt-guides.ts と同じ。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ルーマニア旅券。一時免除の対象外（在ベルギー韓国大使館の22か国・地域一覧に無い）。
 *    搭乗前にK-ETAが必要（入国日に17歳以下・65歳以上、またはビザ所持者を除く）。「申請不要」に書き換えない。
 * ⚠️ 免除の期限は F.exemptionUntilExtended（2027-12-31）。最終確認は申請時のポップアップ。
 */

/** Forme localizate. ⚠️ Valorile corespund FACTS (nu se introduc alte cifre). */
const EXEMPT_UNTIL = "31 decembrie 2027"; // = F.exemptionUntilExtended
const DECISION = "72 de ore"; // = F.decisionTypical
const USD_APPROX = "aproximativ 7–8 dolari americani"; // = F.feeUsdApprox
const STAY_RANGE = "între 30 și 90 de zile"; // = F.stayRange
const STAY_ROMANIA = "90 de zile"; // = F.stayByCountry.romania
const QUARANTINE_MAX_FINE = "5 milioane de woni (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `Legii privind prevenirea bolilor infecțioase ale animalelor (${F.quarantineLaw})`;

/** Verificat pe paginile oficiale la 15 noiembrie 2026 (= NEW_CHECKED al paginilor în engleză) */
const CHECKED = "15 noiembrie 2026";
/** Pagini care menționează data prelungită a scutirii (verificat la 19 decembrie 2026) */
const CHECKED_EXEMPTION = "19 decembrie 2026";
const ADDED = "2026-12-19";

/** Fraza standard pentru cititorii cu pașaport românesc (nu beneficiază de scutire). */
const RO_REQUIRED = `Cu pașaport românesc, K-ETA este obligatorie înainte de îmbarcare. Fac excepție doar călătorii care, în ziua intrării, au ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult, precum și cei care călătoresc cu viză.`;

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

export const roGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "ce-este-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Ce este K-ETA? Autorizația de călătorie în Coreea, pe înțelesul tuturor",
    description:
      "K-ETA este autorizația electronică de călătorie a Coreei de Sud pentru călătorii fără viză: ce este, cui se aplică și de ce este obligatorie pentru pașaportul românesc.",
    related: ["sosirea-in-coreea", "am-nevoie-de-keta", "durata-sederii-coreea"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) este o autorizație online pe care călătorii scutiți de viză o obțin înainte de plecarea spre Coreea de Sud. Costă ${F.fee} (${USD_APPROX}) și este valabilă ${F.validYears} ani.`,
      },
      { h2: "Cu pașaport românesc, K-ETA este necesară" },
      {
        p: `În acest punct, multe ghiduri induc în eroare. Coreea de Sud a suspendat temporar obligativitatea K-ETA pentru un grup de țări și regiuni până la ${EXEMPT_UNTIL}, însă România nu se numără printre acestea. ${RO_REQUIRED}`,
      },
      {
        note: `Lista celor 22 de țări și regiuni cu scutire temporară a fost publicată de Ambasada Republicii Coreea în Belgia, iar România nu figurează în ea. Anunțul oficial privind prelungirea scutirii nu enumeră țările: călătorii care beneficiază de scutire văd un mesaj pe ecran atunci când scanează pagina de date a pașaportului în cererea de pe ${F.officialHost}. Acest mesaj reprezintă verificarea decisivă.`,
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Nu este o viză" },
      {
        p: "K-ETA nu conferă dreptul de intrare în țară. Ea confirmă doar că vă puteți îmbarca. Decizia privind intrarea aparține autorității de frontieră la sosire, care o poate refuza.",
      },
      { h2: "Nu stabilește cât timp puteți rămâne" },
      {
        p: `Durata de ședere permisă rezultă din regimul de scutire de viză dintre Coreea și țara dumneavoastră, de regulă ${STAY_RANGE}. Potrivit paginii oficiale a țărilor eligibile, pentru titularii de pașapoarte românești aceasta este de ${STAY_ROMANIA}. Doi călători din același avion, cu aceeași K-ETA, pot primi durate de ședere diferite, iar decizia finală aparține ofițerului de frontieră.`,
      },
      { source: SRC_STAY },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "am-nevoie-de-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Am nevoie de K-ETA? Cu pașaport românesc, da",
    description:
      `Mai multe țări sunt scutite de K-ETA până la ${EXEMPT_UNTIL}, România nu. Cine trebuie să solicite K-ETA, cine este scutit și cum vă verificați pașaportul.`,
    related: ["card-de-sosire-si-e-gates", "calatorii-cu-copii", "scutire-keta-2027"],
    blocks: [
      {
        p: `Mai întâi trebuie lămurită o singură întrebare: se aplică în prezent scutirea pașaportului dumneavoastră? Scutirea temporară este valabilă până la ${EXEMPT_UNTIL} și depinde de cetățenie, nu de locul de reședință și nici de compania aeriană. Ea nu se aplică pașapoartelor românești. ${RO_REQUIRED}`,
      },
      { h2: "Cum procedați" },
      {
        ul: [
          `Depuneți cererea numai pe site-ul oficial (${F.officialHost}) sau în aplicația K-ETA. Potrivit anunțului oficial, călătorilor scutiți li se afișează un mesaj la scanarea paginii de date a pașaportului; în cazul unui pașaport românesc, acest mesaj nu ar trebui să apară.`,
          "Contează pașaportul cu care călătoriți efectiv, nu o eventuală a doua cetățenie.",
          `Finalizați cererea înainte de plecare, cu cel puțin ${DECISION} în avans.`,
          `Dacă în ziua intrării aveți ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult, sau dacă aveți viză, nu aveți nevoie de K-ETA; în acest caz completați cardul de sosire.`,
        ],
      },
      { h2: "Ce arată lista oficială" },
      {
        p: "Scutirea a fost prelungită și modificată de mai multe ori, iar presa a indicat numere diferite de țări. Ambasada Republicii Coreea în Belgia a publicat lista celor 22 de țări și regiuni scutite: România nu figurează în ea. Anunțul oficial privind ultima prelungire nu enumeră țările și trimite la mesajul afișat la scanarea pașaportului în cererea oficială. Acest mesaj reprezintă verificarea decisivă; o listă preluată într-un ghid se poate învechi fără ca nimeni să observe.",
      },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_EXTENSION },
      { h2: "Pe lângă K-ETA mai trebuie pregătite și alte lucruri" },
      {
        p: "Aveți nevoie și de un pașaport valabil pe durata călătoriei, de un bilet pentru continuarea călătoriei sau de un bilet de întoarcere și de o adresă în Coreea. Unor călători li se cere, în plus, o declarație la sosire.",
      },
      {
        note: "Dacă călătoriți cu viză (muncă, studii, ședere de lungă durată), K-ETA nu vă privește. Ea există doar pentru intrarea fără viză.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "pasaport-si-date",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "K-ETA dumneavoastră este legată de un singur pașaport",
    description:
      "K-ETA este asociată pașaportului pentru care a fost emisă. Un pașaport nou îi încheie valabilitatea înainte de termen, iar datele neconcordante împiedică îmbarcarea încă de la check-in.",
    related: ["sosirea-in-coreea", "card-de-sosire-si-e-gates", "greseli-frecvente"],
    blocks: [
      {
        p: `K-ETA este valabilă ${F.validYears} ani, însă cu o condiție pe care mulți o trec cu vederea: este legată de pașaportul cu care a fost depusă cererea. Dacă acest pașaport este înlocuit, autorizația nu mai poate fi folosită, chiar dacă cei ${F.validYears} ani nu au trecut.`,
      },
      { h2: "Când este necesară o cerere nouă" },
      {
        ul: [
          "Ați reînnoit sau ați schimbat pașaportul",
          "Vi s-a eliberat un pașaport nou ca urmare a pierderii sau deteriorării",
          "Călătoriți cu o altă cetățenie",
        ],
      },
      { h2: "Introduceți datele exact așa cum sunt tipărite" },
      {
        ul: [
          "Numele așa cum apar în zona cu citire optică, nu așa cum le scrieți de obicei",
          "Numărul pașaportului caracter cu caracter: 0 și O, 1 și I",
          "Cetățenia înscrisă în pașaport, nu țara de reședință",
          "O fotografie care îndeplinește cerințele",
        ],
      },
      { h2: "Singurul canal oficial" },
      {
        p: `Cererea se depune numai pe ${F.officialHost}. Taxa este de ${F.fee}. Site-urile care percep mai mult sunt intermediari cu propriul comision, iar introducerea numărului de pașaport în altă parte reprezintă un risc inutil.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Cu pașaport românesc, K-ETA este obligatorie: România nu se numără printre țările scutite până la ${EXEMPT_UNTIL}. Prin urmare, această pagină vă privește direct. Taxa plătită nu se rambursează, indiferent de rezultat.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-scutit-ce-faci",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Scutirea de K-ETA până la ${EXEMPT_UNTIL}: ce înseamnă (și de ce nu se aplică României)`,
    description:
      "Unele cetățenii nu au deocamdată nevoie de K-ETA; România nu se află pe listă. Pentru călătorii scutiți, cererea este facultativă și cu plată. Ce rămâne valabil în continuare.",
    related: ["sosirea-in-coreea", "card-de-sosire-si-e-gates", "scutire-keta-2027"],
    blocks: [
      {
        p: `Mai multe țări beneficiază până la ${EXEMPT_UNTIL} de o scutire temporară de la obligativitatea K-ETA. România nu se află pe lista țărilor scutite: ${RO_REQUIRED} Pentru călătorii cu pașaport românesc, această pagină are caracter informativ, de exemplu atunci când călătoresc împreună cu persoane dintr-o țară care beneficiază de scutire. Cine este scutit nu trebuie să depună cerere, dar poate: potrivit anunțului oficial, călătorii scutiți care doresc să beneficieze de avantajele autorizației K-ETA, de exemplu de faptul că nu mai trebuie să prezinte cardul de sosire, o pot solicita; în acest caz se percepe taxa.`,
      },
      { h2: "Mai întâi verificați, apoi plătiți" },
      {
        p: "Anunțul oficial privind prelungirea nu enumeră țările și regiunile scutite; călătorilor scutiți li se afișează un mesaj la scanarea paginii de date a pașaportului în cerere. Lista celor 22 de țări și regiuni scutite a fost publicată într-un anunț al Ambasadei Republicii Coreea în Belgia, iar România nu figurează în ea. Presa a indicat numere diferite de țări scutite. Numărul 67, care apare în unele articole, reprezintă, potrivit întrebărilor frecvente oficiale, numărul țărilor și regiunilor scutite de viză cărora li se aplică K-ETA, nu numărul țărilor scutite de K-ETA. Nu vă bazați pe cifra dintr-un articol: verificați propriul pașaport în cererea oficială.",
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Dacă sunteți scutit și totuși solicitați K-ETA" },
      {
        ul: [
          `Plătiți ${F.fee} pentru ceva de care nu aveți nevoie`,
          "Taxa nu se rambursează",
          "Avantajul, potrivit anunțului oficial: nu trebuie să prezentați cardul de sosire",
        ],
      },
      { h2: "Ce rămâne valabil și pe durata scutirii" },
      {
        ul: [
          "Durata de ședere permisă de regimul de scutire de viză al țării respective",
          "Declarația de carantină și sancțiunile aferente",
          "Limitele vamale",
          "Controlul efectuat de autoritatea de frontieră la sosire",
        ],
      },
      {
        p: "Scutirea economisește, așadar, un pas înainte de plecare. Nu schimbă nimic din ceea ce se întâmplă după aterizare.",
      },
      { h2: "Când se încheie scutirea" },
      {
        p: `Scutirea a fost prelungită de mai multe ori și este în prezent valabilă până la ${EXEMPT_UNTIL}. Dacă nu va fi prelungită din nou, călătorii din aceste țări vor avea din nou nevoie de K-ETA începând cu 1 ianuarie 2028. Pentru călătorii cu pașaport românesc nu se schimbă nimic: K-ETA este necesară deja astăzi.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_FAQ },
      {
        note: "În cazul K-ETA, cea mai mare pierdere nu provine din taxă, ci din plata către un site intermediar pentru o cerere care putea fi depusă direct pe site-ul oficial sau care nici nu era necesară.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "sfarsitul-scutirii",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Ce se întâmplă când scutirea se încheie la ${EXEMPT_UNTIL}?`,
    description: `Mai multe țări sunt scutite de K-ETA până la ${EXEMPT_UNTIL}; România nu. Ce înseamnă această dată și de ce nu schimbă nimic pentru pașapoartele românești.`,
    related: ["noutati-keta", "keta-scutit-ce-faci", "scutire-keta-2027"],
    blocks: [
      {
        p: `Scutirea actuală este temporară, iar data anunțată pentru încheierea ei este ${EXEMPT_UNTIL}. România nu se află pe lista țărilor scutite: cu pașaport românesc, K-ETA este necesară deja acum, iar această dată nu schimbă nimic. Pagina de față se adresează celor care călătoresc împreună cu cetățeni ai țărilor scutite sau care doresc să înțeleagă calendarul. Dacă o călătorie a acestor persoane se apropie de această dată, este recomandabil să se țină cont de reintroducerea obligației începând cu 1 ianuarie 2028, nu de o nouă prelungire.`,
      },
      { h2: "Ce dată contează" },
      {
        p: "Contează ziua sosirii în Coreea, nu ziua rezervării și nici ziua plecării din țara dumneavoastră. Un zbor care aterizează după încheierea scutirii necesită autorizație, chiar dacă a decolat mai devreme.",
      },
      { h2: "Dacă vă apropiați de data finală" },
      {
        ul: [
          `Dacă sosirea este apropiată de data finală, un călător dintr-o țară scutită ar trebui totuși să solicite K-ETA. Aceasta este valabilă ${F.validYears} ani, așa că o cerere făcută din prudență nu se irosește. Cu pașaport românesc, cererea este necesară întotdeauna, indiferent de dată.`,
          "Nu vă bazați pe o notificare din partea companiei aeriene. Verificarea are loc în ziua plecării, când este deja prea târziu pentru a mai schimba ceva.",
          "Consultați portalul oficial cu puțin timp înainte de călătorie: prelungirile și modificările sunt anunțate mai întâi acolo.",
        ],
      },
      {
        note: "Scutirea a fost deja modificată de mai multe ori. Ambasada Republicii Coreea în Belgia a publicat lista țărilor scutite, însă anunțul privind ultima prelungire nu o reia: dacă scutirea se aplică unui pașaport arată mesajul afișat pe ecran la scanarea paginii de date în cererea oficială. Listele găsite în altă parte, inclusiv rezumate precum acesta, trebuie considerate o trimitere la pagina oficială, nu un înlocuitor al acesteia.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "greseli-frecvente",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Greșeli frecvente în cererea K-ETA și ce spun întrebările frecvente oficiale",
    description:
      "Nicio corectură după trimitere, un pașaport nou impune o K-ETA nouă, modificările călătoriei trebuie actualizate: greșelile împotriva cărora avertizează paginile oficiale K-ETA.",
    related: ["cum-aplici-keta", "valabilitate-keta", "keta-respinsa", "documente-keta"],
    blocks: [
      {
        p: "Site-ul oficial K-ETA nu publică o listă a celor mai frecvente greșeli, iar K-ETA Center nu comunică solicitanților motivul exact al respingerii, deoarece criteriile sunt confidențiale. Publică însă întrebări frecvente detaliate și o serie de anunțuri. Paginile oficiale avertizează explicit în privința fiecăruia dintre punctele de mai jos.",
      },
      {
        note: "Cu pașaport românesc, K-ETA este obligatorie, iar această pagină vă privește direct.",
      },
      { h2: "1. Să vă bazați pe posibilitatea de a corecta datele după trimitere" },
      {
        p: "Înainte de trimitere puteți corecta toate datele. După aceea, nu. Potrivit întrebărilor frecvente oficiale, datele din pașaport (datele personale) nu pot fi modificate după trimitere, indiferent de rezultat; în acest caz trebuie depusă o cerere nouă cu datele corecte. Taxa deja plătită nu se rambursează, indiferent de rezultat.",
      },
      { h2: "2. Să considerați valabilă o autorizație cu date greșite" },
      {
        p: "Dacă datele K-ETA aprobate nu corespund pașaportului (numărul pașaportului, cetățenia, data nașterii etc.), este posibil să nu vi se permită îmbarcarea într-un avion sau pe o navă cu destinația Coreea ori să vi se refuze intrarea. Recomandarea oficială este să verificați corectitudinea tuturor datelor înainte de plată.",
      },
      { h2: "3. Să scrieți numele așa cum sunteți obișnuit" },
      {
        ul: [
          "Numele trebuie introduse cu caractere latine (caractere englezești); caracterele speciale, precum cratima (-), nu pot fi introduse",
          "Potrivit întrebărilor frecvente, folosiți primul rând al zonei cu citire optică (MRZ) din partea de jos a paginii de date a pașaportului",
          "Dacă pașaportul nu separă numele de familie de prenume, este acceptat să introduceți numele complet exact așa cum apare în MRZ",
          "Dacă pașaportul indică doar anul nașterii (de exemplu 1999-XX-XX), introduceți 1999-00-00",
        ],
      },
      { h2: "4. Să călătoriți cu alt pașaport" },
      {
        p: "Pașaportul înscris pe cartea de îmbarcare, pașaportul cu care intrați în Coreea și pașaportul pentru care a fost emisă autorizația K-ETA trebuie să fie același. Dacă obțineți un pașaport nou ca urmare a schimbării numelui, a pierderii sau a reînnoirii, trebuie să depuneți o cerere nouă, chiar dacă aveați autorizație pentru pașaportul anterior. O cerere nouă este necesară și în cazul modificării cetățeniei, numelui, sexului, datei nașterii, numărului pașaportului, datei de expirare a pașaportului, informațiilor privind bolile infecțioase sau cazierului judiciar. Simpla schimbare a ocupației nu necesită o cerere nouă.",
      },
      { h2: "5. Să nu actualizați datele călătoriei" },
      {
        p: "Dacă, după aprobare, se modifică scopul intrării, adresa de ședere, datele de contact, data estimată a sosirii sau a plecării ori însoțitorii de călătorie, potrivit instrucțiunilor oficiale acestea trebuie actualizate pe pagina [Update Travel Information] a site-ului K-ETA. În caz contrar, riscați refuzul intrării sau alte complicații.",
      },
      { h2: "6. Să depuneți cererea prea târziu" },
      {
        ul: [
          "O cerere depusă după îmbarcare sau abia în Coreea poate duce la respingerea K-ETA ori la restricționarea intrării",
          "Unul dintre anunțurile K-ETA recomandă depunerea cererii cu 1–2 luni înainte de data planificată a intrării",
          `Evaluarea durează de regulă cel mult ${DECISION} și se poate prelungi atunci când numărul cererilor este mare`,
          "Cererile sunt soluționate în ordinea primirii; nu există procedură de urgență",
          "Un formular început se șterge automat dacă nu îl redeschideți în termen de 7 zile",
        ],
      },
      { h2: "7. Să depuneți cereri repetate după o respingere" },
      {
        p: "Cine depune 3 sau mai multe cereri în decurs de 6 luni poate solicita din nou abia după 6 luni de la data la care i s-a comunicat rezultatul primei cereri. Această regulă nu se aplică unei cereri noi depuse din cauza unor date personale introduse greșit: numărul pașaportului, numele, data nașterii, sexul, cetățenia, fotografia etc. Dacă trebuie să călătoriți în perioada de blocare, anunțul oficial trimite la solicitarea unei vize la o ambasadă sau un consulat al Republicii Coreea.",
      },
      { h2: "8. O fotografie care nu îndeplinește cerințele" },
      {
        ul: [
          "Color, în format JPG, de cel mult 20 MB",
          "Fără accesorii precum pălărie, eșarfă sau ochelari de soare",
          "Întreaga față, din față, ocupând aproximativ 75 % din imagine, cu ochii deschiși și privirea direct spre obiectiv",
          "Îmbrăcămintea religioasă este permisă, însă fața trebuie să fie bine vizibilă de la frunte până la bărbie",
        ],
      },
      { h2: "9. O adresă de e-mail la care rezultatul s-ar putea să nu ajungă" },
      {
        p: "Unul dintre anunțurile K-ETA menționează întârzieri în livrarea mesajelor către utilizatorii Gmail și solicită folosirea unei alte adrese. Se adaugă că aceleași întârzieri pot afecta și servicii americane precum outlook.com și hotmail.com.",
      },
      { h2: "10. O plată care nu trece" },
      {
        p: "Dacă apare o eroare 3DS (autentificarea titularului cardului), potrivit întrebărilor frecvente trebuie contactat emitentul cardului. Pagina privind taxele precizează că plata poate eșua dacă cardul are plățile în străinătate blocate.",
      },
      { h2: "11. Să presupuneți că eligibilitatea depinde de locul de reședință" },
      {
        p: "Contează cetățenia înscrisă pe pagina de date a pașaportului. Locul de reședință, locul de plecare, o viză a unei țări terțe sau statutul de vaccinare nu au nicio influență.",
      },
      { h2: "Două aspecte care nu sunt greșeli de formă" },
      {
        ul: [
          "Datele false: o cerere cu date false poate fi respinsă sau anulată oricând, chiar și după aprobare, și poate atrage sancțiuni sau restricții de intrare",
          "Folosirea K-ETA pentru muncă sau studii: angajarea, studiile și orice altă activitate remunerată necesită o viză eliberată de o ambasadă sau un consulat al Republicii Coreea",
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
      { q: "Pot corecta K-ETA după trimitere?", a: "Nu. Datele pot fi corectate numai înainte de trimitere. Dacă datele din pașaport sunt greșite, potrivit întrebărilor frecvente oficiale trebuie depusă o cerere nouă cu datele corecte." },
      { q: "Am nevoie de o K-ETA nouă dacă îmi schimb locul de muncă?", a: "Nu. Potrivit întrebărilor frecvente oficiale, schimbarea ocupației nu necesită o cerere nouă. Un pașaport nou, un nume nou sau o altă cetățenie o necesită, în schimb." },
      { q: "De ce mi-a fost respinsă K-ETA?", a: "K-ETA Center nu comunică motivul exact, deoarece criteriile sunt confidențiale. Dacă doriți să intrați în Coreea, întrebările frecvente trimit la solicitarea unei vize la o ambasadă sau un consulat al Republicii Coreea." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "aplicatia-oficiala-keta",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Aplicația oficială K-ETA: de unde o obțineți și ce permite",
    description:
      "Cererea se depune numai pe k-eta.go.kr sau în aplicația oficială K-ETA a Ministerului Justiției al Republicii Coreea. Ce permite aplicația și ce nu schimbă.",
    related: ["site-oficial-keta", "cum-aplici-keta", "stare-keta", "greseli-frecvente"],
    blocks: [
      {
        p: "Potrivit site-ului oficial K-ETA, cererea poate fi depusă numai pe www.k-eta.go.kr sau în aplicația mobilă numită K-ETA. Aplicația este a doua cale de acces la același sistem, nu un serviciu separat.",
      },
      {
        note: `Cu pașaport românesc, K-ETA este obligatorie și o puteți solicita în această aplicație. România nu se numără printre țările scutite până la ${EXEMPT_UNTIL}.`,
      },
      { h2: "De unde obțineți aplicația" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Căutați „K-ETA”",
          "În Google Play, dezvoltatorul este indicat ca 법무부 (Ministerul Justiției), iar în App Store furnizorul este Ministry of Justice",
          "Descrierea din magazin o prezintă drept aplicația oficială a guvernului Republicii Coreea și indică www.k-eta.go.kr ca site oficial",
          `Descărcarea este gratuită. Taxa K-ETA de ${F.fee} de persoană se plătește la depunerea cererii`,
        ],
      },
      {
        note: "Înainte de instalare, verificați numele furnizorului. Aplicația oficială provine de la Ministerul Justiției al Republicii Coreea.",
      },
      { h2: "Ce simplifică aplicația" },
      {
        p: "Pe site trebuie încărcate o fotografie a feței și o imagine a paginii de date a pașaportului, fiecare în format JPG de cel mult 20 MB. Potrivit întrebărilor frecvente oficiale, aplicația ajustează automat dimensiunile și mărimea fișierului.",
      },
      { h2: "Ce altceva se poate face în aplicație" },
      {
        ul: [
          "Consultarea rezultatului în secțiunea [K-ETA Application Results]",
          "Modificarea datelor călătoriei în secțiunea [Update Travel Information] din fila [Application Results]",
          "Verificarea stării cererii, potrivit întrebărilor frecvente, pe site sau în aplicație",
        ],
      },
      { h2: "Dacă ceva nu funcționează" },
      {
        ul: [
          "Erori de plată în browserul computerului: un anunț oficial recomandă încercarea aplicației K-ETA sau a versiunii mobile a site-ului pe un dispozitiv mobil",
          "Erori în aplicație: potrivit anunțului oficial, dezinstalați și reinstalați aplicația K-ETA",
          "Eroare 3DS (autentificarea titularului cardului): potrivit întrebărilor frecvente, contactați emitentul cardului",
        ],
      },
      { h2: "Ce nu schimbă aplicația" },
      {
        ul: [
          `Taxa de solicitare este de ${F.fee} de persoană (${USD_APPROX}); se poate adăuga un comision pentru plata online, de regulă de aproximativ 3 %. Paginile oficiale nu indică un alt preț pentru aplicație`,
          `Evaluarea durează de regulă cel mult ${DECISION} și nu există procedură de urgență pentru nicio cerere`,
          `K-ETA aprobată este valabilă ${F.validYears} ani, indiferent de calea prin care a fost depusă cererea`,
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
      { q: "Este aplicația K-ETA gratuită?", a: `Descărcarea este gratuită. Taxa de solicitare K-ETA, de ${F.fee} de persoană, se percepe la depunerea cererii.` },
      { q: "Este mai rapid prin aplicație decât prin site?", a: "Paginile oficiale nu precizează acest lucru. Cererile sunt soluționate în ordinea primirii și nu există procedură de urgență." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "site-oficial-keta",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Site-ul oficial K-ETA și cum îl recunoașteți",
    description: `Solicitați K-ETA numai pe www.k-eta.go.kr sau în aplicația oficială K-ETA. Coreea nu a încredințat depunerea cererilor niciunui intermediar. Taxa: ${F.fee} de persoană.`,
    related: ["aplicatia-oficiala-keta", "cost-keta", "cum-aplici-keta", "card-de-sosire-si-e-gates"],
    blocks: [
      {
        p: "Există două căi oficiale de depunere a cererii: site-ul www.k-eta.go.kr și aplicația mobilă numită K-ETA. Site-ul oficial avertizează în privința intermediarilor cu aspect similar și a site-urilor de phishing care, sub pretextul cererii K-ETA sau al soluționării urgente, percep taxe ridicate.",
      },
      { h2: "Nu există intermediari autorizați" },
      {
        p: "Potrivit unui anunț K-ETA, guvernul Republicii Coreea nu a încredințat serviciul de depunere a cererilor K-ETA niciunui intermediar și au fost identificate site-uri neoficiale care percep o taxă de solicitare mai mare. Serviciul de Imigrări al Coreei a reluat acest avertisment în august 2025: niciun intermediar nu a fost autorizat, iar cererile trebuie depuse prin site-ul oficial sau prin aplicația K-ETA.",
      },
      { h2: "Ce percepe site-ul oficial" },
      {
        ul: [
          `${F.fee} de persoană (${USD_APPROX})`,
          "Se poate adăuga un comision pentru plata online, de regulă de aproximativ 3 %",
          "Taxa plătită nu se rambursează, indiferent de rezultat",
          "Carduri acceptate: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay și Alipay+",
          "Pentru cererile depuse după 3 iulie 2023, ora 9:00 (ora Coreei), dovada plății este trimisă automat la adresa de e-mail a solicitantului",
        ],
      },
      { h2: "Cât durează" },
      {
        p: `Potrivit site-ului oficial, evaluarea durează de regulă cel mult ${DECISION} și se poate prelungi dacă se primește un număr neobișnuit de mare de cereri. Cererile sunt soluționate în ordinea primirii; nu există procedură de urgență.`,
      },
      { h2: "Cine administrează site-ul și cum contactați asistența" },
      {
        ul: [
          "Site-ul este administrat de Korea Electronic Travel Authorization (K-ETA) Center din cadrul Ministerului Justiției al Republicii Coreea",
          "K-ETA Center nu oferă, de regulă, asistență telefonică sau în persoană. Întrebările se trimit prin [Ask Us], în coreeană, engleză, thailandeză sau rusă",
          "Formularul de cerere și anunțurile importante sunt disponibile în 10 limbi, însă câmpurile cererii acceptă numai limba engleză",
          "Pe site, utilizatorii neînregistrați pot include într-o singură cerere până la 9 persoane suplimentare, iar cei înregistrați până la 1000",
        ],
      },
      { h2: "Cardul electronic de sosire are propriul site oficial" },
      {
        p: `Serviciul de Imigrări al Coreei avertizează în privința site-urilor false pentru cardul electronic de sosire (e-Arrival card). Singurul site oficial în acest scop este www.e-arrivalcard.go.kr; orice site care solicită date de plată în acest scop nu este un serviciu oficial. Cu pașaport românesc și K-ETA aprobată nu trebuie să prezentați cardul de sosire. Trebuie să îl prezinte, online pe acest site sau pe hârtie, călătorii români care intră fără K-ETA pentru că au ${F.ketaChildMaxAge} ani sau mai puțin ori ${F.ketaSeniorMinAge} ani sau mai mult, sau pentru că au viză.`,
      },
      {
        note: `Acest ghid este independent și nu este site-ul oficial. Nu primim cereri și nici plăți. Solicitați K-ETA numai pe ${F.officialHost} sau în aplicația K-ETA.`,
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
      { q: "Există un intermediar K-ETA autorizat oficial?", a: "Nu. Guvernul coreean precizează că nu a încredințat soluționarea cererilor K-ETA niciunui intermediar." },
      { q: "Pot suna la K-ETA Center?", a: "K-ETA Center nu oferă, de regulă, asistență telefonică sau în persoană. Folosiți [Ask Us] pe site-ul oficial." },
    ],
  },

  /* ── news ── */
  {
    slug: "noutati-keta",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Noutăți K-ETA: scutirea prelungită până la ${EXEMPT_UNTIL} și modificările anterioare`,
    description: `La 23 noiembrie 2026 a fost anunțată prelungirea scutirii de K-ETA până la ${EXEMPT_UNTIL}; România nu este vizată. Modificările oficiale din 2021 încoace.`,
    related: ["scutire-keta-2027", "intrebari-keta", "card-de-sosire-si-e-gates"],
    blocks: [
      {
        p: "Această pagină rezumă modificările K-ETA publicate pe paginile oficiale ale guvernului coreean, de fiecare dată cu data indicată de pagina oficială. Este actualizată la fiecare revizuire a acestor pagini; data ultimei revizuiri este indicată mai sus.",
      },
      { h2: `23 noiembrie 2026: scutirea prelungită până la ${EXEMPT_UNTIL}` },
      {
        ul: [
          `Scutirea temporară a fost prelungită cu încă un an. Perioada prelungită se întinde de la 1 ianuarie 2027 până la ${EXEMPT_UNTIL} (ora Coreei)`,
          "Prelungirea se aplică țărilor și regiunilor care beneficiază în prezent de scutire. Anunțul nu le enumeră; călătorilor scutiți li se afișează un mesaj la scanarea paginii de date a pașaportului în cerere",
          "Călătorii scutiți pot totuși solicita K-ETA și plăti taxa, de exemplu pentru a nu mai prezenta cardul de sosire",
          "Autorizațiile K-ETA deja aprobate rămân valabile până la expirare. Taxele plătite nu se rambursează",
        ],
      },
      {
        note: "Pentru călătorii cu pașaport românesc, această prelungire nu schimbă nimic: România nu se află pe lista țărilor scutite, iar K-ETA rămâne obligatorie.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23 decembrie 2025: scutirea prelungită pentru tot anul 2026" },
      {
        ul: [
          "Ministerul Justiției a prelungit scutirea temporară cu încă un an pentru a sprijini turismul; perioada prelungită a cuprins tot anul 2026 (ora Coreei)",
          "Călătorii scutiți care doreau să beneficieze de avantajele autorizației K-ETA, de exemplu să nu prezinte cardul de sosire, o puteau solicita, plătind taxa",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `După ${EXEMPT_UNTIL}` },
      {
        p: "Anunțul din 23 noiembrie 2026 acoperă perioada până la sfârșitul anului 2027 și nu precizează ce va urma. Dacă nu va avea loc o nouă prelungire, călătorii din țările scutite vor avea din nou nevoie de K-ETA începând cu 1 ianuarie 2028. Cine călătorește în jurul acestei date sau ulterior ar trebui să consulte anunțurile K-ETA cu puțin timp înainte de plecare.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Modificări anterioare" },
      {
        ul: [
          "1 septembrie 2021: introducerea K-ETA",
          "1 septembrie 2022: călătorii din cele 112 țări eligibile pentru K-ETA la acea dată au nevoie de K-ETA înainte de îmbarcarea într-un avion sau pe o navă care se îndreaptă din străinătate spre Jeju",
          "9 ianuarie 2023: titularii de pașapoarte diplomatice și de serviciu sunt scutiți de K-ETA",
          `3 iulie 2023: sunt scutiți de K-ETA călătorii fără viză în vârstă de ${F.ketaChildMaxAge} ani sau mai puțin și de ${F.ketaSeniorMinAge} ani sau mai mult, iar valabilitatea se prelungește de la 2 la ${F.validYears} ani. Pentru cererile depuse începând cu ora 9:00 (ora Coreei) din acea zi, dovada plății este trimisă automat prin e-mail`,
          "18 martie 2024: se adaugă ca scop al intrării „Tour (Incentive Travel)”, pentru călătorii și reuniuni de 10 sau mai multe persoane finanțate de o companie",
          "31 august 2025: Serviciul de Imigrări al Coreei deschide pe aeroportul Incheon, temporar până în decembrie, un ghișeu de intrare separat pentru călătorii străini în interes de afaceri",
          "2026 (anunțul din 11 martie 2026): K-ETA Center informează despre întârzieri în livrarea mesajelor către utilizatorii Gmail și solicită folosirea unei alte adrese",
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
        note: "Nu indicăm aici data de început a scutirii temporare și nici datele prelungirilor anterioare anului 2025. Anunțurile mai vechi nu se mai află pe k-eta.go.kr, iar aceste date nu au putut fi verificate pe nicio pagină oficială.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "viza-c3-sedere-scurta",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Viza coreeană de scurtă ședere (C-3): când aveți nevoie de viză în locul K-ETA",
    description:
      "K-ETA respinsă, blocarea cererilor, muncă sau studii: în aceste cazuri calea trece prin viză. Categoriile vizei de scurtă ședere C-3.",
    related: ["keta-respinsa", "durata-sederii-coreea", "greseli-frecvente"],
    blocks: [
      {
        p: "K-ETA există doar pentru călătorii care pot intra în Coreea fără viză. În mai multe situații, paginile oficiale K-ETA trimit în schimb la o viză, solicitată prin intermediul unei ambasade sau al unui consulat al Republicii Coreea.",
      },
      { h2: "Când aveți nevoie de viză" },
      {
        ul: [
          "K-ETA v-a fost respinsă: potrivit întrebărilor frecvente, în acest caz solicitați o viză la cea mai apropiată ambasadă sau cel mai apropiat consulat al Republicii Coreea",
          "Vi se aplică blocarea cererilor (3 sau mai multe cereri în 6 luni) și trebuie să călătoriți în această perioadă",
          "Intenționați să lucrați, să studiați sau să desfășurați o altă activitate remunerată",
          "Cetățenia dumneavoastră nu este scutită de viză: eligibilitatea pentru K-ETA depinde de cetățenia înscrisă pe pagina de date a pașaportului. Acest lucru nu privește pașapoartele românești, care sunt scutite de viză și, prin urmare, folosesc K-ETA",
        ],
      },
      { h2: "Dacă aveți deja viză" },
      {
        p: "Cine are o viză coreeană valabilă nu are nevoie de K-ETA. Potrivit instrucțiunilor oficiale, în cazul unei vize valabile, statutul de ședere și durata acestuia sunt stabilite de viza respectivă, indiferent dacă aveți sau nu și K-ETA.",
      },
      { h2: "Categoriile vizei de scurtă ședere C-3" },
      {
        p: "Pe portalul Korea Visa Portal, „Short Term Visit” este indicată pentru șederi de până la 90 de zile și se împarte în următoarele categorii:",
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
        p: "Visa Navigator descrie Short-Term General (C-3-1) ca fiind categoria pentru vizite la rude, meciuri amicale, participarea la evenimente și reuniuni, cultură și artă, formare generală, cursuri, ceremonii religioase, colectarea de materiale științifice și scopuri similare. Activitățile remunerate și angajarea nu sunt permise.",
      },
      {
        p: "Titularii cardului APEC Business Travel Card primesc la intrare statutul Short-Term Business (C-3-4) și pot rămâne până la 90 de zile.",
      },
      { h2: "Cum depuneți cererea" },
      {
        p: "Visa Navigator indică trei căi: cererea prin intermediul unei misiuni diplomatice a Republicii Coreea în străinătate, cererea de viză electronică și cererea de confirmare a eliberării vizei (Confirmation of Visa Issuance). Calea disponibilă, documentele necesare, taxa și termenul de soluționare depind de cetățenie și de ambasada sau consulatul competent. Înainte de a depune cererea, informați-vă la acestea sau în Visa Navigator.",
      },
      {
        note: "Immigration Contact Center poate fi contactat la numărul +82-1345. Limba română nu se numără printre limbile oferite; vă recomandăm limba engleză, disponibilă între orele 9:00 și 22:00 (ora Coreei).",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Am nevoie de K-ETA dacă am viză coreeană?", a: "Nu. Potrivit întrebărilor frecvente oficiale, titularii unei vize coreene valabile nu au nevoie de K-ETA." },
      { q: "Ce documente sunt necesare pentru viza C-3?", a: "Depinde de cetățenie și de ambasada sau consulatul competent al Republicii Coreea. Informați-vă la acestea sau pe portalul Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-respinsa",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA respinsă: ce urmează?",
    description:
      "O respingere nu înseamnă automat că nu puteți călători, însă calea online este închisă. Care este, în practică, pasul următor.",
    related: ["viza-c3-sedere-scurta", "greseli-frecvente"],
    blocks: [
      {
        p: `Majoritatea cererilor sunt soluționate în ${DECISION}. Dacă rezultatul este o respingere, în practică nu mai puteți intra fără viză și trebuie să solicitați, în schimb, o viză.`,
      },
      {
        note: "Cu pașaport românesc, K-ETA este obligatorie, așa că o respingere vă privește direct: fără K-ETA sau viză nu veți putea zbura spre Coreea.",
      },
      { h2: "O cerere repetată ajută rareori" },
      {
        p: "Cine depune din nou aceleași date primește, de regulă, același rezultat. Dacă ceva a fost introdus greșit, de exemplu numărul pașaportului, data nașterii sau un nume scris altfel decât în pașaport, merită corectat. În caz contrar, calea trece prin solicitarea unei vize la o misiune diplomatică a Republicii Coreea în străinătate.",
      },
      { h2: "Nu călătoriți la întâmplare" },
      {
        p: "Companiile aeriene verifică starea înainte de îmbarcare. Cine ajunge la aeroport cu o respingere în sistem va fi refuzat încă de la check-in, nu abia la frontieră.",
      },
      {
        note: "Respingerea este o decizie privind o anumită cerere, nu o interdicție permanentă. Cererea de viză este evaluată separat, pe baza propriilor documente.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "tranzit-prin-coreea",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Escală în Coreea: aveți nevoie de K-ETA?",
    description:
      "Dacă aveți nevoie de K-ETA la o escală depinde de faptul că treceți sau nu prin controlul de intrare. Șederea în zona de tranzit și intrarea în țară sunt două lucruri diferite.",
    related: ["sosirea-in-coreea", "lichide-si-baterii-externe", "aeroporturi-coreea"],
    blocks: [
      {
        p: "Escala la Incheon este unul dintre cele mai frecvente motive ale acestei întrebări, iar răspunsul depinde de un singur aspect: părăsiți zona internațională de tranzit?",
      },
      { h2: "Dacă rămâneți în zona de tranzit" },
      {
        p: "Cine rămâne în zona internațională de tranzit și se îmbarcă pe zborul de legătură nu intră în Coreea. Prin urmare, nu are nevoie nici de o autorizație de intrare, deoarece intrarea nu are loc.",
      },
      { h2: "Dacă părăsiți aeroportul" },
      {
        p: "Cine trece prin controlul de intrare pentru a-și ridica bagajele de cală, pentru a înnopta în afara aeroportului sau pentru a vizita orașul între două zboruri intră în țară. În acest caz este determinantă K-ETA (sau scutirea în vigoare, pentru țările scutite), la fel ca într-o vacanță.",
      },
      { h2: "La escalele lungi, situația se complică" },
      {
        ul: [
          "Bagajele care nu sunt înregistrate până la destinația finală vă obligă să intrați în țară",
          "O escală cu înnoptare la un hotel din afara aeroportului reprezintă o intrare",
          "O schimbare de terminal care impune trecerea din nou prin controlul de intrare reprezintă o intrare",
        ],
      },
      {
        note: `Lămuriți acest aspect înainte de rezervare, nu la ghișeul de transfer. Cu pașaport românesc, dacă există posibilitatea să părăsiți aeroportul, solicitați K-ETA din timp și aveți autorizația asupra dumneavoastră: este valabilă ${F.validYears} ani, așa că nu se irosește.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "control-la-frontiera-sosire",
    enSlug: "border-questions",
    added: ADDED,
    title: "Ce vă așteaptă la sosirea în Coreea",
    description:
      "Controlul de intrare, carantina și vama sunt trei verificări separate. Cine știe ce urmărește fiecare dintre ele trece în zece minute în loc de o oră.",
    related: ["sosirea-in-coreea", "card-de-sosire-si-e-gates", "medicamente-in-calatorie"],
    blocks: [
      {
        p: "Călătorii care sosesc trec prin trei verificări, de care se ocupă trei autorități diferite. Fiecare întreabă altceva și are propriile formulare.",
      },
      { h2: "1. Controlul de intrare" },
      {
        ul: [
          "Cât timp și unde veți sta",
          "Dacă aveți bilet pentru continuarea călătoriei sau bilet de întoarcere",
          "Scopul vizitei",
          "Amprente și fotografia feței, pentru majoritatea călătorilor care sosesc",
        ],
      },
      {
        p: "Aici se stabilește durata de ședere permisă. O K-ETA valabilă, obligatorie cu pașaport românesc, vă aduce la acest ghișeu; ea nu decide rezultatul.",
      },
      { h2: "2. Carantina" },
      {
        p: `Coreea verifică călătorii care sosesc în privința produselor de origine animală și vegetală. Nu este o formalitate: cine nu le declară riscă, potrivit ${QUARANTINE_LAW}, o amendă de până la ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Vama" },
      {
        p: `Toți călătorii depun o declarație privind bunurile personale. Bunurile peste limita de ${F.customsGoodsAllowance} trebuie vămuite.`,
      },
      { h2: "Ce să aveți pregătit înainte de aterizare" },
      {
        ul: [
          "Adresa completă a cazării în Coreea",
          "Datele zborului de legătură",
          "Un răspuns sincer la întrebarea privind alimentele și plantele din bagaj",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Dacă nu sunteți sigur că trebuie să declarați ceva, declarați. Cine declară ceva ce se dovedește în final permis nu trebuie să se teamă de nicio sancțiune.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "carantina-alimente",
    enSlug: "quarantine",
    added: ADDED,
    title: "Carantina în Coreea: carne, plante și amenda pentru nedeclarare",
    description: `Cine nu declară la sosirea în Coreea produsele de origine animală sau vegetală riscă o amendă de până la ${QUARANTINE_MAX_FINE}.`,
    related: ["sosirea-in-coreea", "medicamente-in-calatorie", "limite-vamale-coreea"],
    blocks: [
      {
        p: "Coreea a înăsprit considerabil carantina la frontieră din cauza pestei porcine africane și a altor boli ale animalelor. Produsele din carne aflate în bagaje reprezintă una dintre căile de răspândire a acestor boli, iar regulile se aplică la sosire.",
      },
      { h2: "Sancțiunea" },
      {
        p: `Cine nu depune declarația de carantină poate fi sancționat, potrivit ${QUARANTINE_LAW}, cu o amendă de până la ${QUARANTINE_MAX_FINE}. Amenda se aplică pentru nedeclararea în sine, nu doar pentru bunurile care se dovedesc interzise.`,
      },
      { h2: "Ce trebuie să declarați" },
      {
        ul: [
          "Carne și produse din carne de orice fel, inclusiv afumate, uscate sau conservate",
          "Produse lactate și ouă",
          "Fructe și legume proaspete, semințe și nuci",
          "Plante, pământ și obiecte cu pământ aderent",
          "Animale vii și tot ce a fost folosit pentru animale",
        ],
      },
      { h2: "Ce consideră călătorii inofensiv, dar nu este" },
      {
        ul: [
          "Mezeluri sau carne uscată cumpărate pe aeroportul de plecare",
          "Mâncare de casă pregătită de familie",
          "Carnea deshidratată din pachetele de tăiței instant",
          "Fructe din avion",
        ],
      },
      { h2: "Regula care vă protejează" },
      {
        p: "Declararea nu costă nimic. Dacă produsul este permis, îl păstrați; dacă nu, este distrus și problema este rezolvată. Amenda se aplică celui care nu declară, așa că tăcerea nu este niciodată cea mai bună opțiune.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "limite-vamale-coreea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Limitele vamale la intrarea în Coreea",
    description: `Limita generală este de ${F.customsGoodsAllowance}, cu limite separate pentru alcool, tutun și parfum. Persoanele sub ${F.customsAgeMin} ani nu beneficiază de limita pentru alcool și tutun.`,
    related: ["sosirea-in-coreea", "bani-si-bacsis-coreea", "rambursare-taxe-coreea", "fumat-vape-alcool"],
    blocks: [
      {
        p: "Vama și carantina sunt două lucruri diferite. Carantina urmărește dacă un produs prezintă un risc sanitar; vama, dacă trebuie plătite taxe vamale. Ambele se declară la sosire, iar trecerea printr-o verificare nu înseamnă îndeplinirea celeilalte.",
      },
      { h2: "Limitele" },
      {
        ul: [
          `Bunuri în general: valoare totală de ${F.customsGoodsAllowance}`,
          `Alcool: în total până la ${F.customsAlcoholLitres} litri și ${F.customsAlcoholValue}, calculat separat de limita generală`,
          `Tutun: ${F.customsCigarettes} de țigarete`,
          `Parfum: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Pragul de vârstă" },
      {
        p: `Călătorii sub ${F.customsAgeMin} ani, vârstă calculată după anul nașterii, nu după data zilei de naștere, nu beneficiază de limita pentru alcool și tutun. Aici greșesc familiile care contează pe folosirea limitei unui copil adolescent.`,
      },
      { h2: "Dacă depășiți limita" },
      {
        p: "Declarați. Taxele vamale și impozitele se calculează pentru suma care depășește limita. Nedeclararea bunurilor peste limită este o problemă separată, independentă de taxa în sine, și costă mai mult.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "În limită intră și cumpărăturile din magazinele duty-free făcute în drum spre Coreea. Achiziția în zona securizată nu le scutește de limită.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "iesire-si-reintrare",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Ieșirea din Coreea și revenirea cu aceeași K-ETA",
    description: `K-ETA este valabilă ${F.validYears} ani pentru intrări multiple; nu trebuie solicitată înaintea fiecărei călătorii. La fiecare intrare, durata de ședere este stabilită din nou.`,
    related: ["sosirea-in-coreea", "rambursare-taxe-coreea", "lichide-si-baterii-externe"],
    blocks: [
      {
        p: `K-ETA este valabilă ${F.validYears} ani și pentru intrări multiple. Prin urmare, ieșirile scurte din Coreea urmate de revenire nu necesită o cerere nouă. Fiecare intrare este însă evaluată separat, iar autoritatea de frontieră stabilește de fiecare dată durata de ședere permisă.`,
      },
      {
        note: `Cu pașaport românesc aveți nevoie de K-ETA și pentru aceste călătorii și o puteți folosi în mod repetat pe aceeași, cât timp este valabilă. Potrivit paginii oficiale a țărilor eligibile, durata de ședere pentru pașapoartele românești este de ${STAY_ROMANIA}.`,
      },
      { source: SRC_STAY },
      { h2: "Ce nu se resetează" },
      {
        ul: [
          "Scutirea de viză în sine: un regim de 30 de zile nu se transformă, prin intrări repetate, într-o ședere permanentă",
          "Valabilitatea K-ETA: se încheie în continuare la data inițială",
          "Evidența modului în care ați folosit-o până acum",
        ],
      },
      { h2: "Vizitele repetate atrag atenția" },
      {
        p: "La fel ca majoritatea țărilor, Coreea consideră intrarea fără viză o intrare în scop de vizită. Cine iese din țară pentru câteva zile și revine de fiecare dată când expiră durata de ședere permisă este înregistrat în sistem, iar autoritatea de frontieră poate refuza intrarea chiar și cu o K-ETA valabilă.",
      },
      { h2: "Ce să aveți pregătit la reintrare" },
      {
        ul: [
          "Bilet pentru continuarea călătoriei sau bilet de întoarcere",
          "Adresa cazării în Coreea",
          "Dovezi că vă veți întoarce acasă: loc de muncă, studii, familie",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "autorizatii-de-calatorie-comparate",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Ce autorizație de călătorie vă trebuie? NZeTA, eVisitor, K-ETA, ESTA și altele, comparate",
    description:
      "Denumiri asemănătoare, reguli foarte diferite. Ce sistem se aplică fiecărei destinații, cât costă și ce greșeli apar din confundarea lor.",
    related: ["cost-keta", "durata-sederii-coreea", "site-oficial-keta"],
    blocks: [
      {
        p: "Privite din exterior, autorizațiile electronice de călătorie par interschimbabile. Nu sunt. Fiecare țară administrează propriul sistem, cu propria listă de țări eligibile, propriul preț și propria concepție despre natura documentului: unele autorizații sunt vize, altele în mod explicit nu.",
      },
      {
        p: `Această pagină arată ce reprezintă fiecare. Pentru Coreea de Sud este K-ETA, care costă ${F.fee}.`,
      },
      {
        note: "O regulă este valabilă peste tot: cererea se depune pe site-ul guvernului respectiv, iar niciun intermediar nu poate grăbi decizia. Site-urile care percep de câteva ori taxa oficială completează pentru dumneavoastră același formular.",
      },
      { h2: "Coreea de Sud: K-ETA" },
      {
        p: `Costă ${F.fee} și este valabilă ${F.validYears} ani. Unele cetățenii beneficiază de o scutire temporară până la ${EXEMPT_UNTIL}, însă România nu se numără printre ele: cu pașaport românesc, K-ETA este necesară. Cât timp puteți rămâne stabilește regimul de scutire de viză al cetățeniei dumneavoastră, nu K-ETA în sine: de regulă ${STAY_RANGE}.`,
      },
      { h2: "Noua Zeelandă: NZeTA" },
      {
        p: "O autorizare prealabilă pentru pașapoartele scutite de viză, nu o viză. Prețul are două componente: taxa de solicitare și o contribuție separată pentru protecția mediului și turism. De aceea, sumele totale diferă de la o sursă la alta.",
      },
      { h2: "Australia: eVisitor sau ETA" },
      {
        p: "Australia folosește două sisteme, în funcție de pașaport. eVisitor (subclass 651) este o viză și este gratuită. ETA (subclass 601) este alternativa cu plată și se solicită în aplicația oficială.",
      },
      { h2: "Regatul Unit: ETA" },
      {
        p: "Se aplică vizitelor de până la 6 luni în Regatul Unit, Jersey, Guernsey și Insula Man. GOV.UK indică un preț de 20 £. Se solicită prin serviciul oficial.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Statele Unite: ESTA, și Canada: eTA" },
      {
        p: "Ambele țări administrează sisteme comparabile pentru călătorii scutiți de viză. Nu indicăm aici taxele acestora, deoarece la data redactării acestei pagini sumele actuale nu au putut fi verificate în surse oficiale, iar un preț învechit este mai rău decât niciunul. Verificați-le direct pe site-urile oficiale, și numai acolo.",
      },
      {
        ul: [
          "Statele Unite: esta.cbp.dhs.gov",
          "Canada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Greșelile care chiar costă bani" },
      {
        ul: [
          "Să presupuneți că o singură autorizație acoperă o călătorie prin mai multe țări. Fiecare destinație trebuie evaluată separat, inclusiv escala la care părăsiți aeroportul.",
          "Să presupuneți că este o viză. Unele autorizații sunt vize, altele nu, iar diferența determină ce aveți voie să faceți în țara de destinație.",
          "Să presupuneți că prețul este final. Mai multe sisteme percep o contribuție suplimentară sau o sumă diferită în funcție de modul de depunere a cererii.",
          "Să solicitați printr-un intermediar plătit, crezând că va fi mai rapid. Este același formular și aceeași decizie.",
        ],
      },
      { h2: "Verificați propriul pașaport, nu un rezumat" },
      {
        p: "Listele țărilor eligibile se schimbă, iar cine are două pașapoarte primește adesea două răspunsuri diferite. Fiecare dintre sistemele de mai sus oferă o modalitate oficială de verificare. Folosiți-o pentru pașaportul cu care călătoriți efectiv.",
      },
    ],
  },
];
