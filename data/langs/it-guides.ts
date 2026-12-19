import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * Versione italiana dei temi aggiuntivi (struttura = de-guides.ts, fonte = data/pages.ts per enSlug).
 * ⚠️ I numeri vengono da F (data/facts.ts). Non scriverli direttamente nel testo.
 * ⚠️ Lettori = passaporto italiano = ESENTE dalla K-ETA fino al 31 dicembre 2027
 *    (avviso ufficiale K-ETA del 23 novembre 2026, F.exemptionExtensionNoticeUrl).
 *    Non riscrivere in «richiedetela subito». La richiesta durante l'esenzione è facoltativa
 *    (si paga la tariffa; vantaggio indicato dall'avviso = nessuna carta d'arrivo).
 *    L'Italia figura nell'elenco dei paesi esenti pubblicato dall'Ambasciata di Corea (F.exemptionListUrl);
 *    la verifica finale resta il pop-up alla scansione del passaporto su k-eta.go.kr.
 */

/** Grafie localizzate. ⚠️ I valori corrispondono a FACTS (non inserire altri dati). */
const EXEMPT_UNTIL = "31 dicembre 2027"; // = F.exemptionUntilExtended
const DECISION = "72 ore"; // = F.decisionTypical
const USD_APPROX = "circa 7–8 dollari USA"; // = F.feeUsdApprox
const STAY_RANGE = "da 30 a 90 giorni"; // = F.stayRange
const STAY_ITALY = "90 giorni"; // = F.stayByCountry.italy
const QUARANTINE_MAX_FINE = "5 milioni di won (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `legge sulla prevenzione delle malattie animali contagiose (${F.quarantineLaw})`;

/** Date di verifica sui siti ufficiali (= NEW_CHECKED delle pagine inglesi) */
const CHECKED = "15 novembre 2026";
/** Pagine che citano la data dell'esenzione prorogata */
const CHECKED_EXEMPT = "19 dicembre 2026";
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

export const itGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "cos-e-la-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    title: "Che cos'è la K-ETA? L'autorizzazione di viaggio coreana spiegata in breve",
    description:
      "La K-ETA è l'autorizzazione elettronica di viaggio della Corea del Sud per chi viaggia senza visto: che cos'è, a chi si applica e perché i cittadini italiani oggi non ne hanno bisogno.",
    related: ["arrivo-in-corea", "serve-la-keta", "durata-soggiorno-corea"],
    blocks: [
      {
        p: `La K-ETA (Korea Electronic Travel Authorization) è un'autorizzazione online che, di norma, chi viaggia senza visto ottiene prima del volo verso la Corea del Sud. Costa ${F.fee} (${USD_APPROX}) ed è valida ${F.validYears} anni.`,
      },
      { h2: "Prima di presentare domanda, verificare l'esenzione" },
      {
        p: `È il punto su cui sbaglia la maggior parte delle guide. La Corea del Sud ha sospeso temporaneamente l'obbligo della K-ETA per una serie di paesi e regioni fino al ${EXEMPT_UNTIL}, e l'Italia è fra questi. Se la Sua cittadinanza è esente, la K-ETA non è necessaria. È comunque possibile richiederla volontariamente – l'avviso ufficiale indica come vantaggio il fatto di non dover compilare la carta d'arrivo –, ma in tal caso si paga la tariffa.`,
      },
      {
        note: `L'avviso ufficiale di proroga non elenca i paesi esenti; l'elenco è stato pubblicato dall'Ambasciata della Repubblica di Corea e comprende l'Italia. La verifica decisiva resta il messaggio pop-up che compare ai viaggiatori esenti quando, nella domanda su ${F.officialHost}, scansionano la pagina dei dati del passaporto. Controlli il Suo passaporto in questo modo prima di qualsiasi altro passo.`,
      },
      { h2: "Non è un visto" },
      {
        p: "La K-ETA non dà diritto all'ingresso. Conferma che Lei può imbarcarsi. All'arrivo è comunque l'autorità di frontiera a decidere sull'ingresso, e può rifiutarlo.",
      },
      { h2: "Non stabilisce per quanto tempo si può restare" },
      {
        p: `La durata di soggiorno consentita deriva dall'accordo di esenzione dal visto tra la Corea e il Suo paese – di solito ${STAY_RANGE}; per i passaporti italiani il sito ufficiale indica ${STAY_ITALY}. Due viaggiatori sullo stesso volo con la stessa K-ETA possono ottenere durate di soggiorno diverse.`,
      },
      { source: { label: "K-ETA — Eligible countries and allowed period of stay", url: F.stayByCountryUrl } },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "serve-la-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    title: "Serve la K-ETA? Come verificare se si è esenti",
    description:
      "Molti paesi sono esentati temporaneamente dalla K-ETA fino al 31 dicembre 2027, Italia compresa. Come verificare il proprio passaporto e cosa vale per chi non è esente.",
    related: ["carta-di-arrivo-e-e-gate", "viaggiare-con-bambini", "esenzione-keta-2027"],
    blocks: [
      {
        p: `Prima di spendere denaro, occorre chiarire una domanda: il Suo passaporto è attualmente esente? L'esenzione vale fino al ${EXEMPT_UNTIL} e dipende dalla cittadinanza – non dal luogo di residenza né dalla compagnia aerea con cui si vola. Per i passaporti italiani è attualmente in vigore: dal 1° gennaio 2028 la K-ETA dovrebbe tornare obbligatoria, salvo un'ulteriore proroga.`,
      },
      { h2: "Come verificarlo" },
      {
        ul: [
          `Iniziare la domanda sul sito ufficiale (${F.officialHost}) o nell'app K-ETA. Secondo l'avviso ufficiale, i viaggiatori esenti ricevono un messaggio pop-up quando scansionano la pagina dei dati del passaporto.`,
          "Conta il passaporto con cui si viaggia effettivamente – non un'eventuale seconda cittadinanza.",
          "Chi è esente non deve presentare domanda né pagare. Può comunque farlo per evitare la carta d'arrivo; in tal caso si paga la tariffa.",
          "Chi non è esente deve completare la domanda prima della partenza.",
        ],
      },
      { h2: "L'elenco dei paesi esenti" },
      {
        p: "L'esenzione è stata prorogata e modificata più di una volta, e il numero dei paesi viene riportato in modo diverso dai vari media. L'avviso di proroga del 23 novembre 2026 non elenca i paesi: si applica a quelli attualmente esenti. L'elenco è stato pubblicato dall'Ambasciata della Repubblica di Corea, e l'Italia vi figura. Il numero 67, che compare in alcuni articoli, è secondo le FAQ ufficiali il numero dei paesi e delle regioni senza obbligo di visto per cui vale la K-ETA, non quello dei paesi esenti. Un elenco copiato in una guida può diventare obsoleto senza che nessuno se ne accorga: la verifica finale resta il pop-up nella domanda ufficiale.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "Essere esenti non significa non dover preparare nulla" },
      {
        p: "Anche senza K-ETA servono un passaporto valido per il viaggio, un biglietto di proseguimento o di ritorno e un indirizzo in Corea per la carta d'arrivo. Ad alcuni viaggiatori viene inoltre chiesta una dichiarazione d'ingresso.",
      },
      {
        note: "Chi viaggia con un visto (lavoro, studio, soggiorno di lunga durata) non è interessato dalla K-ETA. Esiste solo per l'ingresso senza visto.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "passaporto-e-dati",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "La K-ETA è legata a un passaporto",
    description:
      "La K-ETA è collegata al passaporto con cui è stata richiesta. Un nuovo passaporto la fa decadere prima del tempo, dati non corrispondenti bloccano al check-in.",
    related: ["arrivo-in-corea", "carta-di-arrivo-e-e-gate", "errori-comuni-keta"],
    blocks: [
      {
        p: `Una K-ETA è valida ${F.validYears} anni, ma con una condizione che molti trascurano: è legata al passaporto con cui è stata richiesta. Se quel passaporto viene sostituito, l'autorizzazione non è più utilizzabile, anche se i ${F.validYears} anni non sono ancora trascorsi.`,
      },
      { h2: "Quando occorre una nuova domanda" },
      {
        ul: [
          "Il passaporto è stato rinnovato o sostituito",
          "Il passaporto è stato riemesso dopo smarrimento o danneggiamento",
          "Si viaggia con un'altra cittadinanza",
        ],
      },
      { h2: "Inserire i dati esattamente come sono stampati" },
      {
        ul: [
          "Il nome come nella zona a lettura ottica, non come lo si scrive di solito",
          "Il numero di passaporto carattere per carattere – 0 e O, 1 e I",
          "La cittadinanza indicata nel passaporto, non il paese di residenza",
          "Una foto conforme ai requisiti",
        ],
      },
      { h2: "Un solo canale ufficiale" },
      {
        p: `La domanda si presenta solo su ${F.officialHost}. La tariffa è di ${F.fee}. I siti che chiedono di più sono terzi che applicano un proprio sovrapprezzo – e inserire altrove il numero di passaporto è un rischio che non è necessario correre.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Prima di ogni domanda verifichi se la Sua cittadinanza è attualmente esente: per i passaporti italiani l'esenzione vale fino al ${EXEMPT_UNTIL}. Una domanda presentata durante l'esenzione è facoltativa: la tariffa è dovuta e non viene rimborsata, e il vantaggio indicato dall'avviso ufficiale è che non si deve compilare la carta d'arrivo.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-esenti-cosa-fare",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    title: `Esenti dalla K-ETA fino al ${EXEMPT_UNTIL}: che cosa significa`,
    description:
      "Molte cittadinanze, fra cui quella italiana, oggi non hanno bisogno della K-ETA. La domanda è facoltativa e costa la tariffa. Che cosa vale comunque.",
    related: ["arrivo-in-corea", "carta-di-arrivo-e-e-gate", "esenzione-keta-2027"],
    blocks: [
      {
        p: `Numerosi paesi sono esentati temporaneamente dall'obbligo della K-ETA fino al ${EXEMPT_UNTIL}, e l'Italia è fra questi. Se la Sua cittadinanza è esente, non deve presentare domanda. Può comunque farlo: secondo l'avviso ufficiale, i viaggiatori esenti che desiderano usufruire dei vantaggi di un'autorizzazione K-ETA – ad esempio non dover compilare la carta d'arrivo – possono presentare domanda; in tal caso si paga la tariffa.`,
      },
      { h2: "Prima verificare, poi pagare" },
      {
        p: "L'avviso ufficiale di proroga del 23 novembre 2026 non elenca i paesi e le regioni esenti: la proroga si applica a quelli attualmente esenti, e i viaggiatori esenti ricevono un messaggio pop-up quando scansionano la pagina dei dati del passaporto nella domanda. L'elenco è stato pubblicato dall'Ambasciata della Repubblica di Corea e comprende l'Italia. I media hanno riportato numeri diversi di paesi esenti. Il numero 67, che compare in alcuni articoli, è secondo le FAQ ufficiali il numero dei paesi e delle regioni senza obbligo di visto per cui vale la K-ETA – non il numero dei paesi esenti. Non si affidi a un numero letto in un articolo, ma verifichi il Suo passaporto nella domanda ufficiale.",
      },
      { h2: "Se si è esenti e si presenta comunque domanda" },
      {
        ul: [
          `Si pagano ${F.fee} per qualcosa che non è necessario`,
          "Non è previsto alcun rimborso",
          "Il vantaggio secondo l'avviso ufficiale: non si deve compilare la carta d'arrivo",
          "Una K-ETA già rilasciata resta valida fino alla sua scadenza",
        ],
      },
      { h2: "Che cosa vale comunque durante l'esenzione" },
      {
        ul: [
          `La durata di soggiorno consentita dall'accordo di esenzione dal visto del Suo paese (per i passaporti italiani ${STAY_ITALY})`,
          "La dichiarazione per la quarantena e le relative sanzioni",
          "La franchigia doganale",
          "Il controllo dell'autorità di frontiera all'arrivo",
        ],
      },
      {
        p: "L'esenzione Le risparmia quindi un passaggio prima della partenza. Non cambia nulla di ciò che avviene dopo l'atterraggio.",
      },
      { h2: "Quando l'esenzione termina" },
      {
        p: `L'esenzione vale attualmente fino al ${EXEMPT_UNTIL}. Se non verrà prorogata di nuovo, dal 1° gennaio 2028 i viaggiatori di questi paesi avranno di nuovo bisogno di una K-ETA. Consulti il portale ufficiale poco prima della data del viaggio, invece di basarsi sulla situazione del Suo ultimo viaggio.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_FAQ },
      {
        note: "Con la K-ETA si perde più denaro non per la tariffa, ma pagando un sito intermediario per una domanda che non sarebbe stata nemmeno necessaria.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "fine-esenzione-keta",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    title: `Che cosa succede quando l'esenzione termina il ${EXEMPT_UNTIL}?`,
    description: `Molte cittadinanze, compresa quella italiana, sono esenti dalla K-ETA fino al ${EXEMPT_UNTIL}. Che cosa significa per i viaggi a cavallo di quella data.`,
    related: ["novita-keta", "keta-esenti-cosa-fare", "esenzione-keta-2027"],
    blocks: [
      {
        p: `L'esenzione attuale è temporanea: con l'avviso del 23 novembre 2026 è stata prorogata di un altro anno, e la data di fine annunciata è il ${EXEMPT_UNTIL}. L'Italia figura fra i paesi esenti. Se il Suo viaggio cade vicino a quella data, pianifichi partendo dall'ipotesi che l'obbligo ritorni dal 1° gennaio 2028, non da quella di un'ulteriore proroga.`,
      },
      { h2: "Quale data conta" },
      {
        p: "Conta il giorno in cui si arriva in Corea – non il giorno della prenotazione né quello della partenza dall'Italia. Un volo che atterra dopo la fine dell'esenzione richiede l'autorizzazione, anche se è decollato prima.",
      },
      { h2: "Se si viaggia a cavallo della scadenza" },
      {
        ul: [
          `Se l'arrivo è vicino alla scadenza, presenti comunque domanda. La K-ETA è valida ${F.validYears} anni, quindi una domanda superflua non è una perdita. Con arrivo ben prima della scadenza, con passaporto italiano non serve.`,
          "Non conti sul fatto che la compagnia aerea La informi. Il controllo avviene il giorno della partenza – troppo tardi per rimediare.",
          "Consulti il portale ufficiale poco prima del viaggio: proroghe e modifiche vengono annunciate lì per prime.",
        ],
      },
      {
        note: "L'esenzione è stata modificata più volte. L'avviso di proroga non elenca i paesi; l'elenco pubblicato dall'Ambasciata della Repubblica di Corea comprende l'Italia, ma la verifica decisiva è il messaggio pop-up che compare scansionando la pagina dei dati del passaporto nella domanda ufficiale. Consideri qualsiasi elenco letto altrove – anche riepiloghi come questo – come un rimando alla pagina ufficiale, non come un suo sostituto.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "errori-comuni-keta",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Errori comuni nella domanda K-ETA – e che cosa dicono le FAQ ufficiali",
    description:
      "Nessuna correzione dopo l'invio, nuovo passaporto significa nuova K-ETA, modifiche del viaggio da aggiornare: gli errori da cui mettono in guardia le pagine ufficiali K-ETA.",
    related: ["come-richiedere-keta", "validita-keta", "keta-rifiutata", "documenti-keta"],
    blocks: [
      {
        p: "Il sito ufficiale K-ETA non pubblica una classifica degli errori più frequenti, e il K-ETA Center non comunica ai richiedenti il motivo preciso di un rifiuto, perché i criteri sono riservati. Pubblica però FAQ dettagliate e una serie di avvisi. Da ciascuno dei punti seguenti queste pagine ufficiali mettono espressamente in guardia.",
      },
      {
        note: `Con passaporto italiano la K-ETA non serve fino al ${EXEMPT_UNTIL}. Questa pagina è pensata per chi presenta domanda volontariamente (ad esempio per evitare la carta d'arrivo) o pianifica un viaggio dal 1° gennaio 2028, nel caso in cui l'esenzione non venga prorogata.`,
      },
      { h2: "1. Contare di poter correggere i dati dopo l'invio" },
      {
        p: "Prima dell'invio si possono correggere tutti i dati. Dopo, non più. Secondo le FAQ ufficiali, i dati del passaporto (dati personali) non possono essere modificati dopo l'invio, qualunque sia l'esito; occorre presentare una nuova domanda con i dati corretti. La tariffa già pagata non viene rimborsata, qualunque sia l'esito.",
      },
      { h2: "2. Ritenere valida un'autorizzazione con dati errati" },
      {
        p: "Se i dati di una K-ETA rilasciata non corrispondono al passaporto – numero di passaporto, cittadinanza, data di nascita ecc. –, può accadere di non poter salire sull'aereo o sulla nave diretti in Corea, oppure che l'ingresso venga rifiutato. La raccomandazione ufficiale: verificare l'esattezza di tutto prima del pagamento.",
      },
      { h2: "3. Inserire il nome come lo si scrive di solito" },
      {
        ul: [
          "I nomi vanno inseriti in caratteri latini (inglese); caratteri speciali come il trattino (-) non possono essere inseriti",
          "Secondo le FAQ si utilizza la prima riga della zona a lettura ottica (MRZ) in fondo alla pagina dei dati del passaporto",
          "Se il passaporto non separa cognome e nome, è ammesso inserire il nome completo esattamente come compare nella MRZ",
          "Se il passaporto riporta solo l'anno di nascita (ad esempio 1999-XX-XX), si inserisce 1999-00-00",
        ],
      },
      { h2: "4. Viaggiare con un altro passaporto" },
      {
        p: "Il passaporto della carta d'imbarco, quello con cui si entra in Corea e quello indicato nell'autorizzazione K-ETA devono essere lo stesso. Se si ottiene un nuovo passaporto – per cambio di nome, smarrimento o rinnovo –, occorre una nuova domanda, anche se per il vecchio passaporto esisteva un'autorizzazione. Una nuova domanda è necessaria anche se cambiano cittadinanza, nome, sesso, data di nascita, numero di passaporto, data di scadenza del passaporto, la situazione relativa alle malattie infettive o i precedenti penali. Un semplice cambio di professione non richiede una nuova domanda.",
      },
      { h2: "5. Non aggiornare i dati del viaggio" },
      {
        p: "Se dopo l'autorizzazione cambiano lo scopo dell'ingresso, l'indirizzo di soggiorno, i recapiti, la data prevista di arrivo o di partenza o i compagni di viaggio, secondo le istruzioni ufficiali occorre aggiornarli nella pagina [Update Travel Information] del sito K-ETA. In caso contrario si rischiano il rifiuto dell'ingresso o altri svantaggi.",
      },
      { h2: "6. Presentare domanda troppo tardi" },
      {
        ul: [
          "Una domanda presentata solo dopo l'imbarco o quando si è già in Corea può comportare il rifiuto della K-ETA o restrizioni all'ingresso",
          "Un avviso K-ETA consiglia di presentare domanda da 1 a 2 mesi prima della data d'ingresso prevista",
          `L'esame dura di norma fino a ${DECISION} e può richiedere più tempo se arrivano molte domande`,
          "Le domande vengono trattate in ordine di arrivo – non esiste una procedura d'urgenza",
          "Un modulo di domanda salvato in bozza viene cancellato automaticamente se non lo si riapre entro 7 giorni",
        ],
      },
      { h2: "7. Ripresentare domanda più volte dopo un rifiuto" },
      {
        p: "Chi presenta 3 o più domande entro 6 mesi può presentarne una nuova solo 6 mesi dopo il giorno in cui è stato comunicato l'esito della prima. Ciò non vale per una nuova domanda presentata perché dati personali – numero di passaporto, nome, data di nascita, sesso, cittadinanza, foto ecc. – erano stati inseriti in modo errato. Se si deve viaggiare durante il periodo di blocco, l'avviso ufficiale rimanda a una domanda di visto presso un'ambasciata o un consolato coreano.",
      },
      { h2: "8. Una foto non conforme ai requisiti" },
      {
        ul: [
          "A colori, in formato JPG, al massimo 20 MB",
          "Nessun accessorio come cappello, sciarpa od occhiali da sole",
          "Viso intero, frontale, circa il 75 % dell'immagine, occhi aperti e rivolti direttamente verso l'obiettivo",
          "L'abbigliamento religioso è ammesso, ma il viso deve essere chiaramente visibile dalla fronte al mento",
        ],
      },
      { h2: "9. Un indirizzo e-mail a cui l'esito potrebbe non arrivare" },
      {
        p: "Un avviso K-ETA segnala ritardi nella ricezione delle e-mail per gli utenti Gmail e chiede di utilizzare un altro indirizzo. Aggiunge che servizi statunitensi come outlook.com e hotmail.com possono avere gli stessi ritardi.",
      },
      { h2: "10. Un pagamento che non va a buon fine" },
      {
        p: "Se compare un errore 3DS (autenticazione del titolare della carta), secondo le FAQ occorre rivolgersi all'emittente della carta. La pagina delle tariffe precisa che il pagamento può non riuscire se la carta è bloccata per i pagamenti all'estero.",
      },
      { h2: "11. Ritenere che sia il luogo di residenza a determinare l'ammissibilità" },
      {
        p: "Conta la cittadinanza indicata nella pagina dei dati del passaporto. Luogo di residenza, luogo di partenza, un visto per un paese terzo e lo stato vaccinale non hanno alcun ruolo.",
      },
      { h2: "Due cose che non sono errori formali" },
      {
        ul: [
          "Dichiarazioni false: una domanda con dati falsi può essere respinta o revocata in qualsiasi momento anche dopo l'autorizzazione, e si rischiano sanzioni o restrizioni all'ingresso",
          "Usare la K-ETA per lavoro o studio: impiego, studio e altre attività retribuite richiedono un visto rilasciato da un'ambasciata o da un consolato coreano",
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
      { q: "Posso correggere la mia K-ETA dopo l'invio?", a: "No. I dati si possono correggere solo prima dell'invio. Se i dati del passaporto sono errati, secondo le FAQ ufficiali occorre presentare una nuova domanda con i dati corretti." },
      { q: "Mi serve una nuova K-ETA se cambio lavoro?", a: "No. Secondo le FAQ ufficiali un cambio di professione non richiede una nuova domanda. Un nuovo passaporto, un nuovo nome o un'altra cittadinanza, invece, sì." },
      { q: "Perché la mia K-ETA è stata rifiutata?", a: "Il K-ETA Center non comunica il motivo preciso, perché i criteri sono riservati. Se si desidera entrare in Corea, le FAQ rimandano a una domanda di visto presso un'ambasciata o un consolato coreano." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "app-ufficiale-keta",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "L'app ufficiale K-ETA: dove scaricarla e che cosa permette di fare",
    description:
      "La domanda si presenta solo su k-eta.go.kr o nell'app ufficiale K-ETA del Ministero della Giustizia coreano. Che cosa permette di fare l'app – e che cosa non cambia.",
    related: ["sito-ufficiale-keta", "come-richiedere-keta", "stato-keta", "errori-comuni-keta"],
    blocks: [
      {
        p: "Secondo il sito ufficiale K-ETA, la domanda può essere presentata solo su www.k-eta.go.kr o nell'app per dispositivi mobili denominata K-ETA. L'app è un secondo accesso allo stesso sistema, non un servizio a parte.",
      },
      {
        note: `Con passaporto italiano la K-ETA non serve fino al ${EXEMPT_UNTIL}. Se si inizia comunque una domanda, secondo l'avviso ufficiale un messaggio pop-up alla scansione della pagina dei dati del passaporto indica che si è esenti. La domanda volontaria resta possibile; in tal caso si paga la tariffa.`,
      },
      { h2: "Dove scaricare l'app" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Cercare «K-ETA»",
          "Su Google Play lo sviluppatore indicato è 법무부 (il Ministero della Giustizia), sull'App Store il fornitore è Ministry of Justice",
          "La descrizione nello store la presenta come app ufficiale del Governo della Repubblica di Corea e indica www.k-eta.go.kr come sito ufficiale",
          `Il download è gratuito. La tariffa K-ETA di ${F.fee} a persona si paga nella domanda`,
        ],
      },
      {
        note: "Prima dell'installazione verifichi il nome del fornitore. L'app ufficiale è pubblicata dal Ministero della Giustizia coreano.",
      },
      { h2: "Che cosa semplifica l'app" },
      {
        p: "Sul sito web la foto del viso e l'immagine della pagina dei dati del passaporto devono essere caricate ciascuna in formato JPG inferiore a 20 MB. Secondo le FAQ ufficiali, nell'app dimensioni e peso del file vengono adattati automaticamente.",
      },
      { h2: "Che cos'altro si può fare nell'app" },
      {
        ul: [
          "Consultare l'esito in [K-ETA Application Results]",
          "Modificare i dati del viaggio in [Update Travel Information] nella scheda [Application Results]",
          "Verificare lo stato della pratica – secondo le FAQ sul sito web o nell'app",
        ],
      },
      { h2: "Se qualcosa non funziona" },
      {
        ul: [
          "Errori di pagamento nel browser del computer: un avviso ufficiale consiglia di riprovare con l'app K-ETA o con il sito mobile su un dispositivo mobile",
          "Errori nell'app: secondo un avviso ufficiale occorre disinstallare e reinstallare l'app K-ETA",
          "Un errore 3DS (autenticazione del titolare della carta): secondo le FAQ occorre rivolgersi all'emittente della carta",
        ],
      },
      { h2: "Che cosa l'app non cambia" },
      {
        ul: [
          `La tariffa della domanda è di ${F.fee} a persona (${USD_APPROX}); può aggiungersi una commissione per il pagamento online, di norma intorno al 3 %. Le pagine ufficiali non indicano un prezzo diverso per l'app`,
          `L'esame dura di norma fino a ${DECISION}, e non esiste una procedura d'urgenza per nessuna domanda`,
          `Una K-ETA rilasciata è valida ${F.validYears} anni – indipendentemente dal canale con cui è stata richiesta`,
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
      { q: "L'app K-ETA è gratuita?", a: `Il download è gratuito. La tariffa della domanda K-ETA di ${F.fee} a persona si paga al momento della domanda.` },
      { q: "Con l'app si fa prima che sul sito web?", a: "Le pagine ufficiali non lo indicano. Le domande vengono trattate in ordine di arrivo, e non esiste una procedura d'urgenza." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "sito-ufficiale-keta",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Il sito ufficiale K-ETA – e come riconoscerlo",
    description: `Presenti domanda solo su www.k-eta.go.kr o nell'app ufficiale K-ETA. La Corea non ha incaricato alcun intermediario. La tariffa: ${F.fee} a persona.`,
    related: ["app-ufficiale-keta", "costo-keta", "come-richiedere-keta", "carta-di-arrivo-e-e-gate"],
    blocks: [
      {
        p: "Esistono due canali ufficiali per la domanda: il sito www.k-eta.go.kr e l'app per dispositivi mobili denominata K-ETA. Il sito ufficiale mette in guardia da intermediari dall'aspetto simile e da siti di phishing che chiedono tariffe elevate con il pretesto di una domanda K-ETA o di una procedura d'urgenza.",
      },
      { h2: "Non esistono intermediari autorizzati" },
      {
        p: "Secondo un avviso K-ETA, il Governo della Repubblica di Corea non ha affidato il servizio di domanda K-ETA ad alcun intermediario, e sono stati individuati siti non ufficiali che chiedono una tariffa più alta. Il Korea Immigration Service ha ribadito l'avvertenza nell'agosto 2025: non è stato incaricato alcun intermediario, e le domande vanno presentate tramite il sito ufficiale o l'app K-ETA.",
      },
      { h2: "Che cosa addebita il sito ufficiale" },
      {
        ul: [
          `${F.fee} a persona (${USD_APPROX})`,
          "Può aggiungersi una commissione per il pagamento online – di norma intorno al 3 %",
          "Una volta pagata, la tariffa non viene rimborsata, qualunque sia l'esito",
          "Carte accettate: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay e Alipay+",
          "Per le domande presentate dopo le 9:00 (ora coreana) del 3 luglio 2023 viene inviata automaticamente una ricevuta all'indirizzo e-mail del richiedente",
        ],
      },
      { h2: "Quanto tempo occorre" },
      {
        p: `Secondo il sito ufficiale, l'esame dura di norma fino a ${DECISION} e può richiedere più tempo se arriva un numero inatteso di domande. Le domande vengono trattate in ordine di arrivo; non esiste una procedura d'urgenza.`,
      },
      { h2: "Chi gestisce il sito e come contattarlo" },
      {
        ul: [
          "Il sito è gestito dal Korea Electronic Travel Authorization (K-ETA) Center del Ministero della Giustizia della Repubblica di Corea",
          "Il K-ETA Center, in linea di principio, non offre assistenza telefonica né di persona. Le domande si inviano tramite [Ask Us], in coreano, inglese, thailandese o russo",
          "Il modulo di domanda e gli avvisi principali sono disponibili in 10 lingue, ma i campi della domanda accettano solo l'inglese",
          "Sul sito web i non iscritti possono includere in una domanda fino a 9 altre persone, gli iscritti fino a 1.000",
        ],
      },
      { h2: "La e-Arrival card ha un proprio sito ufficiale" },
      {
        p: "Il Korea Immigration Service mette in guardia da siti falsi per la e-Arrival card. L'unico sito ufficiale è www.e-arrivalcard.go.kr; qualsiasi sito che chieda dati di pagamento a tale scopo non è un servizio ufficiale. Per chi viaggia con passaporto italiano è attualmente l'indirizzo più importante: finché si è esenti dalla K-ETA e non la si è richiesta, si compila una carta d'arrivo – online su questo sito o su carta.",
      },
      {
        note: `Questa guida è indipendente e non è un sito ufficiale. Non riceviamo domande né pagamenti. Presenti domanda solo su ${F.officialHost} o nell'app K-ETA.`,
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
      { q: "Esiste un intermediario K-ETA autorizzato ufficialmente?", a: "No. Il governo coreano dichiara di non aver incaricato alcun intermediario per le domande K-ETA." },
      { q: "Posso telefonare al K-ETA Center?", a: "Il K-ETA Center, in linea di principio, non offre assistenza telefonica né di persona. Utilizzi [Ask Us] sul sito ufficiale." },
    ],
  },

  /* ── news ── */
  {
    slug: "novita-keta",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPT,
    title: `Novità K-ETA: l'esenzione prorogata al ${EXEMPT_UNTIL} e le modifiche precedenti`,
    description: `Il 23 novembre 2026 l'esenzione temporanea dalla K-ETA è stata prorogata fino al ${EXEMPT_UNTIL}. Le modifiche ufficiali dal 2021.`,
    related: ["esenzione-keta-2027", "domande-keta", "carta-di-arrivo-e-e-gate"],
    blocks: [
      {
        p: "Questa pagina elenca le modifiche alla K-ETA pubblicate sui siti ufficiali del governo coreano, ciascuna con la data indicata dalla pagina ufficiale. La aggiorniamo quando verifichiamo queste pagine; la data dell'ultima verifica è riportata in alto.",
      },
      { h2: `23 novembre 2026 – esenzione prorogata fino al ${EXEMPT_UNTIL}` },
      {
        ul: [
          `L'esenzione temporanea è stata prorogata di un altro anno. Il periodo prorogato va dal 1° gennaio 2027 al ${EXEMPT_UNTIL} (ora coreana)`,
          "La proroga riguarda i paesi e le regioni attualmente esenti. L'avviso non li elenca; i viaggiatori esenti ricevono un messaggio pop-up quando scansionano la pagina dei dati del passaporto nella domanda",
          "I viaggiatori esenti che desiderano i vantaggi di un'autorizzazione K-ETA, ad esempio non dover compilare la carta d'arrivo, possono comunque presentare domanda; in tal caso si paga la tariffa",
          "Chi possiede già una K-ETA può utilizzarla fino alla sua scadenza. La tariffa pagata non viene rimborsata",
        ],
      },
      {
        note: `Per chi viaggia con passaporto italiano significa: fino al ${EXEMPT_UNTIL} la K-ETA non serve. L'Italia figura nell'elenco dei paesi esenti pubblicato dall'Ambasciata della Repubblica di Corea.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23 dicembre 2025 – esenzione prorogata per tutto il 2026" },
      {
        ul: [
          "Il Ministero della Giustizia aveva prorogato l'esenzione temporanea di un anno per sostenere il turismo, dal 1° gennaio 2026 fino alla fine dello stesso anno (ora coreana)",
          "Anche quell'avviso non elencava i paesi esenti e rimandava al messaggio pop-up nella domanda",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Dopo il ${EXEMPT_UNTIL}` },
      {
        p: "Se l'esenzione non verrà prorogata di nuovo, dal 1° gennaio 2028 la K-ETA dovrebbe tornare obbligatoria anche per i passaporti italiani. Un'ulteriore proroga non era stata annunciata alla data della nostra ultima verifica. Se viaggia a partire dal 1° gennaio 2028, consulti gli avvisi K-ETA poco prima della data di partenza.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Modifiche precedenti" },
      {
        ul: [
          "1° settembre 2021 – introduzione della K-ETA",
          "1° settembre 2022 – i viaggiatori dei 112 paesi allora ammessi alla K-ETA devono ottenerla prima di imbarcarsi su un aereo o una nave diretti a Jeju dall'estero",
          "9 gennaio 2023 – i titolari di passaporto diplomatico e di servizio vengono esentati dalla K-ETA",
          `3 luglio 2023 – vengono esentati i viaggiatori senza visto di età pari o inferiore a ${F.ketaChildMaxAge} anni e pari o superiore a ${F.ketaSeniorMinAge} anni, e la validità passa da 2 a ${F.validYears} anni. Per le domande presentate da quel giorno dalle 9:00 (ora coreana) la ricevuta arriva automaticamente via e-mail`,
          "18 marzo 2024 – viene aggiunto lo scopo d'ingresso «Tour (Incentive Travel)», per viaggi e riunioni di 10 o più persone pagati da un'impresa",
          "31 agosto 2025 – il Korea Immigration Service apre all'aeroporto di Incheon uno sportello d'ingresso dedicato ai viaggiatori d'affari stranieri, attivo fino a dicembre",
          "2026 (avviso dell'11 marzo 2026) – il K-ETA Center segnala ritardi nella ricezione delle e-mail per gli utenti Gmail e chiede di utilizzare un altro indirizzo",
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
        note: "Non sono riportate la data di inizio dell'esenzione temporanea e le date delle proroghe precedenti al 2025. Gli avvisi più vecchi non sono più presenti su k-eta.go.kr, e non abbiamo potuto confermare tali date su alcuna pagina ufficiale.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "visto-c3-breve-durata",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Il visto coreano per soggiorni brevi (C-3): quando serve un visto invece della K-ETA",
    description:
      "K-ETA rifiutata, blocco delle domande, lavoro o studio: in questi casi la strada passa per un visto. Le categorie del visto per soggiorni brevi C-3 in sintesi.",
    related: ["keta-rifiutata", "durata-soggiorno-corea", "errori-comuni-keta"],
    blocks: [
      {
        p: "La K-ETA esiste solo per i viaggiatori che possono entrare in Corea senza visto. In diverse situazioni le pagine ufficiali K-ETA rimandano invece a un visto, da richiedere tramite un'ambasciata o un consolato coreano.",
      },
      { h2: "Quando serve invece un visto" },
      {
        ul: [
          "La K-ETA è stata rifiutata – secondo le FAQ si richiede allora un visto presso l'ambasciata o il consolato coreano più vicino",
          "Si è soggetti al blocco delle domande (3 o più domande in 6 mesi) e si deve viaggiare in quel periodo",
          "Si prevede un impiego, uno studio o un'altra attività retribuita",
          "La propria cittadinanza non è esente dall'obbligo di visto – l'ammissibilità alla K-ETA dipende dalla cittadinanza indicata nella pagina dei dati del passaporto. Per i passaporti italiani non è questo il caso",
        ],
      },
      { h2: "Se si possiede già un visto" },
      {
        p: "Chi ha un visto coreano valido non ha bisogno della K-ETA. Secondo le istruzioni ufficiali, con un visto valido lo status e la durata del soggiorno sono determinati da quel visto, indipendentemente dal possesso di una K-ETA.",
      },
      { h2: "Le categorie del visto per soggiorni brevi C-3" },
      {
        p: "Nel Korea Visa Portal la voce «Short Term Visit» riguarda soggiorni di 90 giorni o meno ed è suddivisa nelle seguenti categorie:",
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
        p: "Il Visa Navigator descrive Short-Term General (C-3-1) come la categoria per visite a parenti, incontri sportivi amichevoli, partecipazione o visita a eventi e riunioni, cultura e arte, formazione generale, corsi, cerimonie religiose, raccolta di materiale scientifico e scopi analoghi. Attività retribuite e impiego non sono consentiti.",
      },
      {
        p: "I titolari di una APEC Business Travel Card ricevono all'ingresso lo status Short-Term Business (C-3-4) e possono restare fino a 90 giorni.",
      },
      { h2: "Come presentare domanda" },
      {
        p: "Il Visa Navigator indica tre canali: la domanda presso una rappresentanza coreana all'estero, la domanda di visto elettronico e la domanda di conferma di rilascio del visto (Confirmation of Visa Issuance). Quale canale sia disponibile, quali documenti servano, quanto costi e quanto duri la procedura dipende dalla cittadinanza e dall'ambasciata o dal consolato competente. Si informi presso di loro o nel Visa Navigator prima di presentare domanda.",
      },
      {
        note: "L'Immigration Contact Center è raggiungibile al numero +82-1345. L'italiano non è fra le lingue del servizio; si consiglia di usare l'inglese.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Mi serve una K-ETA se ho un visto coreano?", a: "No. Secondo le FAQ ufficiali i titolari di un visto coreano valido non hanno bisogno della K-ETA." },
      { q: "Quali documenti servono per un visto C-3?", a: "Dipende dalla cittadinanza e dall'ambasciata o dal consolato coreano competente. Si informi presso di loro o nel Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-rifiutata",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA rifiutata – e adesso?",
    description:
      "Un rifiuto non significa automaticamente che non si possa viaggiare, ma la via online è chiusa. Qual è davvero il passo successivo.",
    related: ["visto-c3-breve-durata", "errori-comuni-keta"],
    blocks: [
      {
        p: `La maggior parte delle domande viene decisa entro ${DECISION}. Se l'esito è un rifiuto, in pratica non si può entrare senza visto e occorre invece richiedere un visto.`,
      },
      {
        note: `Con passaporto italiano si è esenti dalla K-ETA fino al ${EXEMPT_UNTIL}. Questa pagina La riguarda se ha presentato domanda volontariamente o se la presenta per un viaggio dal 2028.`,
      },
      { h2: "Ripresentare la domanda raramente serve" },
      {
        p: "Chi invia di nuovo gli stessi dati ottiene di norma lo stesso esito. Se qualcosa era stato inserito in modo errato – un numero di passaporto, una data di nascita, un nome scritto diversamente rispetto al passaporto –, vale la pena correggerlo. Altrimenti la strada è una domanda di visto presso una rappresentanza coreana all'estero.",
      },
      { h2: "Non partire per tentare" },
      {
        p: "Le compagnie aeree verificano lo stato prima dell'imbarco. Chi si presenta in aeroporto con un rifiuto nel sistema viene respinto già al check-in, non solo alla frontiera.",
      },
      {
        note: "Un rifiuto è una decisione su quella singola domanda, non un divieto permanente. Una domanda di visto viene esaminata separatamente, sulla base della propria documentazione.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "transito-in-corea",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Transito in Corea: serve la K-ETA?",
    description:
      "Se durante uno scalo serva la K-ETA dipende dal passaggio o meno al controllo d'ingresso. Restare nell'area di transito ed entrare nel paese sono due cose diverse.",
    related: ["arrivo-in-corea", "liquidi-e-power-bank", "aeroporti-corea"],
    blocks: [
      {
        p: "Uno scalo a Incheon è uno dei motivi più frequenti di questa domanda, e la risposta dipende da un solo punto: si lascia l'area di transito internazionale?",
      },
      { h2: "Se si resta nell'area di transito" },
      {
        p: "Chi resta nell'area di transito internazionale e prende un volo in coincidenza non entra in Corea. Non è quindi necessaria alcuna autorizzazione d'ingresso, perché non c'è ingresso.",
      },
      { h2: "Se si lascia l'aeroporto" },
      {
        p: "Chi passa il controllo d'ingresso – per ritirare il bagaglio registrato, pernottare fuori dall'aeroporto o visitare la città tra due voli – entra nel paese. In tal caso conta la K-ETA o un'esenzione in vigore, esattamente come per una vacanza.",
      },
      { h2: "Con scali lunghi le cose si complicano" },
      {
        ul: [
          "Un bagaglio non registrato fino alla destinazione finale obbliga a entrare nel paese",
          "Uno scalo con pernottamento in un albergo fuori dall'aeroporto è un ingresso",
          "Un cambio di terminal che richiede di ripassare il controllo d'ingresso è un ingresso",
        ],
      },
      {
        note: `Chiarisca questo punto prima della prenotazione, non al banco transiti. Con passaporto italiano non serve la K-ETA per un ingresso fino al ${EXEMPT_UNTIL}. Per i viaggi successivi: se è possibile che si lasci l'aeroporto, presenti domanda per tempo e abbia l'autorizzazione in mano – è valida ${F.validYears} anni, quindi non è sprecata.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "controllo-frontiera-arrivo",
    enSlug: "border-questions",
    added: ADDED,
    title: "Che cosa succede all'arrivo in Corea",
    description:
      "Controllo d'ingresso, quarantena e dogana sono tre controlli distinti. Chi sa che cosa chiede ciascuno passa in dieci minuti invece che in un'ora.",
    related: ["arrivo-in-corea", "carta-di-arrivo-e-e-gate", "medicinali-in-viaggio"],
    blocks: [
      {
        p: "I passeggeri in arrivo passano tre controlli, di competenza di tre autorità diverse. Chiedono cose diverse, e i moduli sono separati.",
      },
      { h2: "1. Controllo d'ingresso" },
      {
        ul: [
          "Per quanto tempo e dove si soggiorna",
          "Se si dispone di un biglietto di proseguimento o di ritorno",
          "Lo scopo della visita",
          "Impronte digitali e una foto del viso per la maggior parte dei viaggiatori in arrivo",
        ],
      },
      {
        p: "Qui viene stabilita la durata di soggiorno consentita. Una K-ETA valida – o un'esenzione in vigore, come attualmente per i passaporti italiani – La porta fino a questo sportello; non decide l'esito.",
      },
      { h2: "2. Quarantena" },
      {
        p: `La Corea controlla i viaggiatori in arrivo per i prodotti di origine animale e vegetale. Non è una formalità: chi non dichiara rischia, in base alla ${QUARANTINE_LAW}, una sanzione fino a ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Dogana" },
      {
        p: `Tutti i viaggiatori presentano una dichiarazione sui propri effetti personali. Le merci oltre la franchigia di ${F.customsGoodsAllowance} vanno dichiarate.`,
      },
      { h2: "Che cosa tenere pronto prima dell'atterraggio" },
      {
        ul: [
          "L'indirizzo del Suo alloggio in Corea, scritto per esteso",
          "I dati del volo di proseguimento",
          "Una risposta sincera alla domanda su alimenti e piante nel bagaglio",
        ],
      },
      { source: SRC_QIA },
      {
        note: "In caso di dubbio sull'obbligo di dichiarare qualcosa, lo dichiari. Chi dichiara un articolo che si rivela consentito non rischia alcuna sanzione.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "quarantena-alimenti",
    enSlug: "quarantine",
    added: ADDED,
    title: "Quarantena in Corea: carne, piante e la sanzione per la mancata dichiarazione",
    description: `Chi non dichiara prodotti di origine animale o vegetale all'arrivo in Corea rischia una sanzione fino a ${QUARANTINE_MAX_FINE}.`,
    related: ["arrivo-in-corea", "medicinali-in-viaggio", "franchigie-doganali-corea"],
    blocks: [
      {
        p: "La Corea ha inasprito sensibilmente la quarantena alla frontiera a causa della peste suina africana e di altre epizoozie. I prodotti a base di carne nel bagaglio sono uno dei modi in cui queste malattie si diffondono, e le regole vengono applicate all'arrivo.",
      },
      { h2: "La sanzione" },
      {
        p: `Chi non presenta la dichiarazione per la quarantena può ricevere, in base alla ${QUARANTINE_LAW}, una sanzione fino a ${QUARANTINE_MAX_FINE}. La sanzione si applica alla mancata dichiarazione, non solo alle merci che risultano vietate.`,
      },
      { h2: "Che cosa dichiarare" },
      {
        ul: [
          "Carne e prodotti a base di carne di ogni tipo – anche salati, essiccati o in scatola",
          "Latticini e uova",
          "Frutta fresca, verdura, semi e frutta a guscio",
          "Piante, terra e oggetti a cui è attaccata della terra",
          "Animali vivi e tutto ciò che è stato utilizzato con gli animali",
        ],
      },
      { h2: "Che cosa i viaggiatori ritengono innocuo – e non lo è" },
      {
        ul: [
          "Salumi o carne essiccata acquistati all'aeroporto di partenza",
          "Cibo preparato in casa e messo in valigia dalla famiglia",
          "Carne essiccata nelle confezioni di noodles istantanei",
          "Frutta presa in aereo",
        ],
      },
      { h2: "La regola che mette al sicuro" },
      {
        p: "Dichiarare non costa nulla. Se la merce è consentita, la si conserva; se non lo è, viene smaltita e la questione è chiusa. La sanzione riguarda la mancata dichiarazione – tacere non è quindi in nessun caso la scelta migliore.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "franchigie-doganali-corea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Franchigie doganali all'ingresso in Corea",
    description: `La franchigia generale è di ${F.customsGoodsAllowance}, con limiti separati per alcol, tabacco e profumo. Sotto i ${F.customsAgeMin} anni non ci sono franchigie per alcol e tabacco.`,
    related: ["arrivo-in-corea", "denaro-e-mance", "rimborso-iva-corea", "fumo-svapo-alcol"],
    blocks: [
      {
        p: "Dogana e quarantena sono cose distinte. La quarantena chiede se una merce comporta un rischio sanitario; la dogana chiede se sono dovuti dazi. Entrambe si dichiarano all'arrivo, e chi ha superato un controllo non ha ancora assolto l'altro.",
      },
      { h2: "Le franchigie" },
      {
        ul: [
          `Merci in generale: in totale ${F.customsGoodsAllowance} di valore delle merci soggette a imposta`,
          `Alcol: fino a ${F.customsAlcoholLitres} litri in totale e ${F.customsAlcoholValue}, calcolati separatamente dalla franchigia generale`,
          `Tabacco: ${F.customsCigarettes} sigarette`,
          `Profumo: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Limite d'età" },
      {
        p: `I viaggiatori di età inferiore a ${F.customsAgeMin} anni – calcolata in base all'anno di nascita, non al giorno del compleanno – non beneficiano delle franchigie per alcol e tabacco. È qui che sbagliano le famiglie che contano di poter utilizzare anche la franchigia di un figlio adolescente.`,
      },
      { h2: "Se si supera il limite" },
      {
        p: "Lo dichiari. Dazi e imposte vengono calcolati sull'eccedenza. Non dichiarare le merci oltre la franchigia è un problema a sé, indipendente dal dazio – e più costoso.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Anche gli acquisti duty-free effettuati durante il viaggio verso la Corea rientrano nella franchigia. L'acquisto nell'area sterile dell'aeroporto non ne esenta.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "uscita-e-rientro",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Lasciare la Corea e rientrarvi – con la stessa K-ETA",
    description: `Una K-ETA è valida ${F.validYears} anni per più ingressi; non occorre una nuova domanda per ogni viaggio. A ogni ingresso viene però stabilita di nuovo la durata di soggiorno.`,
    related: ["arrivo-in-corea", "rimborso-iva-corea", "liquidi-e-power-bank"],
    blocks: [
      {
        p: `Una K-ETA è valida ${F.validYears} anni e per più ingressi. Brevi viaggi fuori dalla Corea e ritorno non richiedono quindi una nuova domanda. Ogni ingresso viene però esaminato singolarmente, e l'autorità di frontiera stabilisce ogni volta di nuovo la durata di soggiorno consentita.`,
      },
      {
        note: `Con passaporto italiano, fino al ${EXEMPT_UNTIL} per viaggi di questo tipo la K-ETA non serve affatto. Verifichi la Sua situazione prima di pagare qualsiasi cosa.`,
      },
      { h2: "Che cosa non si azzera" },
      {
        ul: [
          "L'esenzione dal visto stessa – un regime di 30 giorni non diventa un soggiorno permanente con ingressi ripetuti",
          "La validità della K-ETA – scade comunque alla data originaria",
          "La registrazione di come la si è utilizzata finora",
        ],
      },
      { h2: "Le visite ripetute si notano" },
      {
        p: "Come la maggior parte dei paesi, la Corea considera l'ingresso senza visto un ingresso a scopo di visita. Chi esce per pochi giorni e rientra ogni volta che la durata di soggiorno sta per scadere è visibile nel sistema, e l'autorità di frontiera può rifiutare l'ingresso anche con una K-ETA valida.",
      },
      { h2: "Che cosa tenere pronto al rientro" },
      {
        ul: [
          "Un biglietto di proseguimento o di ritorno",
          "L'indirizzo del Suo alloggio in Corea",
          "Qualcosa che dimostri che tornerà a casa: lavoro, studio, famiglia",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "autorizzazioni-di-viaggio-a-confronto",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Quale autorizzazione di viaggio serve? NZeTA, eVisitor, K-ETA, ESTA e le altre a confronto",
    description:
      "Nomi simili, regole molto diverse. Quale sistema vale per quale destinazione, quanto costa e quali errori nascono dalla confusione.",
    related: ["costo-keta", "durata-soggiorno-corea", "sito-ufficiale-keta"],
    blocks: [
      {
        p: "Le autorizzazioni elettroniche di viaggio sembrano intercambiabili. Non lo sono. Ogni paese gestisce un proprio sistema, con un proprio elenco di paesi ammessi, un proprio prezzo e una propria idea di che cosa sia il documento – alcuni sono visti, altri espressamente no.",
      },
      {
        p: `Questa pagina chiarisce che cosa è che cosa. Per la Corea del Sud si tratta della K-ETA, che costa ${F.fee}.`,
      },
      {
        note: "Una regola vale ovunque: la domanda si presenta sul sito del governo interessato, e nessun intermediario può accelerare una decisione. I siti che chiedono un multiplo della tariffa ufficiale compilano per Lei lo stesso modulo.",
      },
      { h2: "Corea del Sud – K-ETA" },
      {
        p: `Costa ${F.fee} ed è valida ${F.validYears} anni. Molte cittadinanze sono esentate temporaneamente fino al ${EXEMPT_UNTIL} – fra cui attualmente l'Italia. Prima di una domanda verifichi quindi se sia davvero necessaria. La durata del soggiorno è stabilita dall'accordo di esenzione dal visto della Sua cittadinanza, non dalla K-ETA stessa – di solito ${STAY_RANGE}; per i passaporti italiani ${STAY_ITALY}.`,
      },
      { h2: "Nuova Zelanda – NZeTA" },
      {
        p: "Un'autorizzazione preventiva per i passaporti esenti dal visto, non un visto. Il costo è composto da due parti: una tariffa di domanda e un contributo separato per la tutela ambientale e il turismo. Per questo gli importi totali variano a seconda della fonte.",
      },
      { h2: "Australia – eVisitor o ETA" },
      {
        p: "L'Australia utilizza due sistemi a seconda del passaporto. L'eVisitor (subclass 651) è un visto ed è gratuito. L'ETA (subclass 601) è l'alternativa a pagamento e si richiede nell'app ufficiale.",
      },
      { h2: "Regno Unito – ETA" },
      {
        p: "Vale per visite fino a 6 mesi nel Regno Unito, a Jersey, a Guernsey e sull'Isola di Man. GOV.UK indica un costo di 20 £. La domanda si presenta tramite il servizio ufficiale.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Stati Uniti – ESTA, e Canada – eTA" },
      {
        p: "Entrambi gestiscono sistemi analoghi per i viaggiatori esenti dal visto. Non ne indichiamo qui le tariffe, perché al momento della stesura di questa pagina non abbiamo potuto confermare gli importi attuali sulle fonti ufficiali – un prezzo superato è peggio di nessun prezzo. Verifichi direttamente sui siti ufficiali, e solo lì.",
      },
      {
        ul: [
          "Stati Uniti: esta.cbp.dhs.gov",
          "Canada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Gli errori che costano davvero denaro" },
      {
        ul: [
          "Ritenere che un'autorizzazione copra un viaggio in più paesi. Ogni destinazione va considerata separatamente, anche uno scalo in cui si lascia l'aeroporto.",
          "Ritenere che sia un visto. Alcuni lo sono, altri no – e la differenza determina che cosa si può fare sul posto.",
          "Ritenere che il prezzo sia quello e basta. Diversi sistemi applicano un contributo aggiuntivo o chiedono un importo diverso a seconda del canale di domanda.",
          "Presentare domanda tramite un intermediario a pagamento credendo che sia più rapido. Si tratta dello stesso modulo e della stessa decisione.",
        ],
      },
      { h2: "Verifichi il Suo passaporto, non un riepilogo" },
      {
        p: "Gli elenchi dei paesi ammessi cambiano, e chi ha due passaporti ottiene spesso due risposte diverse. Ciascuno dei sistemi citati offre una verifica ufficiale. La utilizzi per il passaporto con cui viaggia effettivamente.",
      },
    ],
  },
];
