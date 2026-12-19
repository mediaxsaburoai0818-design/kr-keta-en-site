import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31 dicembre 2027"; // = F.exemptionUntilExtended
const REQUIRED_FROM = "1° gennaio 2028"; // = giorno successivo a F.exemptionUntilExtended
const DECISION = "72 ore"; // = F.decisionTypical
const USD_APPROX = "circa 7–8 dollari USA"; // = F.feeUsdApprox
const STAY_RANGE = "da 30 a 90 giorni"; // = F.stayRange
const STAY_IT = "90 giorni"; // = F.stayByCountry.italy
const CHECKED = "19 dicembre 2026";

/**
 * イタリア語（/it/）。読者＝イタリアのパスポート保持者。
 *
 * ⚠️ イタリアは K-ETA の一時免除の対象（2027-12-31 まで延長・2026-11-23 公式告知、2026-12-19 確認）。
 *    読者にとっての事実は「いまは要らない。2028年1月1日以降は、再延長がなければ要る見込み」。
 *    「今すぐ申請」と書かない。任意申請は選択肢として触れるだけ。
 * ⚠️ 滞在日数はK-ETAでは決まらない。イタリア旅券は F.stayByCountry.italy（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。敬語は Lei／非人称。
 */
export const it: LangContent = {
  code: "it",
  htmlLang: "it",
  label: "Italiano",
  audience: "Italia",
  meta: {
    title: `Con passaporto italiano la K-ETA non serve fino al ${EXEMPT_UNTIL} — e dopo?`,
    description: `Per i passaporti italiani l'obbligo di K-ETA è sospeso fino al ${EXEMPT_UNTIL}. In seguito, salvo nuova proroga, tornerà a essere richiesta: ${F.fee}, validità ${F.validYears} anni.`,
  },
  header: {
    site: "Guida K-ETA",
    tagline: "Corea del Sud · Autorizzazione elettronica di viaggio (K-ETA)",
    official: "Sito ufficiale",
  },
  hero: {
    eyebrow: "Corea del Sud · Autorizzazione elettronica di viaggio · K-ETA",
    h1Before: "Con passaporto italiano al momento ",
    h1Highlight: "la K-ETA non serve",
    h1After: "",
    lead: `La Corea del Sud ha sospeso temporaneamente l'obbligo di K-ETA per alcuni Paesi, tra cui l'Italia. La sospensione è stata prorogata fino al ${EXEMPT_UNTIL}. Fino a quella data si può partire senza presentare alcuna domanda. Dal ${REQUIRED_FROM}, salvo un'ulteriore proroga, l'obbligo dovrebbe tornare in vigore: ${F.fee}, validità ${F.validYears} anni.`,
    ctaPrimary: "Verificare sul sito ufficiale",
    ctaSecondary: "Mi serve adesso?",
    disclaimer: "Guida indipendente · nessun legame con il governo sudcoreano · Aggiornato al",
    imageAlt: "Tetto ricurvo di un palazzo coreano con lo skyline di Seul sullo sfondo",
  },
  stats: [
    { v: "Nessuna domanda", l: `fino al ${EXEMPT_UNTIL}`, s: "vale per i passaporti italiani" },
    { v: F.fee, l: "Tariffa in seguito", s: USD_APPROX },
    { v: `${F.validYears} anni`, l: "Validità", s: "ingressi multipli" },
    { v: DECISION, l: "Esito", s: "presentare la domanda per tempo" },
  ],
  whatIs: {
    h2: "Mi serve adesso una K-ETA? Sì o no?",
    p1: `No. Nell'ambito delle iniziative per il turismo, la Corea del Sud ha sospeso l'obbligo di K-ETA per diversi Paesi e la sospensione è stata prorogata più di una volta. Con l'avviso ufficiale del 23 novembre 2026 è stata estesa fino al ${EXEMPT_UNTIL}. Fino ad allora si viaggia con passaporto italiano senza K-ETA.`,
    p2: `L'esenzione resta però temporanea. Se non verrà prorogata di nuovo, dal ${REQUIRED_FROM} tornerà l'obbligo di presentare la domanda. L'Italia figura nell'elenco dei Paesi esentati pubblicato dall'ambasciata della Repubblica di Corea; la verifica definitiva è comunque l'avviso a comparsa che appare su ${F.officialHost} quando si scansiona la pagina dati del passaporto nella domanda ufficiale.`,
  },
  features: [
    {
      h: "La domanda resta comunque possibile",
      p: "Anche chi è esentato può presentare la domanda su base volontaria. Il vantaggio pratico è che, con una K-ETA, non occorre compilare la carta di arrivo. La tariffa è comunque dovuta e non è rimborsabile: la valutazione spetta a Lei.",
    },
    {
      h: "La K-ETA non stabilisce la durata del soggiorno",
      p: `Consente soltanto l'imbarco. La durata del soggiorno dipende dal regime di esenzione dal visto previsto per la cittadinanza (in genere ${STAY_RANGE}; per i passaporti italiani ${STAY_IT}); sull'ingresso decide l'autorità di frontiera.`,
    },
    {
      h: "Solo i canali ufficiali sono autentici",
      p: `La domanda si presenta esclusivamente su ${F.officialHost} e tramite l'app ufficiale. La tariffa governativa è di ${F.fee}. I siti che chiedono importi sensibilmente superiori sono intermediari.`,
    },
  ],
  eligibility: {
    h2: "Che cosa fare adesso",
    lead: "La risposta dipende dal passaporto e dalla data di ingresso. L'esenzione è già stata prorogata più di una volta. L'ambasciata della Repubblica di Corea ha pubblicato l'elenco dei Paesi esentati e l'Italia vi figura; la conferma definitiva è l'avviso a comparsa che appare quando si scansiona il passaporto nella domanda ufficiale (sito o app).",
    th: ["La Sua situazione", "Serve la K-ETA?", "Che cosa fare", "Costo"],
    rows: [
      [
        `Passaporto italiano, ingresso entro il ${EXEMPT_UNTIL}`,
        "No",
        "Si può partire. Chi desidera evitare la carta di arrivo può presentare la domanda su base volontaria",
        "0 senza domanda",
      ],
      [
        `Ingresso dal ${REQUIRED_FROM}`,
        "Probabilmente sì",
        `Verificare poco prima della partenza su ${F.officialHost} se l'esenzione è stata prorogata e, in caso contrario, presentare la domanda per tempo`,
        F.fee,
      ],
      [
        "Paese esente da visto ma non esentato dalla K-ETA",
        "Sì",
        `Domanda su ${F.officialHost}`,
        F.fee,
      ],
      ["Passaporto senza esenzione dal visto", "Non applicabile", "Occorre un visto, non una K-ETA", "secondo il visto"],
    ],
    note: `L'elenco dei 22 Paesi e regioni esentati è stato pubblicato dall'ambasciata della Repubblica di Corea e comprende l'Italia. Il numero 67, citato spesso, indica invece, secondo le FAQ ufficiali, i Paesi e le regioni esenti da visto ai quali si applica la K-ETA, non quelli esentati. L'avviso ufficiale di proroga non elenca i Paesi: chi è esentato riceve un avviso a comparsa quando scansiona la pagina dati del passaporto nella domanda su ${F.officialHost}. Verificato il ${CHECKED}.`,
  },
  steps: {
    h2: "La procedura, quando la domanda è necessaria",
    items: [
      {
        h: "Verificare innanzitutto se si è esentati",
        p: `L'esenzione vale fino al ${EXEMPT_UNTIL}. Avviando la domanda su ${F.officialHost} o nell'app ufficiale e scansionando la pagina dati del passaporto, un avviso a comparsa indica se si è esentati.`,
      },
      {
        h: "Utilizzare il sito ufficiale o l'app ufficiale",
        p: `Solo ${F.officialHost} e l'app ufficiale sono canali autentici. La tariffa governativa è di ${F.fee}; i prezzi più alti comprendono un compenso per la compilazione del modulo.`,
      },
      {
        h: "Caricare la foto e pagare",
        p: "Inserire i dati del passaporto, una foto del viso e le informazioni sul viaggio, quindi pagare con carta. Tutti i campi devono corrispondere esattamente al passaporto.",
      },
      {
        h: "Partire solo dopo aver ricevuto l'esito",
        p: `L'esame richiede di norma fino a ${DECISION}, senza garanzia. Non presentare la domanda il giorno della partenza; inoltre l'autorizzazione non garantisce l'ingresso.`,
      },
    ],
    cta: `Vai a ${F.officialHost}`,
  },
  rules: {
    h2: "Che cosa è consentito e che cosa no",
    allowedH: "Consentito",
    allowed: [
      "Turismo e visite a familiari e amici",
      "Brevi impegni di lavoro come riunioni e conferenze",
      "Ingressi multipli nel periodo di validità",
      "Domanda volontaria per evitare la carta di arrivo",
    ],
    deniedH: "Non consentito",
    denied: [
      "Svolgere attività lavorativa retribuita in Corea del Sud",
      "Trattenersi oltre la durata consentita dal regime di esenzione dal visto",
      "Usare la K-ETA al posto di un visto (senza esenzione dal visto il visto resta necessario)",
      "Presentare la domanda tramite siti non ufficiali pensando che sia più rapido",
    ],
  },
  border: {
    h2: "All'arrivo",
    p: "Si viaggia con lo stesso passaporto usato per la domanda: l'autorizzazione è collegata elettronicamente a quel documento e non occorre stampare nulla. La durata del soggiorno dipende dal regime di esenzione dal visto; la decisione spetta all'autorità di frontiera e una K-ETA approvata non garantisce l'ingresso. Chi ha una K-ETA non deve compilare la carta di arrivo; chi ne è privo, compresi i cittadini esentati, la compila (anche in formato elettronico). Per questo motivo alcuni viaggiatori presentano la domanda anche durante l'esenzione.",
  },
  faq: {
    h2: "Domande frequenti",
    items: [
      {
        q: "Con passaporto italiano mi serve adesso una K-ETA?",
        a: `No. L'obbligo è sospeso per l'Italia e altri Paesi fino al ${EXEMPT_UNTIL}. Fino ad allora si viaggia senza domanda. L'Italia figura nell'elenco dei Paesi esentati pubblicato dall'ambasciata della Repubblica di Corea; la verifica definitiva è l'avviso a comparsa che appare quando si scansiona il passaporto nella domanda ufficiale su ${F.officialHost}.`,
      },
      {
        q: `Che cosa succede dopo il ${EXEMPT_UNTIL}?`,
        a: `In assenza di un'ulteriore proroga, dal ${REQUIRED_FROM} tornerà l'obbligo di presentare la domanda. L'esenzione è già stata prorogata più volte, quindi l'esito non è certo. Chi viaggia a cavallo di quella data farà bene a verificarlo per tempo.`,
      },
      {
        q: "Perché alcuni presentano la domanda nonostante l'esenzione?",
        a: "Perché con una K-ETA non occorre compilare la carta di arrivo. La tariffa è comunque dovuta: questo è l'unico elemento da valutare.",
      },
      {
        q: "Quanto costa la K-ETA?",
        a: `La tariffa governativa è di ${F.fee} (${USD_APPROX}), da pagare con carta nella domanda. Prezzi sensibilmente più alti provengono da intermediari.`,
      },
      {
        q: "Per quanto tempo è valida?",
        a: `${F.validYears} anni dal rilascio, oppure fino alla scadenza del passaporto se anteriore. In questo periodo sono consentiti ingressi multipli.`,
      },
      {
        q: "Quanto tempo posso trattenermi?",
        a: `Non lo stabilisce la K-ETA, ma il regime di esenzione dal visto previsto per la cittadinanza (in genere ${STAY_RANGE}; per i passaporti italiani il sito ufficiale indica ${STAY_IT}). La durata effettiva è decisa dall'autorità di frontiera.`,
      },
      {
        q: "La K-ETA è un visto?",
        a: "No. È un'autorizzazione preventiva per chi può già entrare senza visto. Senza esenzione dal visto occorre un visto.",
      },
    ],
  },
  cta: {
    h2: "Verifichi la Sua situazione sul sito ufficiale",
    p: `Solo ${F.officialHost} e l'app ufficiale sono canali autentici. Questa guida è indipendente e non riceve domande.`,
    button: `Apri ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Guida indipendente. Nessun legame con il governo sudcoreano, con l'autorità per l'immigrazione o con ${F.officialHost}. Non riceviamo domande: la domanda va presentata esclusivamente tramite i canali ufficiali.`,
  },
  ui: {
    updated: "Aggiornato al",
    backToTop: "Torna su",
    languages: "Lingua",
    articles: "Altri argomenti",
    readMore: "Continua a leggere",
    updatedLabel: "19 dicembre 2026",
  },
  pages: [
    {
      slug: "costo-keta",
      title: "Quanto costa la K-ETA — ed è necessario pagarla?",
      description:
        "La tariffa ufficiale, se occorre pagare durante l'esenzione e perché alcuni siti chiedono importi molto più alti.",
      blocks: [
        { h2: "Prima della tariffa: occorre presentare la domanda?" },
        {
          p: `I passaporti italiani sono attualmente esentati dalla K-ETA (fino al ${EXEMPT_UNTIL}). Nella maggior parte dei casi, quindi, non occorre né presentare la domanda né pagare. Conviene chiarire prima questo punto e solo dopo la questione della tariffa.`,
        },
        { h2: "La tariffa ufficiale, quando la domanda è necessaria" },
        {
          p: `Se la domanda è necessaria, la tariffa è di ${F.fee} (${USD_APPROX}). È l'importo versato all'autorità coreana. Non sono previsti altri costi obbligatori.`,
        },
        { h2: "Perché in rete compaiono prezzi più alti" },
        {
          p: `I siti che chiedono importi sensibilmente superiori a ${F.fee} sono di norma intermediari e fanno pagare la compilazione del modulo. Ciò non rende l'esame più rapido né l'approvazione più probabile.`,
        },
        {
          ul: [
            `Sito ufficiale: ${F.officialHost}`,
            "Ufficialmente non esiste una procedura accelerata a pagamento",
            "Chi è esentato e presenta comunque la domanda paga la tariffa; secondo l'avviso ufficiale, il vantaggio è che non occorre la carta di arrivo",
          ],
        },
        {
          note: "L'errore più costoso non è scegliere il fornitore sbagliato, ma pagare senza esserne obbligati. Prima si verifica, poi si paga.",
        },
      ],
    },
    {
      slug: "documenti-keta",
      title: "Che cosa serve per la domanda di K-ETA",
      description: "I dati effettivamente richiesti e i requisiti della fotografia.",
      blocks: [
        { h2: "Che cosa occorre" },
        {
          ul: [
            "Un passaporto valido (si inseriscono numero e data di scadenza)",
            "Una foto digitale del viso (da caricare nella domanda)",
            "Un indirizzo e-mail consultabile",
            "L'alloggio in Corea (nome e indirizzo)",
            "Un mezzo di pagamento (carta di credito)",
          ],
        },
        { h2: "I requisiti della foto" },
        {
          p: "La foto deve essere recente, frontale e con sfondo uniforme. Secondo le FAQ ufficiali: a colori, in formato JPG, al massimo 20 MB, senza cappello, sciarpa od occhiali da sole, volto frontale (circa il 75 % dell'immagine), occhi aperti e rivolti verso l'obiettivo. La soluzione più sicura è una parete bianca con luce uniforme.",
        },
        { h2: "Se l'alloggio non è ancora definito" },
        {
          p: "Indicare l'alloggio previsto. Una modifica successiva non invalida una K-ETA già rilasciata. L'importante è non lasciare il campo vuoto e non inserire un indirizzo inventato.",
        },
        {
          note: "Scrivere il nome esattamente come compare nel passaporto. In caso di differenze, la compagnia aerea potrebbe non trovare l'autorizzazione al check-in.",
        },
      ],
    },
    {
      slug: "tempi-keta",
      title: "Quanto tempo richiede la K-ETA?",
      description:
        "Che cosa significa in pratica «di norma entro 72 ore», che cosa rallenta l'esame e perché non esiste un'opzione accelerata.",
      blocks: [
        { h2: "L'indicazione ufficiale" },
        {
          p: `Ufficialmente l'esito arriva di norma entro ${DECISION}. È un'indicazione, non un impegno. Nei periodi di punta può volerci di più.`,
        },
        { h2: "Che cosa rallenta l'esame" },
        {
          ul: [
            "Dati che non corrispondono al passaporto",
            "Una foto non conforme che deve essere ricaricata",
            "Un precedente respingimento alla frontiera o un superamento della durata di soggiorno",
            "Picchi di domande prima delle festività",
          ],
        },
        { h2: "Non esiste una procedura accelerata a pagamento" },
        {
          p: "L'autorità non offre un esame accelerato. Chi lo pubblicizza accelera al massimo la propria compilazione del modulo, ma non modifica l'ordine di esame.",
        },
        {
          note: "Non presentare la domanda il giorno prima. Il momento giusto è non appena il viaggio è definito.",
        },
      ],
    },
    {
      slug: "validita-keta",
      title: "Validità della K-ETA e che cosa accade con un nuovo passaporto",
      description:
        "Per quanto tempo si può usare una K-ETA rilasciata, perché un nuovo passaporto la fa decadere e in che cosa differisce dalla durata del soggiorno.",
      blocks: [
        { h2: "Durata della validità" },
        {
          p: `Una K-ETA è utilizzabile per ${F.validYears} anni dal rilascio e consente ingressi multipli in questo periodo. Se il passaporto scade prima, la K-ETA cessa con il passaporto.`,
        },
        { h2: "Nuovo passaporto, nuova K-ETA" },
        {
          p: "L'autorizzazione è legata al numero del passaporto. Dopo un rinnovo, uno smarrimento o un nuovo rilascio, la vecchia K-ETA non è più utilizzabile e occorre presentare una nuova domanda con il nuovo passaporto. È un aspetto che sfugge facilmente.",
        },
        { h2: "Validità non significa durata del soggiorno" },
        {
          p: `Le due cose vengono spesso confuse. I ${F.validYears} anni indicano per quanto tempo l'autorizzazione è utilizzabile, non quanto si può restare a ogni ingresso. Questo dipende dal regime di esenzione dal visto ed è in genere ${STAY_RANGE}.`,
        },
        {
          note: "Il numero di giorni effettivamente concesso è deciso dall'autorità di frontiera all'arrivo.",
        },
      ],
    },
    {
      slug: "stato-keta",
      title: "Verificare lo stato della K-ETA — se l'e-mail non arriva",
      description:
        "Come controllare lo stato della domanda e dove non inserire in alcun caso il numero del passaporto.",
      blocks: [
        { h2: "L'esito arriva per e-mail" },
        {
          p: "Al termine dell'esame viene inviata una notifica. La K-ETA è collegata elettronicamente al passaporto e non occorre stamparla. Uno screenshot può comunque essere utile.",
        },
        { h2: "Se l'e-mail non arriva" },
        {
          ul: [
            "Controllare prima le cartelle spam e promozioni",
            "Verificare che l'indirizzo inserito non contenga errori di battitura",
            `Consultare lo stato con il numero di domanda su ${F.officialHost}`,
          ],
        },
        { h2: "Il numero del passaporto va inserito solo sul sito ufficiale" },
        {
          p: `L'unico luogo in cui inserire il numero del passaporto è ${F.officialHost}. I terzi che offrono una «verifica dello stato» a pagamento sono superflui, e ricevono i dati del Suo passaporto.`,
        },
        {
          note: "Al check-in la compagnia aerea verifica lo stato direttamente nel sistema coreano. Non avere una copia stampata non comporta quindi alcuno svantaggio.",
        },
      ],
    },
    {
      slug: "domande-keta",
      title: "K-ETA: domande frequenti",
      description: "Risposte brevi alle domande più comuni di chi viaggia con passaporto italiano.",
      checked: CHECKED,
      blocks: [
        { h2: "Mi serve adesso o no?" },
        {
          p: `L'Italia è attualmente esentata dalla K-ETA fino al ${EXEMPT_UNTIL}, a seguito della proroga annunciata il 23 novembre 2026; l'esenzione era già stata prorogata in precedenza. L'Italia figura nell'elenco dei Paesi esentati pubblicato dall'ambasciata della Repubblica di Corea; la conferma definitiva è l'avviso a comparsa che appare quando si scansiona il passaporto nella domanda ufficiale. Se non verrà prorogata di nuovo, la K-ETA sarà richiesta dal ${REQUIRED_FROM}.`,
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
        { h2: "E se presento comunque la domanda durante l'esenzione?" },
        {
          p: "È facoltativo e non comporta conseguenze negative. La tariffa è dovuta e non viene rimborsata; secondo l'avviso ufficiale, il vantaggio è che non occorre consegnare la carta di arrivo. Le K-ETA già rilasciate restano valide fino alla scadenza.",
        },
        { h2: "La K-ETA è un visto?" },
        {
          p: "No. È un'autorizzazione elettronica preventiva. Anche con l'autorizzazione, sull'ingresso decide l'autorità di frontiera.",
        },
        { h2: "Quanto tempo posso trattenermi?" },
        {
          p: `Lo stabilisce il regime di esenzione dal visto, in genere ${STAY_RANGE}; per i passaporti italiani il sito ufficiale indica ${STAY_IT}. La K-ETA in sé non fissa questa durata.`,
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Serve in caso di scalo?" },
        {
          p: "Se non si entra nel Paese e non si lascia l'area di transito, di norma no. Chi lascia l'aeroporto effettua un ingresso, e si applicano quindi le condizioni di ingresso.",
        },
        { h2: "Posso lavorare?" },
        {
          p: "No. Sono consentiti turismo, visite e brevi impegni di lavoro, non un'attività lavorativa.",
        },
      ],
    },
    {
      slug: "chi-siamo",
      title: "Chi siamo e informazioni sul sito",
      description: "Chi gestisce questa guida indipendente alla K-ETA sudcoreana.",
      blocks: [
        { h2: "Gestore" },
        {
          p: "Questa è una guida indipendente all'autorizzazione elettronica di viaggio della Corea del Sud (K-ETA). Non siamo un ente pubblico e non abbiamo alcun legame con il governo sudcoreano o con l'autorità per l'immigrazione. Gestore: MediaX Co., Ltd. (Giappone). Contatto: webmaster@mediax.biz",
        },
        { h2: "Che cosa non facciamo" },
        {
          ul: [
            "Non riceviamo domande.",
            "Non riscuotiamo tariffe per le domande.",
            "Non forniamo consulenza legale o in materia di immigrazione.",
          ],
        },
        { h2: "Sull'esattezza delle informazioni" },
        {
          p: "Tutte le informazioni si basano sulle pubblicazioni ufficiali alla data indicata. Le regole cambiano; fa sempre fede il sito ufficiale. Le segnalazioni di errori sono benvenute e verranno corrette.",
        },
      ],
    },
    {
      slug: "privacy",
      title: "Informativa sulla privacy",
      description: "Quali dati tratta questo sito, per quale motivo e quali diritti Le spettano.",
      blocks: [
        { h2: "Panoramica" },
        {
          p: "Questo sito è composto da pagine informative statiche. Non prevede registrazione, vendita né raccolta di dati del passaporto. I dati personali sono trattati solo nella misura tecnicamente necessaria.",
        },
        { h2: "Log del server" },
        {
          p: "Il sito è distribuito tramite Cloudflare Pages. Durante la consultazione vengono registrati indirizzo IP, data e ora, indirizzo richiesto e dati del browser, ai fini del funzionamento stabile e della difesa da attacchi.",
        },
        { h2: "Cookie e statistiche" },
        {
          p: "Non utilizziamo cookie pubblicitari né script di tracciamento di terzi. Qualora in futuro venisse introdotta una misurazione delle visite, sarà descritta prima in questa sezione.",
        },
        { h2: "Link esterni" },
        {
          p: "Le pagine rimandano a siti ufficiali, ai quali si applicano le rispettive informative sulla privacy.",
        },
        { h2: "Contatto" },
        { p: "Per domande sulla privacy: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "termini",
      title: "Condizioni d'uso",
      description: "Le condizioni alle quali è possibile utilizzare le informazioni di questo sito.",
      blocks: [
        { h2: "Finalità" },
        {
          p: "I contenuti hanno scopo di informazione generale sulla K-ETA sudcoreana. Non costituiscono consulenza legale o in materia di immigrazione e non instaurano alcun rapporto di incarico.",
        },
        { h2: "Nessuna gestione delle domande" },
        {
          p: "Non siamo né un intermediario né un ente pubblico. Le domande si presentano esclusivamente tramite i canali ufficiali; non riceviamo moduli, tariffe o dati del passaporto.",
        },
        { h2: "Responsabilità" },
        {
          p: "Ci impegniamo a mantenere le informazioni aggiornate e corrette, ma non possiamo garantirne la completezza e l'assenza di errori. Rispondiamo dei danni derivanti dall'utilizzo solo in caso di dolo o colpa grave.",
        },
        { h2: "Diritto d'autore" },
        {
          p: "Testi e grafica sono protetti dal diritto d'autore. Non è consentita la riproduzione integrale senza autorizzazione; brevi citazioni con indicazione della fonte e link sono espressamente gradite.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "esenzione-keta-2027",
      title: `Esenzione dalla K-ETA prorogata fino al ${EXEMPT_UNTIL} — che cosa devono sapere i viaggiatori italiani`,
      description:
        "Da dove nasce l'esenzione, fino a quando vale e come regolarsi se il viaggio cade a cavallo della scadenza.",
      checked: CHECKED,
      blocks: [
        {
          p: `La Corea del Sud ha sospeso l'obbligo di K-ETA per alcuni Paesi, tra cui l'Italia. Con l'avviso ufficiale del 23 novembre 2026 la sospensione è stata prorogata di un ulteriore anno, dal 1° gennaio 2027 al ${EXEMPT_UNTIL} (ora coreana). In questo periodo i titolari di passaporto italiano si imbarcano senza K-ETA.`,
        },
        {
          source: {
            label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
            url: F.exemptionExtensionNoticeUrl,
          },
        },
        { h2: "Perché esiste l'esenzione" },
        {
          p: "È stata introdotta per attirare più visitatori e da allora è stata prorogata più di una volta. Si tratta quindi di una misura temporanea: il sistema in sé non è stato abolito.",
        },
        { h2: "L'Italia è nell'elenco dei Paesi esentati" },
        {
          p: "L'avviso di proroga si applica ai Paesi e alle regioni attualmente esentati, ma non li elenca. L'elenco dei 22 Paesi e regioni esentati è stato pubblicato dall'ambasciata della Repubblica di Corea e comprende l'Italia. Il numero 67, citato spesso, indica i Paesi e le regioni esenti da visto ai quali si applica la K-ETA, non quelli esentati. La verifica definitiva resta l'avviso a comparsa che appare su k-eta.go.kr quando si scansiona la pagina dati del passaporto.",
        },
        {
          source: {
            label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
            url: F.exemptionListUrl,
          },
        },
        { h2: "Chi viaggia a cavallo della scadenza deve fare attenzione" },
        {
          ul: [
            `Ingresso entro il ${EXEMPT_UNTIL}: al momento la K-ETA non serve`,
            `Ingresso dal ${REQUIRED_FROM}: salvo un'ulteriore proroga, la domanda tornerà obbligatoria`,
            "Viaggio a cavallo della scadenza: conta la regola in vigore il giorno dell'ingresso, non quella del giorno della prenotazione",
          ],
        },
        {
          note: `L'esenzione e la sua scadenza possono cambiare ancora. Non ci si affidi a vecchi articoli di blog: verificare su ${F.officialHost} poco prima della partenza.`,
        },
        { h2: "Se si desidera presentare la domanda nonostante l'esenzione" },
        {
          p: `È possibile. Il vantaggio è che all'arrivo non occorre compilare la carta di arrivo; la tariffa di ${F.fee} è comunque dovuta e non è rimborsabile. Le K-ETA già rilasciate restano valide fino alla scadenza. Può convenire a chi vuole risparmiare un passaggio in aeroporto; altrimenti non vi è motivo di farlo.`,
        },
      ],
    },
    {
      slug: "come-richiedere-keta",
      title: "Come richiedere la K-ETA: procedura ed errori tipici",
      description: `I canali ufficiali, la tariffa di ${F.fee}, i tempi di esame e gli errori che bloccano davvero le domande.`,
      blocks: [
        {
          p: `Quando la domanda è necessaria, si presenta esclusivamente su ${F.officialHost} o tramite l'app ufficiale. La tariffa governativa è di ${F.fee} (${USD_APPROX}) e l'esito arriva di norma entro ${DECISION}.`,
        },
        { h2: "Che cosa tenere a portata di mano" },
        {
          ul: [
            "Un passaporto valido",
            "Una foto del viso conforme ai requisiti",
            "L'alloggio e le date indicative del viaggio",
            "Una carta di credito per il pagamento online",
          ],
        },
        { h2: "Gli errori tipici" },
        {
          ul: [
            "Il nome è scritto in modo diverso rispetto al passaporto",
            "La foto non è conforme ai requisiti e viene respinta",
            "Si scambia un sito di intermediari per quello ufficiale e si paga un compenso di servizio",
            "La domanda viene presentata solo uno o due giorni prima della partenza: in caso di esame manuale i tempi diventano stretti",
          ],
        },
        {
          note: `L'indirizzo ufficiale è ${F.officialHost}. Nei risultati di ricerca gli annunci degli intermediari compaiono spesso più in alto: controllare l'indirizzo prima di inserire dati personali.`,
        },
        { h2: "Dopo l'approvazione" },
        {
          p: "L'autorizzazione è collegata elettronicamente al passaporto e non occorre stamparla. Si viaggia con lo stesso passaporto; dopo un cambio di passaporto occorre una nuova domanda.",
        },
      ],
    },
    {
      slug: "durata-soggiorno-corea",
      title: "Per quanto tempo si può restare in Corea del Sud — non lo decide la K-ETA",
      description:
        "La durata del soggiorno dipende dal regime di esenzione dal visto, non dalla K-ETA. Come si collegano i due elementi e perché la distinzione è importante.",
      blocks: [
        {
          p: "Molti riepiloghi scrivono «con la K-ETA 90 giorni». In questo modo si confondono due cose. La K-ETA è l'autorizzazione preventiva all'imbarco; la durata del soggiorno dipende dal regime di esenzione dal visto previsto per la propria cittadinanza.",
        },
        { h2: "La differenza" },
        {
          ul: [
            `Validità della K-ETA: ${F.validYears} anni, ingressi multipli`,
            `Durata consentita per ciascun ingresso: secondo il regime di esenzione dal visto, in genere ${STAY_RANGE}; per i passaporti italiani il sito ufficiale indica ${STAY_IT}`,
            "Durata effettivamente concessa: decisa dall'autorità di frontiera all'arrivo",
          ],
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Perché occorre tenerle distinte" },
        {
          p: "Perché i regimi di esenzione dal visto sono stabiliti e modificati tra singoli Stati. Chi pianifica un viaggio lungo perché «qualcuno è potuto restare 90 giorni» se ne assume il rischio. Prima di prenotare, verificare che cosa vale per il proprio passaporto.",
        },
        {
          note: "Una K-ETA approvata non garantisce l'ingresso. All'arrivo possono comunque essere chiesti il biglietto di ritorno, l'alloggio e lo scopo del viaggio.",
        },
      ],
    },
  ],
};
