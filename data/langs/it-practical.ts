import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Italiano – pagine pratiche dopo l'arrivo (traduzione di data/pages-practical.ts sul modello di de-practical.ts, 2026-12-19).
 * Lettori: titolari di passaporto italiano. Registro: impersonale / forme di cortesia.
 * L'Italia è esente dalla K-ETA fino a EXEMPT_UNTIL (avviso K-ETA del 23-11-2026) → carta di arrivo necessaria;
 * l'Italia è nell'elenco dei 42 Paesi e-gate.
 * ⚠️ Numeri solo tramite F. Non cambiare i fatti – solo la lingua.
 * ⚠️ Nessuna affermazione su patente italiana, accordi sanitari Italia–Corea o avvisi della Farnesina.
 * ⚠️ 1345 e 1330: l'italiano non è tra le lingue → consigliare l'inglese.
 * Fatti e fonti: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Grafie localizzate. ⚠️ I valori corrispondono a FACTS (non inserire altri dati). */
const EXEMPT_UNTIL = "31 dicembre 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 marzo 2026"; // = F.egateSince
const POWERBANK_SINCE = "20 aprile 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 litro"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12 ottobre 2026";
/** Pagina aggiunta il 2026-11-15 (aeroporti-corea), verificata sulle fonti ufficiali in quella data */
const CHECKED_NEW = "15 novembre 2026";
/** Pagina che riporta la data di fine esenzione, verificata il 2026-12-19 */
const CHECKED_EXEMPT = "19 dicembre 2026";
const ADDED = "2026-12-19";

export const itPractical: PracticalPack = {
  ui: { faq: "Domande frequenti", source: "Fonte", related: "Altri argomenti" },
  articles: [
    {
      slug: "arrivo-in-corea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Arrivo in Corea: guida pratica per titolari di K-ETA e viaggiatori esenti",
      description:
        "La K-ETA consente l'imbarco. Ciò che viene dopo – carta di arrivo, e-gate, denaro, rimborso IVA, trasporti, salute, emergenze – verificato sulle fonti ufficiali.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["carta-di-arrivo-e-e-gate", "esenzione-keta-2027", "durata-soggiorno-corea"],
      blocks: [
        {
          p: `Una K-ETA – oppure l'esenzione temporanea, che fino al ${EXEMPT_UNTIL} vale per molte cittadinanze, Italia compresa – risolve una sola questione: se è possibile imbarcarsi su un volo per la Corea senza visto. Per i passaporti italiani la K-ETA non è quindi necessaria fino a quella data; salvo un'ulteriore proroga, dovrebbe tornare obbligatoria dal 1° gennaio 2028. Né la K-ETA né l'esenzione dicono che cosa accade in aeroporto, che cosa si può portare, come pagare, come spostarsi o che cosa fare se qualcosa va storto. Di questo trattano queste pagine. Ciascuna è stata verificata presso l'autorità coreana competente e rimanda ad essa.`,
        },
        { h2: "Alla frontiera" },
        { links: ["carta-di-arrivo-e-e-gate", "controllo-frontiera-arrivo", "quarantena-alimenti", "franchigie-doganali-corea", "esenzione-keta-2027", "medicinali-in-viaggio", "viaggiare-con-bambini", "passaporto-e-dati"] },
        { h2: "Denaro" },
        { links: ["denaro-e-mance", "rimborso-iva-corea"] },
        { h2: "Spostamenti e connessione" },
        { links: ["aeroporti-corea", "trasporti-e-t-money", "guidare-in-corea", "telefono-e-sim", "prese-e-tensione", "festivita-corea"] },
        { h2: "Salute e sicurezza" },
        { links: ["assistenza-sanitaria-corea", "numeri-emergenza-corea", "fumo-svapo-alcol"] },
        { h2: "Volo di ritorno" },
        { links: ["liquidi-e-power-bank", "uscita-e-rientro", "durata-soggiorno-corea"] },
        {
          note: "Argomento per cui non abbiamo scritto una pagina dedicata: la validità del passaporto. La legge coreana richiede un passaporto valido; non abbiamo trovato una validità residua minima ufficiale per chi entra senza visto. Compagnie aeree e Paesi di transito possono applicare regole proprie: è opportuno informarsi presso di loro.",
        },
      ],
    },
    {
      slug: "aeroporti-corea",
      enSlug: "major-airports",
      added: ADDED,
      title: "I principali aeroporti internazionali della Corea: Incheon, Gimpo, Gimhae e Jeju",
      description:
        "Verificare il terminal di Incheon sul biglietto elettronico, prevedere 1–2 ore per l'ingresso prima di prenotare le coincidenze e usare solo le aree taxi ufficiali.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["arrivo-in-corea", "carta-di-arrivo-e-e-gate", "transito-in-corea", "trasporti-e-t-money"],
      blocks: [
        {
          p: "La maggior parte dei visitatori internazionali arriva all'Incheon International Airport, gestito dalla Incheon International Airport Corporation. Gimpo, Gimhae (Busan) e Jeju sono gestiti dalla Korea Airports Corporation.",
        },
        { h2: "Incheon: due terminal" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Per il Terminal 2 sono indicate, tra le altre, Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan e Delta Air Lines",
            "Per il Terminal 1 sono indicate, tra le altre, Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines e altre compagnie straniere",
            "Informazioni: 1577-2600 (ore 7–22, tutto l'anno)",
          ],
        },
        {
          note: "Secondo l'aeroporto di Incheon, il terminal effettivo può essere diverso a causa di voli in code-share e di altri accordi tra compagnie aeree. Il terminal va verificato sul biglietto elettronico.",
        },
        { h2: "Arrivo a Incheon" },
        {
          ul: [
            "Chi arriva al Concourse (edificio satellite) raggiunge il terminal con il treno navetta (in servizio 24 ore su 24)",
            "Segue il controllo di frontiera. Secondo le istruzioni dell'aeroporto di Incheon, solo gli stranieri non registrati compilano la carta di arrivo; la guida K-ETA precisa che i titolari di una K-ETA non devono presentarla. Con passaporto italiano e senza K-ETA, quindi, la carta di arrivo va compilata",
            "Dopo il controllo di frontiera si scende con la scala mobile al piano terra, al ritiro bagagli",
          ],
        },
        { h2: "Da Incheon alla città" },
        {
          ul: [
            "L'aeroporto di Incheon raccomanda di calcolare 1–2 ore dopo l'atterraggio per le formalità d'ingresso quando si prenotano mezzi pubblici",
            "Le stazioni dell'Airport Railroad (AREX) si trovano nel Transportation Center, al piano interrato 1 di ciascun terminal. Secondo la mappa della linea, dal Terminal 1 all'aeroporto di Gimpo occorrono circa 44 minuti; a Gimpo si può cambiare per le linee 5 e 9 della metropolitana, la Gimpo Goldline e la Seohae Line",
            "L'AREX collega anche i due terminal: circa 6 minuti, 1.050 won – il tragitto è a pagamento",
            "I biglietti dell'autobus si acquistano al Terminal 1 all'interno, accanto alle uscite 4 e 9, e all'esterno vicino alle uscite 4, 6, 7, 8, 11 e 13",
            "Taxi: l'aeroporto di Incheon avverte che sono frequenti l'adescamento abusivo e le tariffe eccessive da parte di call-van che si presentano come taxi, e consiglia di utilizzare le aree taxi ufficiali",
            "Consegna bagagli (T-Luggage): sportello di fronte ai banchi check-in B al 3° piano del Terminal 1 e di fronte ai banchi check-in H al 3° piano del Terminal 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seul)" },
        {
          p: "Il Gimpo International Airport si trova al 112 di Haneul-gil, Gangseo-gu, Seul, e ha terminal separati per i voli nazionali e internazionali. La stazione Gimpo Airport collega l'Airport Railroad con le linee 5 e 9 della metropolitana, la Gimpo Goldline e la Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Il Gimhae International Airport si trova a Gangseo-gu, Busan. Un nuovo terminal internazionale è stato inaugurato nell'ottobre 2007 e ampliato nel luglio 2017. L'autobus limousine per Seomyeon e Bujeon parte da entrambi i terminal, internazionale e nazionale, dalla fermata 3 al piano terra.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Il Jeju International Airport si trova al 2 di Gonghang-ro, Jeju-si, Jeju-do. L'autobus limousine 600 ferma davanti al gate 5",
            `Dal 1° settembre 2022 i viaggiatori dei Paesi ammessi alla K-ETA devono ottenere una K-ETA prima di imbarcarsi su un aereo o una nave diretti a Jeju dall'estero, salvo che non si applichi loro un'esenzione, come nel resto della Corea. Per i passaporti italiani è attualmente il caso fino al ${EXEMPT_UNTIL}`,
            "Esiste inoltre per Jeju un'esenzione dal visto specifica per turismo e transito con volo o nave internazionale diretti, con un soggiorno di 30 giorni limitato all'isola. Alcune cittadinanze ne sono escluse; l'elenco è pubblicato sul Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "La registrazione agli e-gate il giorno dell'arrivo – possibile anche per chi viaggia con passaporto italiano – è spiegata nella pagina dedicata alla carta di arrivo e agli e-gate.",
        },
      ],
      faq: [
        { q: "A quale terminal di Incheon si arriva?", a: "Dipende dalla compagnia aerea e, per i voli in code-share, può variare. Secondo l'aeroporto di Incheon, il terminal va verificato sul biglietto elettronico." },
        { q: "Come ci si sposta tra il Terminal 1 e il Terminal 2 di Incheon?", a: "Con l'Airport Railroad. L'aeroporto di Incheon indica circa 6 minuti e una tariffa di 1.050 won; il tragitto è a pagamento." },
      ],
    },
    {
      slug: "carta-di-arrivo-e-e-gate",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Carta di arrivo ed e-gate in Corea: chi compila che cosa, chi passa più rapidamente",
      description: `Senza K-ETA si compila la carta di arrivo (online da ${F.earrivalDaysBefore} giorni prima). Dal ${EGATE_SINCE} i viaggiatori dai ${F.egateMinAge} anni di ${F.egateCountries} Paesi possono usare gli e-gate.`,
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "viaggiare-con-bambini", "esenzione-keta-2027"],
      blocks: [
        {
          p: "Due elementi determinano come si svolge l'arrivo in Corea, e nessuno dei due è la K-ETA in sé: se occorre presentare una carta di arrivo e se si possono utilizzare i varchi automatici anziché gli sportelli presidiati.",
        },
        { h2: "Chi deve presentare la carta di arrivo" },
        {
          p: "In linea di principio ogni straniero presenta una carta di arrivo al momento dell'ingresso in Corea. L'eccezione principale per i visitatori è una K-ETA valida: chi ne è titolare ed entra senza visto non deve compilarla. Tutti gli altri sì – anche coloro che non hanno bisogno della K-ETA. Per chi viaggia con passaporto italiano, attualmente, ciò significa: compilare la carta di arrivo.",
        },
        {
          ul: [
            `Cittadini dei Paesi con esenzione temporanea dalla K-ETA (fino al ${EXEMPT_UNTIL}, tra cui l'Italia) – carta necessaria`,
            `Minori fino a ${F.ketaChildMaxAge} anni e adulti dai ${F.ketaSeniorMinAge} anni, esenti dalla K-ETA per età – carta necessaria`,
            "Titolari di un visto – carta necessaria (anche se hanno anche una K-ETA, ma entrano con il visto)",
            "Titolari di una K-ETA valida che entrano senza visto – nessuna carta",
          ],
        },
        {
          note: "È l'unico vantaggio pratico di richiedere una K-ETA pur essendo esenti: secondo le autorità coreane, i viaggiatori esenti possono comunque presentare domanda, pagare la tariffa ed evitare così la carta di arrivo. Se ne valga la spesa è una scelta personale: la carta in sé è gratuita e si compila in pochi minuti.",
        },
        { h2: "La e-Arrival card (carta di arrivo elettronica)" },
        {
          ul: [
            `Si compila su e-arrivalcard.go.kr a partire da ${F.earrivalDaysBefore} giorni prima dell'arrivo, calcolati secondo l'ora coreana e incluso il giorno di arrivo (arrivo il giorno 31: invio il 29, il 30 o il 31)`,
            "È gratuita. Il sito ufficiale funziona nel browser su computer e smartphone; non esiste un'app",
            "Ha lo stesso valore della carta cartacea, che resta disponibile per chi la preferisce",
            `Scade ${F.earrivalValidHours} ore dopo l'invio e con il controllo di frontiera: per ogni ingresso se ne compila una nuova`,
            "Si può compilare anche dopo l'atterraggio, purché non si sia ancora raggiunto lo sportello del controllo di frontiera",
            "È un sistema diverso dalla K-ETA. I siti che offrono entrambe a pagamento non sono ufficiali",
          ],
        },
        { source: { label: "Ministero della Giustizia coreano — guida alla e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Ministero della Giustizia coreano — chi deve compilare la e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Impronte digitali e foto" },
        {
          p: `Agli stranieri dai ${F.biometricsMinAge} anni in su vengono rilevate all'ingresso le impronte di entrambi gli indici e scattata una foto del volto. I minori di ${F.biometricsMinAge} anni ne sono esentati.`,
        },
        { source: { label: "Korea Immigration Service — verifica delle impronte digitali degli stranieri", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "E-gate all'arrivo per i visitatori" },
        {
          p: `Dal ${EGATE_SINCE} i visitatori dai ${F.egateMinAge} anni in su che entrano senza visto, provenienti da ${F.egateCountries} Paesi e regioni, possono registrarsi all'arrivo e utilizzare poi i varchi automatici di ingresso. L'Italia è tra questi: l'elenco comprende gli Stati dell'UE e dell'area Schengen e inoltre, tra gli altri, Regno Unito, Canada, Giappone, Taiwan, Hong Kong, Macao, Singapore, Emirati Arabi Uniti, Messico, Australia e Nuova Zelanda. Gli Stati Uniti non vi figurano.`,
        },
        {
          ul: [
            "Gli sportelli di registrazione si trovano nelle sale arrivi degli aeroporti di Incheon (Terminal 1 e 2) e di Jeju",
            "La procedura: scansione del passaporto, registrazione delle impronte digitali, registrazione del volto – poi il passaggio al varco",
            "Una volta registrati, si possono usare i varchi anche nei viaggi successivi, anche in altri aeroporti",
          ],
        },
        { h2: "E-gate in uscita" },
        {
          p: `All'uscita è più semplice: i visitatori di breve durata dai ${F.egateMinAge} anni in su possono utilizzare gli e-gate di uscita senza registrazione preventiva.`,
        },
        { source: { label: `Comunicato stampa del Ministero della Giustizia coreano, 16 marzo 2026 — e-gate all'arrivo aperti a ${F.egateCountries} Paesi (in coreano, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "L'uso di un e-gate non modifica il soggiorno. La durata consentita continua a dipendere dall'esenzione dal visto prevista per il proprio Paese, e non è la K-ETA a dare accesso ai varchi.",
        },
      ],
      faq: [
        {
          q: "Serve la carta di arrivo anche se l'Italia è esente dalla K-ETA?",
          a: "Sì. I viaggiatori con esenzione temporanea, così come minori e anziani esenti per età, devono presentare una carta di arrivo – online (e-Arrival card) o cartacea. Ne sono dispensati soltanto i titolari di una K-ETA valida che entrano senza visto.",
        },
        {
          q: "I cittadini italiani possono usare gli e-gate all'arrivo in Corea?",
          a: `Sì. L'Italia è tra i ${F.egateCountries} Paesi e regioni i cui cittadini che entrano senza visto, dai ${F.egateMinAge} anni in su, possono dal ${EGATE_SINCE} registrarsi all'arrivo a Incheon o a Jeju e utilizzare poi i varchi. Gli Stati Uniti non sono nell'elenco.`,
        },
        {
          q: "La e-Arrival card è la stessa cosa della K-ETA?",
          a: `No. La e-Arrival card è una dichiarazione d'ingresso gratuita valida per un solo ingresso; la K-ETA è un'autorizzazione di viaggio a pagamento valida fino a ${F.validYears} anni. Il sito ufficiale lo precisa espressamente.`,
        },
      ],
    },
    {
      slug: "liquidi-e-power-bank",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Volo di ritorno dalla Corea: la regola dei ${LIQUID_ML} e al massimo ${F.powerBankMax} power bank`,
      description: `Bagaglio a mano: liquidi in contenitori fino a ${LIQUID_ML} in una busta da ${LIQUID_BAG}. Dal ${POWERBANK_SINCE} al massimo ${F.powerBankMax} power bank a persona, senza ricarica a bordo.`,
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "rimborso-iva-corea", "medicinali-in-viaggio"],
      blocks: [
        {
          p: "Le regole sui liquidi ai controlli di sicurezza degli aeroporti coreani sono quelle internazionali già note. La novità del 2026 riguarda i power bank: la Corea applica ora una delle regole più severe, che è stata adottata come standard internazionale.",
        },
        { h2: "Liquidi nel bagaglio a mano (voli internazionali)" },
        {
          ul: [
            `Ogni contenitore al massimo ${LIQUID_ML} – conta la capacità del contenitore, non la quantità rimasta all'interno`,
            `Tutti i contenitori in una busta di plastica trasparente e richiudibile da non più di ${LIQUID_BAG} a persona`,
            "Rientrano anche gli alimenti liquidi o in gel – compresi gochujang e kimchi",
            "Sui voli nazionali all'interno della Corea non c'è alcun limite per i liquidi",
          ],
        },
        { h2: "Eccezioni" },
        {
          ul: [
            `Articoli per neonati e bambini fino a ${F.babyItemsMaxAge} anni – latte, acqua, succhi, omogeneizzati, salviette umidificate – nella quantità necessaria per il volo`,
            `Medicinali liquidi oltre ${LIQUID_ML} (per esempio l'insulina) con certificato medico o ricetta in coreano o in inglese, nella quantità necessaria a bordo; il resto va nel bagaglio da stiva`,
            "Liquidi acquistati al duty free in qualsiasi quantità, ma solo nella busta sigillata del duty free, non aperta fino all'imbarco sul volo per la destinazione finale",
          ],
        },
        {
          note: "In caso di scalo in un altro aeroporto si applicano le regole di quell'aeroporto, e i liquidi possono esservi ritirati anche se Incheon li ha lasciati passare. Prima di acquistare al duty free per un volo in coincidenza è opportuno informarsi presso la compagnia aerea.",
        },
        { source: { label: "Incheon International Airport — oggetti vietati e soggetti a limitazioni (in coreano)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — domande frequenti sugli oggetti soggetti a limitazioni (in coreano)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Power bank dal ${POWERBANK_SINCE}` },
        {
          ul: [
            `Al massimo ${F.powerBankMax} power bank a persona, ciascuno non oltre ${F.powerBankWh}`,
            "I power bank tra 100 e 160 Wh richiedono l'approvazione della compagnia aerea; oltre 160 Wh non sono ammessi",
            "Solo nel bagaglio a mano – nel bagaglio da stiva i power bank non sono ammessi",
            "A bordo il power bank non può essere ricaricato né usato per ricaricare il telefono o altri dispositivi",
          ],
        },
        {
          p: "La Corea ha introdotto la regola dopo l'incendio di un power bank a bordo di un aereo di Air Busan nel gennaio 2025. L'Organizzazione dell'aviazione civile internazionale (ICAO) l'ha recepita il 27 marzo 2026 nelle proprie norme sulle merci pericolose. Alcuni Paesi applicano già regole più severe: è opportuno verificare i limiti della propria compagnia aerea anche per il volo di ritorno.",
        },
        { source: { label: "Ministero del Territorio, delle Infrastrutture e dei Trasporti coreano — regole sui power bank, 8 aprile 2026 (in coreano)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Talvolta si legge che gli aeroporti coreani avrebbero allentato il limite per i liquidi grazie a nuovi scanner. Sui siti del Ministero dei Trasporti e dell'aeroporto di Incheon non abbiamo trovato conferma: vi è ancora indicata la regola dei ${LIQUID_ML}, ed è su questa che conviene basarsi.`,
        },
      ],
      faq: [
        {
          q: "Si può portare il kimchi nel bagaglio a mano?",
          a: `Solo in contenitori fino a ${LIQUID_ML} nella busta da ${LIQUID_BAG} – l'aeroporto di Incheon lo considera un alimento liquido. Quantità maggiori vanno nel bagaglio da stiva.`,
        },
        {
          q: "Quanti power bank si possono portare su un volo in partenza dalla Corea?",
          a: `Dal ${POWERBANK_SINCE}: fino a ${F.powerBankMax} a persona, ciascuno non oltre ${F.powerBankWh}, solo nel bagaglio a mano, e durante il volo non possono essere né ricaricati né utilizzati.`,
        },
      ],
    },
    {
      slug: "denaro-e-mance",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Denaro in Corea: won, carte, mance e contanti oltre ${F.cashDeclareOver}`,
      description: `Le carte sono accettate quasi ovunque, i mercati chiedono spesso contanti, la mancia non è in uso. Contanti e assegni oltre ${F.cashDeclareOver} vanno dichiarati all'ingresso.`,
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "rimborso-iva-corea", "trasporti-e-t-money"],
      blocks: [
        { p: "La valuta della Corea è il won (KRW, ₩). Esistono banconote da 1.000, 5.000, 10.000 e 50.000 won e monete da 10, 50, 100 e 500 won." },
        { h2: "Carte e contanti" },
        {
          ul: [
            "Secondo la Korea Tourism Organization, Visa, Mastercard, American Express, JCB e UnionPay sono accettate nella maggior parte dei negozi, degli alberghi e dei grandi magazzini",
            "Nei mercati tradizionali e presso le bancarelle di strada si accettano spesso solo contanti: è bene averne con sé",
            "Le carte trasporti prepagate ricaricabili come T-money funzionano anche come mezzo di pagamento negli esercizi convenzionati che espongono il logo della carta",
            "Il cambio si effettua presso una banca o un cambiavalute autorizzato; le banche sono di norma aperte nei giorni feriali dalle 9 alle 16",
          ],
        },
        { source: { label: "Korea Tourism Organization — valuta e cambio", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Mance" },
        {
          p: "La Korea Tourism Organization è chiara: in Corea la mancia non è né necessaria né attesa. L'acqua aggiuntiva e il rabbocco dei contorni al ristorante sono gratuiti.",
        },
        { source: { label: "Korea Tourism Organization — la cucina coreana", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Oltre ${F.cashDeclareOver} al seguito` },
        {
          p: `Se valuta estera, banconote in won e assegni – compresi gli assegni bancari in won – portati con sé superano complessivamente ${F.cashDeclareOver}, occorre dichiararlo alla dogana all'ingresso. Si barra il punto 3 della dichiarazione doganale e si indica l'importo; la dogana rilascia un attestato di dichiarazione. L'attestato non può più essere rilasciato dopo aver lasciato l'area d'ingresso: la dichiarazione va quindi fatta all'arrivo.`,
        },
        {
          ul: [
            "Si tratta di un obbligo di dichiarazione, non di un limite – si può portare di più, purché lo si dichiari",
            `In caso di mancata dichiarazione si rischia una sanzione amministrativa fino a ${F.cashAdminFineMax}`,
            `Se l'importo non dichiarato supera ${F.cashCriminalOver}, si tratta di un reato (fino a un anno di reclusione o una multa)`,
            "All'uscita i visitatori possono esportare, senza nuova dichiarazione, fino all'importo dichiarato all'ingresso",
          ],
        },
        { source: { label: "Korea Customs Service — dichiarazione di valuta estera", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Legge sulle transazioni valutarie (Foreign Exchange Transactions Act) (in coreano)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Nei ristoranti coreani si lascia la mancia?", a: "No. Secondo la Korea Tourism Organization, in Corea la mancia non è né necessaria né attesa." },
        {
          q: "Quanto contante si può portare in Corea?",
          a: `Non esiste un limite massimo. Se però valuta estera, banconote in won e assegni superano complessivamente ${F.cashDeclareOver}, l'importo va dichiarato alla dogana all'ingresso.`,
        },
      ],
    },
    {
      slug: "rimborso-iva-corea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Rimborso IVA in Corea: da ${F.taxRefundMin} – anche direttamente in negozio`,
      description: `I visitatori ottengono il rimborso dell'IVA a partire da ${F.taxRefundMin} per acquisto. Subito in negozio: sotto ${F.immediateRefundPerPurchase} per acquisto, ${F.immediateRefundTotal} per viaggio.`,
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "denaro-e-mance", "liquidi-e-power-bank"],
      blocks: [
        {
          p: "In Corea i prezzi includono l'IVA. I visitatori stranieri possono ottenerne il rimborso per le merci che portano con sé al rientro, a condizione di acquistare in un negozio tax free aderente e che le merci lascino la Corea entro i termini.",
        },
        { h2: "Chi ne ha diritto" },
        {
          ul: [
            "I non residenti in Corea – la Korea Tourism Organization li descrive come stranieri che soggiornano in Corea per meno di sei mesi",
            "Non ne hanno diritto i residenti in Corea, le imprese, il personale diplomatico e militare di stanza in Corea",
          ],
        },
        { h2: "Le regole" },
        {
          ul: [
            `Almeno ${F.taxRefundMin} per acquisto (imposta inclusa) in un negozio che offre il tax free shopping`,
            `Le merci devono lasciare la Corea entro ${F.taxRefundExportMonths} mesi dall'acquisto`,
            "Sono esclusi i prodotti del tabacco, i medicinali che danno dipendenza e le merci soggette a divieto di importazione o esportazione",
          ],
        },
        { h2: "Rimborso immediato in negozio" },
        {
          p: `Molti negozi detraggono l'imposta direttamente alla cassa. Ciò è possibile solo se ogni singolo acquisto è inferiore a ${F.immediateRefundPerPurchase} e se gli acquisti con rimborso immediato non superano complessivamente ${F.immediateRefundTotal} nel corso del viaggio. Oltre tali soglie il rimborso va richiesto successivamente.`,
        },
        { h2: "Rimborso in aeroporto o in città" },
        {
          ul: [
            "All'uscita dalla Corea occorre tenere pronti passaporto, scontrini e merci (non aperte e non usate) – la dogana può chiedere di vederli",
            "Negli aeroporti dotati di chioschi doganali si inseriscono al chiosco i dati del passaporto e degli scontrini; ci si reca allo sportello doganale solo se si viene selezionati per un controllo",
            `Gli sportelli di rimborso in città accettano scontrini fino a ${F.downtownRefundCap} ciascuno; negli aeroporti e nei terminal dei traghetti non c'è un limite`,
          ],
        },
        { source: { label: "Korea Customs Service — rimborso dell'imposta", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — duty free e rimborso dell'imposta", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Norme speciali sull'IVA per i turisti stranieri – decreto presidenziale (in coreano)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "L'importo del rimborso va chiesto in negozio, non a una guida: dipende dall'acquisto e dall'operatore del rimborso, e non abbiamo trovato una tabella ufficiale da riportare.",
        },
      ],
      faq: [
        { q: "Da quale importo si ha diritto al rimborso IVA in Corea?", a: `Da ${F.taxRefundMin} per acquisto, imposta inclusa, in un negozio tax free aderente.` },
        {
          q: "Si può ottenere il rimborso subito in negozio?",
          a: `Sì, nei negozi che offrono questo servizio – se l'acquisto è inferiore a ${F.immediateRefundPerPurchase} e i rimborsi immediati del viaggio non superano complessivamente ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "medicinali-in-viaggio",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Portare medicinali in Corea: che cosa va autorizzato prima del viaggio",
      description: `Medicinali comuni: fino a ${F.medsBottles} confezioni o ${F.medsMonths} mesi di terapia. Farmaci per l'ADHD, codeina, sonniferi e altre sostanze controllate solo con autorizzazione.`,
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "assistenza-sanitaria-corea", "liquidi-e-power-bank"],
      blocks: [
        {
          p: "La maggior parte dei viaggiatori porta qualche confezione di medicinali comuni e non deve preoccuparsi di nulla. Una minoranza porta invece qualcosa che per la legge coreana è una sostanza controllata – spesso un farmaco del tutto ordinario nel proprio Paese – e per questo serve un'autorizzazione prima del viaggio, non una dichiarazione in aeroporto.",
        },
        { h2: "Medicinali comuni per uso personale" },
        {
          ul: [
            `Fino a ${F.medsBottles} confezioni o fino a ${F.medsMonths} mesi di terapia secondo la posologia prescritta`,
            `Rientrano nella franchigia doganale di ${F.customsGoodsAllowance} – non si aggiungono ad essa`,
            "Alcuni farmaci che la dogana considera a rischio di abuso (per esempio alcuni medicinali per la disfunzione erettile) sono limitati a una ricetta di un medico coreano",
          ],
        },
        { source: { label: "Dogana di Incheon — medicinali all'ingresso (in coreano)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Medicinali con principi attivi stupefacenti o psicotropi" },
        {
          p: "Se un medicinale contiene un principio attivo stupefacente o psicotropo, la legge coreana lo tratta come tale – anche se nel proprio Paese è da banco o prescritto da un medico. Chi lo introduce senza previa autorizzazione del Ministero per la sicurezza degli alimenti e dei farmaci (MFDS) può essere perseguito penalmente.",
        },
        {
          p: "La dogana coreana cita, tra gli altri, questi principi attivi:",
        },
        {
          ul: [
            "Codeina, morfina, ossicodone, tapentadolo, metadone",
            "Metilfenidato e anfetamine – farmaci diffusi per l'ADHD",
            "Zolpidem, alprazolam, diazepam, lorazepam, clonazepam – sonniferi e ansiolitici",
            "Destrometorfano – presente in alcuni medicinali per tosse e raffreddore",
          ],
        },
        { h2: "Come ottenere l'autorizzazione" },
        {
          ul: [
            "Va richiesta prima del viaggio, online presso il MFDS tramite il portale nedrug.mfds.go.kr (domanda di importazione di stupefacenti per uso terapeutico personale)",
            "Servono una copia dei documenti di viaggio, un documento con il medicinale, la quantità, la durata del soggiorno e lo scopo, e una diagnosi medica (di una struttura sanitaria coreana o estera) – oppure un'autorizzazione all'esportazione rilasciata dal governo del Paese di partenza",
            "La regola vale allo stesso modo per coreani e stranieri",
          ],
        },
        { source: { label: "Korea Customs Service — medicinali con principi attivi stupefacenti (in coreano)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministero per la sicurezza degli alimenti e dei farmaci (MFDS) — importazione di stupefacenti per uso terapeutico personale", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Cannabis e CBD" },
        {
          p: "L'introduzione in Corea di qualsiasi prodotto a base di cannabis – compresi olio di CBD e cartucce per sigarette elettroniche – è un reato. Ciò vale anche se nel proprio Paese tali prodotti sono legali.",
        },
        {
          note: "Non sappiamo quanto tempo impieghi il MFDS per decidere: non pubblica tempi di trattamento. Conviene presentare la domanda il prima possibile e, in caso di dubbio sul fatto che un principio attivo sia controllato, informarsi presso il MFDS prima della partenza.",
        },
      ],
      faq: [
        {
          q: "Si possono portare in Corea i farmaci per l'ADHD?",
          a: "Metilfenidato e anfetamine sono sostanze controllate in Corea. Prima del viaggio occorre un'autorizzazione del Ministero per la sicurezza degli alimenti e dei farmaci, da richiedere online con una diagnosi medica.",
        },
        {
          q: "L'olio di CBD è consentito in Corea?",
          a: "No. Secondo la dogana coreana, l'introduzione di qualsiasi prodotto a base di cannabis, compresi olio di CBD e cartucce per sigarette elettroniche, è un reato.",
        },
      ],
    },
    {
      slug: "fumo-svapo-alcol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Fumo, sigarette elettroniche e alcol in Corea: dai ${F.customsAgeMin} anni per anno di nascita, ${F.smokingFine} di sanzione`,
      description: `Alcol e tabacco sono acquistabili dall'anno in cui si compiono ${F.customsAgeMin} anni. Fumare o svapare dove è vietato costa ${F.smokingFine}. Limite di alcolemia: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "guidare-in-corea", "denaro-e-mance"],
      blocks: [
        { h2: "L'età minima" },
        {
          p: `La vendita di alcol e tabacco ai minori di ${F.customsAgeMin} anni è vietata. In Corea si calcola in base all'anno di nascita: dal 1° gennaio dell'anno in cui si compiono ${F.customsAgeMin} anni si è considerati adulti a questo fine. I venditori devono verificare età e identità: è bene avere con sé il passaporto.`,
        },
        { source: { label: "Legge sulla tutela dei minori (Juvenile Protection Act) (in coreano)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Dove non si può fumare" },
        {
          p: "Gran parte degli spazi pubblici è per legge libera dal fumo. La legge sulla promozione della salute (National Health Promotion Act) dichiara interi edifici aree non fumatori, tra cui:",
        },
        {
          ul: [
            "Aree di attesa e banchine di aeroporti, stazioni ferroviarie e autostazioni, passaggi sotterranei e mezzi di trasporto di maggiori dimensioni",
            "Alberghi e altre strutture ricettive turistiche",
            "Ristoranti, caffè e panetterie oltre una determinata superficie",
            "Ospedali, scuole e bagni pubblici",
            "Altri luoghi stabiliti dai comuni con regolamento – spesso parchi, fermate dell'autobus e strade",
          ],
        },
        {
          p: `Chi fuma in un'area non fumatori paga una sanzione di ${F.smokingFine} (nelle zone stabilite dai comuni fino a tale importo).`,
        },
        { h2: "Anche le sigarette elettroniche" },
        {
          p: "Dal 24 aprile 2026 la legge coreana considera tabacco anche i prodotti a base di nicotina naturale o sintetica. Il Ministero della Salute conferma che le sigarette elettroniche con nicotina sintetica sono soggette agli stessi divieti delle sigarette.",
        },
        { source: { label: "Ministero della Salute e del Welfare coreano — sigarette elettroniche con nicotina sintetica, 23 giugno 2026 (in coreano)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Legge sulla promozione della salute (National Health Promotion Act) (in coreano)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alcol in pubblico" },
        {
          p: "Non esiste un divieto nazionale di consumare alcol in pubblico. I comuni possono istituire con regolamento zone in cui l'alcol è vietato, con sanzioni fino a 100.000 won: in parchi e luoghi simili è bene prestare attenzione alla segnaletica.",
        },
        { h2: "Alcol alla guida" },
        {
          p: `Il limite è una concentrazione di alcol nel sangue dello ${BAC} e vale per le biciclette come per le automobili.`,
        },
        { source: { label: "Codice della strada coreano (Road Traffic Act) (in coreano)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Per l'introduzione in Corea di sigarette e alcol vale la franchigia doganale (${F.customsCigarettes} sigarette; alcol fino a ${F.customsAlcoholLitres} litri e ${F.customsAlcoholValue}); i viaggiatori sotto i ${F.customsAgeMin} anni non hanno franchigia per nessuno dei due.`,
        },
      ],
      faq: [
        { q: "Da quale età si può bere alcol in Corea?", a: `Dai ${F.customsAgeMin} anni, calcolati in base all'anno di nascita: dal 1° gennaio dell'anno in cui si compiono ${F.customsAgeMin} anni si possono acquistare alcol e tabacco.` },
        { q: "Si può svapare dove è vietato fumare?", a: "No. Le sigarette elettroniche, compresi i liquidi con nicotina sintetica, sono considerate tabacco e non possono essere usate nelle aree non fumatori." },
      ],
    },
    {
      slug: "viaggiare-con-bambini",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `In Corea con bambini: fino a ${F.ketaChildMaxAge} anni nessuna K-ETA, ma la carta di arrivo sì`,
      description: `I minori che il giorno dell'ingresso hanno al massimo ${F.ketaChildMaxAge} anni non necessitano della K-ETA, ma della carta di arrivo. Che cosa vale per le famiglie alla frontiera e in volo.`,
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "carta-di-arrivo-e-e-gate", "liquidi-e-power-bank", "esenzione-keta-2027"],
      blocks: [
        { h2: "K-ETA: esenzione per età" },
        {
          p: `Dal 3 luglio 2023 i viaggiatori che il giorno dell'ingresso in Corea hanno ${F.ketaChildMaxAge} anni o meno – oppure ${F.ketaSeniorMinAge} anni o più – sono esenti dall'obbligo di K-ETA. Conta l'età il giorno dell'ingresso: chi compie 18 anni prima dell'arrivo necessita di una propria K-ETA, a meno che la sua cittadinanza non rientri nell'esenzione temporanea fino al ${EXEMPT_UNTIL}, come attualmente per i passaporti italiani.`,
        },
        { source: { label: "K-ETA — avviso sull'esenzione per età (in coreano)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "La carta di arrivo resta obbligatoria" },
        {
          p: "Poiché i minori esenti non hanno una K-ETA, devono presentare una carta di arrivo – online tramite la e-Arrival card o in forma cartacea. I minori di 14 anni non possono essere il richiedente principale, quindi un genitore compila la carta per la famiglia; le registrazioni di gruppo per più di 9 persone sono possibili solo da computer.",
        },
        {
          p: "Secondo l'avviso ufficiale K-ETA, i viaggiatori esenti per età possono comunque richiedere una K-ETA (e pagare la tariffa) se desiderano avvalersi dei suoi vantaggi, come l'esonero dalla carta di arrivo.",
        },
        { source: { label: "Ministero della Giustizia coreano — chi deve compilare la e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Al controllo di frontiera" },
        {
          ul: [
            `I minori di ${F.biometricsMinAge} anni non rilasciano impronte digitali né foto del volto all'ingresso`,
            `Gli e-gate all'arrivo sono riservati ai visitatori dai ${F.egateMinAge} anni in su – le famiglie spesso si dividono: gli adulti al varco, i bambini allo sportello presidiato`,
          ],
        },
        { h2: "Sul volo di ritorno" },
        {
          p: `Gli articoli per bambini fino a ${F.babyItemsMaxAge} anni – latte, acqua, succhi, omogeneizzati, salviette umidificate – possono essere portati in cabina oltre il limite dei ${LIQUID_ML}, nella quantità necessaria per il volo.`,
        },
        {
          note: "Non abbiamo trovato un obbligo ufficiale coreano di presentare un consenso dei genitori quando un minore viaggia da solo o con un solo genitore. Le compagnie aeree o le autorità del Paese di partenza possono comunque richiederlo: è opportuno informarsi presso di loro.",
        },
      ],
      faq: [
        { q: "Mio figlio ha bisogno della K-ETA per la Corea?", a: `No, se il giorno dell'ingresso ha ${F.ketaChildMaxAge} anni o meno. Chi ha 18 anni compiuti il giorno dell'ingresso ne necessita una propria – salvo che la cittadinanza sia temporaneamente esente, come per i passaporti italiani fino al ${EXEMPT_UNTIL}.` },
        { q: "Mio figlio ha bisogno della carta di arrivo?", a: "Sì. I minori senza K-ETA presentano una carta di arrivo; un genitore può compilarla per loro sul sito della e-Arrival card." },
      ],
    },
    {
      slug: "trasporti-e-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Spostarsi in Corea: T-money, autobus senza contanti e la Climate Card di Seul",
      description: "Una carta prepagata vale quasi ovunque. Molti autobus non accettano contanti e dal 1° ottobre 2026 la Climate Card di Seul vale solo all'interno di Seul.",
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "denaro-e-mance", "telefono-e-sim"],
      blocks: [
        {
          p: "La Corea è uno dei pochi Paesi in cui con un'unica carta prepagata si può viaggiare quasi ovunque in autobus, metropolitana e taxi. Per i visitatori, acquistarne una il primo giorno è la cosa più utile.",
        },
        { h2: "Carte T-money ed EZL" },
        {
          ul: [
            "Secondo la Korea Tourism Organization, le carte T-money ed EZL funzionano praticamente su tutti i mezzi pubblici della Corea: metropolitana, autobus urbani, autobus espressi e interurbani, taxi e treni",
            "Si acquistano nei minimarket di tutto il Paese e agli sportelli informazioni della metropolitana di Seul (linee 1–8); la carta in sé costa 3.000–5.000 won",
            "Si ricaricano ai distributori automatici della metropolitana o nei minimarket",
            "Chi paga con la carta ottiene lo sconto per il cambio tra autobus e metropolitana; chi paga in contanti no",
          ],
        },
        { source: { label: "Korea Tourism Organization — carte trasporti", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Molti autobus non accettano contanti" },
        {
          p: "Le città coreane stanno passando a un servizio di autobus senza contanti. Seul indica 183 linee senza contanti (gennaio 2026), mentre altri autobus di Seul accettano ancora contanti. Secondo la Korea Tourism Organization, tutti gli autobus urbani di Incheon, Daegu e Gwangju sono senza contanti. Anche le regole sui cambi gratuiti variano da città a città: Seul consente fino a quattro cambi gratuiti, Busan due.",
        },
        { source: { label: "Comune di Seul — linee di autobus senza contanti, gennaio 2026 (in coreano)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — autobus urbani", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Biglietti di breve durata della Climate Card di Seul" },
        {
          ul: [
            "Biglietti a corse illimitate da 1, 2, 3, 5 o 7 giorni, con prezzi da 5.000 a 20.000 won, su una carta fisica che costa 3.000 won",
            "Il biglietto decorre dalla ricarica – non è possibile caricarlo in anticipo per una data successiva",
            "Dal 1° ottobre 2026 vale per la metropolitana all'interno di Seul, per gli autobus urbani e di quartiere immatricolati a Seul (compresi notturni e circolari) e per la discesa ai Terminal 1 e 2 dell'aeroporto di Incheon",
            "Le aree fuori Seul prima incluse – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju e altre – non sono più comprese",
            "Dal 17 marzo 2026 i nuovi distributori automatici delle linee 1–8 della metropolitana di Seul accettano carte Visa e Mastercard estere per l'acquisto e la ricarica del biglietto, con una commissione media del 3,7 %",
          ],
        },
        { source: { label: "Comune di Seul — ambito di validità dei biglietti Climate Card dal 1° ottobre 2026 (in coreano)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Comune di Seul — carte estere ai distributori automatici dal 17 marzo 2026 (in coreano)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Alcune pagine in inglese, anche ufficiali, descrivono ancora il vecchio ambito di validità della Climate Card e affermano che le carte estere non possono essere utilizzate. Le informazioni aggiornate sono quelle dei comunicati del Comune di Seul dell'ottobre 2026 indicati sopra.",
        },
      ],
      faq: [
        { q: "La T-money funziona anche fuori Seul?", a: "Sì. Secondo la Korea Tourism Organization, le carte T-money ed EZL funzionano praticamente su tutti i mezzi pubblici del Paese, anche su taxi e treni." },
        { q: "In Corea si può pagare l'autobus in contanti?", a: "Non sempre. Molti autobus urbani sono senza contanti – 183 linee a Seul e, secondo la Korea Tourism Organization, tutti gli autobus urbani di Incheon, Daegu e Gwangju. Conviene procurarsi prima una carta trasporti." },
      ],
    },
    {
      slug: "telefono-e-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM o eSIM in Corea: non dimenticare il passaporto",
      description: "Gli operatori mobili coreani devono verificare l'identità – per i visitatori tramite passaporto. Dove trovare SIM prepagate ed eSIM e che cosa cambia nel 2026.",
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "trasporti-e-t-money", "numeri-emergenza-corea"],
      blocks: [
        { h2: "Dove acquistarla" },
        {
          ul: [
            "I centri roaming degli operatori mobili coreani nei principali aeroporti internazionali – Incheon, Gimpo, Gimhae e Jeju – vendono SIM prepagate (USIM) e consegnano le SIM ordinate online",
            "Al Terminal 1 di Incheon tutti e tre gli operatori hanno centri roaming aperti 24 ore su 24 al piano arrivi",
            "Anche le grandi catene di minimarket vendono USIM fisiche, ma la disponibilità varia da punto vendita a punto vendita",
            "Le eSIM si acquistano online e si attivano tramite codice QR – è bene verificare prima che il telefono supporti la eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — elettricità e comunicazioni", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — servizi di telecomunicazione", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "La verifica dell'identità è obbligatoria per legge" },
        {
          p: "La legge coreana obbliga gli operatori mobili a verificare l'identità di chiunque sottoscriva un'utenza – anche tramite rivenditori e negozi – e consente loro di rifiutare il contratto in caso di diniego. Per gli stranieri il passaporto è uno dei documenti ammessi. Va quindi portato con sé al momento dell'acquisto della SIM.",
        },
        { source: { label: "Decreto attuativo della legge sulle telecomunicazioni, articolo 37-7 (in coreano)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Che cosa è cambiato nel 2026" },
        {
          ul: [
            "La Corea sta rendendo più rigorosa l'attivazione delle utenze mobili per contrastare le frodi. Dal 6 luglio 2026 viene introdotta gradualmente una verifica del volto per le attivazioni con carta d'identità o patente coreana",
            "Secondo il Ministero della Scienza e delle TIC, il numero di utenze che uno straniero può attivare con un passaporto è stato ridotto da due a una",
            "La verifica fotografica dovrebbe essere estesa nel secondo semestre 2026 ai documenti d'identità per stranieri e nel 2027 ai passaporti",
          ],
        },
        { source: { label: "Ministero della Scienza e delle TIC coreano — misure contro l'uso illecito delle utenze mobili, 30 giugno 2026 (in coreano)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Non indichiamo prezzi e non raccomandiamo operatori. Se una determinata eSIM solo dati chieda il passaporto dipende dal prodotto; la verifica dell'identità prevista dalla legge si applica ai contratti con gli operatori mobili coreani.",
        },
      ],
      faq: [
        { q: "Serve il passaporto per acquistare una SIM in Corea?", a: "Sì. La legge coreana obbliga gli operatori mobili a verificare l'identità dei clienti, e per gli stranieri il passaporto è un documento ammesso." },
        { q: "Si può acquistare una SIM all'aeroporto di Incheon?", a: "Sì. I centri roaming degli operatori a Incheon vendono SIM prepagate; al Terminal 1 tutti e tre gli operatori hanno centri aperti 24 ore su 24 al piano arrivi." },
      ],
    },
    {
      slug: "prese-e-tensione",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Prese e tensione in Corea: 220 V, 60 Hz, due spinotti tondi",
      description: "Le prese coreane: due spinotti tondi, 220 volt, 60 hertz. Le spine europee a due spinotti tondi entrano di norma senza adattatore – che cosa verificare sul caricabatterie.",
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "telefono-e-sim"],
      blocks: [
        {
          p: "La tensione standard in Corea è di 220 volt a 60 hertz, e le prese domestiche hanno due fori tondi. Una pagina turistica della città di Gangneung indica queste prese come tipo C e F – le stesse diffuse in gran parte dell'Europa continentale, per esempio in Germania, Francia, Austria, Spagna e Grecia.",
        },
        { h2: "Che cosa significa per i propri dispositivi" },
        {
          ul: [
            "Le spine a due spinotti tondi dell'Europa continentale (tipo C e F) entrano di norma senza adattatore",
            "Le spine a tre spinotti in linea (tipo L, diffuse in Italia) non sono previste da queste prese: per esse serve un adattatore",
            "Le spine a lamelle piatte – come nel Regno Unito, negli Stati Uniti, nella Cina continentale, a Taiwan e in molti altri Paesi – richiedono un adattatore",
            "Conviene controllare l'etichetta del caricabatterie: se riporta INPUT 100–240V funziona a 220 V. Se riporta solo 110 V o 120 V, non è progettato per la tensione coreana",
            "Gli alberghi talvolta prestano o vendono adattatori; si trovano anche negli aeroporti, nei negozi più grandi e nei minimarket",
          ],
        },
        { source: { label: "Korea Tourism Organization — elettricità e comunicazioni", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Regolamento di attuazione della legge sull'energia elettrica, allegato 3 – tensione e frequenza standard (in coreano, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Che prese ci sono in Corea?", a: "Prese per spine a due spinotti tondi (tipo C e F) – come nella maggior parte dei Paesi dell'Europa continentale. La tensione è di 220 V a 60 Hz." },
        { q: "Serve un adattatore in Corea per le spine italiane?", a: "Per le spine a due spinotti tondi (tipo C e F) di norma no. Le spine a tre spinotti in linea (tipo L) richiedono invece un adattatore. In ogni caso va controllata sull'etichetta del caricabatterie l'indicazione INPUT: con 100–240 V funziona a 220 V." },
      ],
    },
    {
      slug: "festivita-corea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Festività in Corea: la parte restante del 2026 e l'anno 2027",
      description: "Le festività ufficiali della Corea per la fine del 2026 e tutto il 2027, con Seollal, Chuseok e giorni festivi sostitutivi – e due festività introdotte nel 2026.",
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "trasporti-e-t-money", "durata-soggiorno-corea"],
      blocks: [
        {
          p: "Le festività coreane sono stabilite per legge, e quelle del calendario lunare cambiano data ogni anno. Il governo pubblica il calendario ufficiale di ciascun anno nella Gazzetta ufficiale. Due modifiche del 2026 sono importanti: la Festa dei lavoratori (1° maggio) è diventata giorno festivo, così come tutte le feste nazionali – quindi anche la Festa della Costituzione (17 luglio) è tornata festiva.",
        },
        { h2: "Parte restante del 2026" },
        { ul: ["Venerdì 25 dicembre — Natale"] },
        { h2: "2027 (calendario ufficiale)" },
        {
          ul: [
            "1° gennaio (ven) — Capodanno",
            "6–8 febbraio (sab–lun) — Seollal (Capodanno lunare), con festivo sostitutivo il 9 febbraio (mar)",
            "1° marzo (lun) — Giornata del Movimento per l'indipendenza",
            "1° maggio (sab) — Festa dei lavoratori, festivo sostitutivo il 3 maggio (lun)",
            "5 maggio (mer) — Giornata dei bambini",
            "13 maggio (gio) — Compleanno di Buddha",
            "6 giugno (dom) — Giornata della memoria dei caduti (nessun festivo sostitutivo)",
            "17 luglio (sab) — Festa della Costituzione, festivo sostitutivo il 19 luglio (lun)",
            "15 agosto (dom) — Festa della Liberazione, festivo sostitutivo il 16 agosto (lun)",
            "14–16 settembre (mar–gio) — Chuseok",
            "3 ottobre (dom) — Festa della Fondazione nazionale, festivo sostitutivo il 4 ottobre (lun)",
            "9 ottobre (sab) — Giornata dell'Hangeul, festivo sostitutivo l'11 ottobre (lun)",
            "25 dicembre (sab) — Natale, festivo sostitutivo il 27 dicembre (lun)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — calendario ufficiale 2027, avviso nella Gazzetta ufficiale 2026-0078 (in coreano)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Regolamento sulle festività degli uffici pubblici (in coreano)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Che cosa aspettarsi intorno a Seollal e Chuseok" },
        {
          p: "Le due grandi festività del calendario lunare durano tre giorni ciascuna, e molte persone tornano allora nei luoghi d'origine. Se il viaggio cade in quel periodo, conviene prenotare con largo anticipo trasporti e alloggio. La legge stabilisce le festività degli uffici pubblici e rimette i giorni lavorativi delle imprese private alla normativa sul lavoro: l'apertura di un determinato negozio o ristorante dipende quindi dall'esercizio stesso. È bene informarsi in anticipo.",
        },
        {
          note: "Il governo può istituire con decisione del Consiglio dei ministri ulteriori festività straordinarie, talvolta con breve preavviso. Se ne verrà annunciata una per il 2027, aggiorneremo questa pagina.",
        },
      ],
      faq: [
        { q: "Quando cade Chuseok nel 2027?", a: "Dal 14 al 16 settembre 2027 (da martedì a giovedì), secondo il calendario ufficiale pubblicato nella Gazzetta ufficiale." },
        { q: "Quando cade Seollal (Capodanno lunare) nel 2027?", a: "Dal 6 all'8 febbraio 2027, con un giorno festivo sostitutivo martedì 9 febbraio, perché uno dei giorni cade di domenica." },
      ],
    },
    {
      slug: "guidare-in-corea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Guidare in Corea: con il permesso internazionale di guida, per un anno",
      description: `La sola patente nazionale non basta: i visitatori guidano con il permesso internazionale di guida, per un anno dall'ingresso. Guida a destra, limite di alcolemia ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "fumo-svapo-alcol", "numeri-emergenza-corea"],
      blocks: [
        {
          p: "La regola che sorprende molti: in Corea la sola patente nazionale non consente di guidare. L'autorità coreana per la sicurezza stradale (Road Traffic Authority) lo afferma espressamente.",
        },
        { h2: "Che cosa serve" },
        {
          ul: [
            "Un permesso internazionale di guida (IDP) rilasciato ai sensi della Convenzione di Ginevra del 1949 o della Convenzione di Vienna del 1968 sulla circolazione stradale, oppure",
            "Un IDP o una patente riconosciuti in base a un accordo bilaterale tra la Corea e il Paese di rilascio",
            "È valido un anno dalla data di ingresso in Corea e solo per le categorie di veicoli indicate",
            "Consente di noleggiare un'automobile, ma non di guidare un veicolo commerciale come un taxi o un autocarro a noleggio",
          ],
        },
        {
          note: "Sul riconoscimento della propria patente possono esservi indicazioni più specifiche delle autorità del proprio Paese: è opportuno consultare anche gli avvisi di viaggio del proprio Ministero degli Esteri e chiedere conferma alla società di noleggio o alla Road Traffic Authority prima della partenza.",
        },
        { source: { label: "Codice della strada coreano, articolo 96 (in coreano)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — patenti estere (in coreano)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Noleggiare un'auto" },
        {
          p: "Secondo la Korea Tourism Organization, le società di noleggio richiedono un IDP, il passaporto e una carta di credito intestata al conducente, e i conducenti devono avere più di 21 anni. Alcune chiedono anche di vedere la patente nazionale: è bene averla con sé. Si tratta di condizioni delle società, non di obblighi di legge; conviene verificarle con la società presso cui si prenota.",
        },
        { source: { label: "Korea Tourism Organization — guidare in Corea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Regole della strada" },
        {
          ul: [
            "Si guida a destra",
            "Tutti gli occupanti devono allacciare la cintura di sicurezza, su tutti i sedili; i bambini piccoli necessitano di un seggiolino",
            `Il limite di alcolemia è una concentrazione di alcol nel sangue dello ${BAC} e vale anche per la bicicletta. Su richiesta della polizia è obbligatorio sottoporsi all'etilometro`,
            "Conducenti e passeggeri di motocicli devono indossare il casco",
            "Le distanze sono in chilometri, le velocità in km/h",
          ],
        },
      ],
      faq: [
        { q: "Si può guidare in Corea con la propria patente nazionale?", a: "Non da sola. Secondo la Road Traffic Authority, una patente rilasciata all'estero non è sufficiente di per sé. I visitatori necessitano di un permesso internazionale di guida conforme alla Convenzione di Ginevra o di Vienna, oppure riconosciuto in base a un accordo bilaterale." },
        { q: "Per quanto tempo è valido in Corea un permesso internazionale di guida?", a: "Un anno dalla data di ingresso in Corea (Codice della strada coreano, articolo 96)." },
      ],
    },
    {
      slug: "assistenza-sanitaria-corea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Assistenza sanitaria in Corea: le cure sono a proprio carico, quindi serve un'assicurazione",
      description: "I turisti non sono coperti dall'assicurazione sanitaria nazionale coreana. Ospedali con interpreti, il numero giusto da chiamare e perché l'assicurazione di viaggio è importante.",
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "numeri-emergenza-corea", "medicinali-in-viaggio"],
      blocks: [
        { h2: "Nessuna copertura pubblica per i turisti" },
        {
          p: "L'assicurazione sanitaria nazionale coreana (National Health Insurance) copre gli stranieri solo dopo la registrazione come residenti (registrazione degli stranieri) e un determinato periodo di permanenza in Corea, oppure se lavorano per un datore di lavoro coreano. Chi entra senza visto o con una K-ETA non è assicurato e paga le cure di tasca propria.",
        },
        {
          p: "Non abbiamo trovato alcun accordo che garantisca ai turisti cure gratuite o a costo ridotto in Corea. È quindi vivamente consigliata un'assicurazione sanitaria di viaggio che copra anche il rimpatrio. Per le raccomandazioni rivolte ai viaggiatori del proprio Paese è opportuno consultare gli avvisi di viaggio del proprio Ministero degli Esteri.",
        },
        { source: { label: "Legge sull'assicurazione sanitaria nazionale, articolo 109 (in coreano)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Ospedali con interpreti" },
        {
          p: "Molti grandi ospedali coreani dispongono di un International Health Care Center con personale che parla inglese e altre lingue e assiste per appuntamenti e cure. La Korea Tourism Organization ne pubblica l'elenco, tra cui Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital e Seoul St. Mary's. Operano in orario d'ufficio nei giorni feriali – di notte e nel fine settimana ci si rivolge a un pronto soccorso.",
        },
        { source: { label: "Korea Tourism Organization — emergenze e cliniche internazionali", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Quale numero chiamare" },
        {
          ul: [
            "119 — ambulanza (e vigili del fuoco)",
            "1339 — la linea attiva 24 ore su 24 dell'Agenzia coreana per il controllo e la prevenzione delle malattie (KDCA) per domande sulle malattie e in caso di sospetta malattia infettiva. Non è un numero per l'ambulanza. Gli stranieri vengono assistiti tramite una chiamata a tre con il 1330 o il 1345",
            "1330 — Korea Travel Helpline, per interpretariato e informazioni turistiche (+82-2-1330 dall'estero)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — call center 1339 (in coreano)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "I medicinali portati con sé sono una questione a parte: per alcuni comuni farmaci soggetti a prescrizione serve un'autorizzazione prima del viaggio. Si veda la pagina sul trasporto di medicinali.",
        },
      ],
      faq: [
        { q: "Le cure sono gratuite per i turisti in Corea?", a: "No. I visitatori di breve durata non sono coperti dall'assicurazione sanitaria nazionale coreana e pagano le cure di tasca propria; è quindi vivamente consigliata un'assicurazione sanitaria di viaggio." },
        { q: "Il 1339 è un numero di emergenza?", a: "Non per l'ambulanza. Il 1339 è la linea dell'agenzia per il controllo delle malattie per domande sulle malattie e in caso di sospetta infezione. Per un'ambulanza si chiama il 119." },
      ],
    },
    {
      slug: "numeri-emergenza-corea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Numeri di emergenza in Corea: 112, 119 e assistenza in inglese",
      description: "112 per la polizia, 119 per vigili del fuoco e ambulanza. Quali linee offrono interpretariato (l'italiano non è previsto), l'app Emergency Ready e gli allarmi sul telefono.",
      checked: CHECKED,
      practical: true,
      related: ["arrivo-in-corea", "assistenza-sanitaria-corea", "telefono-e-sim"],
      blocks: [
        { h2: "I numeri" },
        {
          ul: [
            "112 — polizia",
            "119 — vigili del fuoco e ambulanza",
            "1339 — domande sulle malattie infettive (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: informazioni turistiche, interpretariato e reclami, per telefono o in chat (+82-2-1330 dall'estero)",
            "1345 — Immigration Contact Center del Ministero della Giustizia coreano (+82-2-1345 dall'estero)",
          ],
        },
        { source: { label: "Korea Tourism Organization — emergenze", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Assistenza nella propria lingua" },
        {
          ul: [
            "1345: coreano, cinese e inglese dalle 9 alle 22; vietnamita, thai, giapponese, mongolo, indonesiano/malese, francese, bengalese, urdu, russo, nepalese, khmer, birmano, tedesco, spagnolo, filippino, arabo e singalese dalle 9 alle 18. L'italiano non è tra le lingue disponibili: si consiglia di usare l'inglese. Le chiamate sono a pagamento",
            "112: da marzo 2024 la linea della polizia offre 24 ore su 24 interpretariato in inglese e cinese tramite una chiamata a tre",
            "1330: la Korea Tourism Organization indica inglese, giapponese, cinese, russo, vietnamita, thai, malese e indonesiano – non l'italiano",
            "Il 119 accetta segnalazioni anche via SMS, con foto o video: utile quando parlare è difficile",
          ],
        },
        { source: { label: "Korean Culture and Information Service — interpretariato 24 ore su 24 per il 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (in coreano)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "App Emergency Ready e allarmi sul telefono" },
        {
          p: "L'app Emergency Ready del governo coreano mostra gli allarmi per calamità, i rifugi, i pronto soccorso e i posti di polizia più vicini, oltre a guide di primo soccorso. La Korea Tourism Organization la indica come disponibile in 22 lingue, tra cui inglese, cinese, tedesco e francese. Indipendentemente da ciò, dal febbraio 2024 gli SMS di emergenza più urgenti, inviati a tutti i telefoni di una zona, indicano il tipo di calamità e la magnitudo di un terremoto anche in inglese, non solo in coreano.",
        },
        { source: { label: "Korea Tourism Organization — app e servizi utili", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Ministero dell'Interno e della Sicurezza coreano — l'inglese negli allarmi di emergenza, 28 febbraio 2024 (in coreano)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Esercitazioni di protezione civile" },
        {
          p: "In Corea si svolgono periodicamente esercitazioni di protezione civile: suonano le sirene, il traffico si ferma e le persone vengono indirizzate ai rifugi, spesso nelle stazioni della metropolitana o nei parcheggi sotterranei. Per le raccomandazioni rivolte ai viaggiatori è opportuno consultare gli avvisi di viaggio del proprio Ministero degli Esteri.",
        },
        {
          note: "Oggetti smarriti? La polizia gestisce un portale per gli oggetti smarriti, lost112.go.kr, in coreano, inglese, giapponese e cinese.",
        },
      ],
      faq: [
        { q: "Qual è il numero di emergenza in Corea?", a: "112 per la polizia, 119 per vigili del fuoco e ambulanza." },
        { q: "Esiste in Corea una linea di assistenza in italiano?", a: "No. Né l'Immigration Contact Center 1345 né la Korea Travel Helpline 1330 offrono l'italiano; si consiglia di usare l'inglese. La linea della polizia 112 offre interpretariato 24 ore su 24 in inglese e cinese." },
      ],
    },
  ],
};
