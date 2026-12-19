import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31. desember 2027"; // = F.exemptionUntilExtended
const REQUIRED_FROM = "1. januar 2028"; // = dagen etter F.exemptionUntilExtended
const DECISION = "72 timer"; // = F.decisionTypical
const USD_APPROX = "ca. 7–8 amerikanske dollar"; // = F.feeUsdApprox
const STAY_RANGE = "30 til 90 dager"; // = F.stayRange
const STAY_NO = "90 dager"; // = F.stayByCountry.norway
const CHECKED = "19. desember 2026";

/**
 * ノルウェー語（ブークモール, /no/）。読者＝ノルウェーのパスポート保持者。
 *
 * ⚠️ ノルウェーは K-ETA の一時免除の対象（2027-12-31 まで延長・2026-11-23 公式告知、2026-12-19 確認）。
 *    読者にとっての事実は「いまは要らない。2028年1月1日以降は、再延長がなければ要る見込み」。
 *    「今すぐ申請」と書かない。任意申請は選択肢として触れるだけ。
 * ⚠️ 滞在日数はK-ETAでは決まらない。ノルウェー旅券は F.stayByCountry.norway（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体はノルウェー外務省の渡航情報と同じ「du」の丁寧な案内文。
 */
export const nor: LangContent = {
  code: "no",
  htmlLang: "nb",
  label: "Norsk",
  audience: "Norge",
  meta: {
    title: `Med norsk pass trenger du ikke K-ETA til og med ${EXEMPT_UNTIL} – og hva så?`,
    description: `For norske pass er kravet om K-ETA midlertidig opphevet til og med ${EXEMPT_UNTIL}. Deretter ventes kravet å gjelde igjen hvis unntaket ikke forlenges på nytt: ${F.fee}, gyldighet ${F.validYears} år.`,
  },
  header: {
    site: "K-ETA-guide",
    tagline: "Sør-Korea · Elektronisk reisetillatelse (K-ETA)",
    official: "Offisiell nettside",
  },
  hero: {
    eyebrow: "Sør-Korea · Elektronisk reisetillatelse · K-ETA",
    h1Before: "Med norsk pass ",
    h1Highlight: "trenger du ikke K-ETA",
    h1After: " akkurat nå",
    lead: `Sør-Korea har midlertidig opphevet kravet om K-ETA for en rekke land, blant dem Norge. Unntaket er forlenget til og med ${EXEMPT_UNTIL}. Fram til da kan du reise uten å søke. Fra og med ${REQUIRED_FROM} ventes kravet å gjelde igjen hvis unntaket ikke forlenges ytterligere: ${F.fee}, gyldighet ${F.validYears} år.`,
    ctaPrimary: "Sjekk på den offisielle nettsiden",
    ctaSecondary: "Trenger jeg den nå?",
    disclaimer: "Uavhengig guide · ingen tilknytning til Sør-Koreas regjering · Oppdatert",
    imageAlt: "Svungent tak på et koreansk palass med Seouls skyline i bakgrunnen",
  },
  stats: [
    { v: "Ingen søknad", l: `til og med ${EXEMPT_UNTIL}`, s: "gjelder norske pass" },
    { v: F.fee, l: "Gebyr deretter", s: USD_APPROX },
    { v: `${F.validYears} år`, l: "Gyldighet", s: "flere innreiser" },
    { v: DECISION, l: "Avgjørelse", s: "søk i god tid" },
  ],
  whatIs: {
    h2: "Trenger jeg K-ETA nå? Ja eller nei?",
    p1: `Nei. Som ledd i sine turismetiltak har Sør-Korea opphevet kravet om K-ETA for flere land, og unntaket er forlenget mer enn én gang. Med den offisielle kunngjøringen av 23. november 2026 ble det forlenget til og med ${EXEMPT_UNTIL}. Fram til da reiser du med norsk pass uten K-ETA.`,
    p2: `Unntaket er imidlertid midlertidig. Hvis det ikke forlenges igjen, gjelder kravet om søknad på nytt fra og med ${REQUIRED_FROM}. Norge står på listen over unntatte land som Republikken Koreas ambassade har offentliggjort. Den endelige kontrollen er likevel hurtigvinduet som vises på ${F.officialHost} når du skanner passets personside i den offisielle søknaden.`,
  },
  features: [
    {
      h: "Du kan fortsatt søke",
      p: "Også den som er unntatt, kan søke frivillig. Den praktiske fordelen er at du med K-ETA ikke trenger å fylle ut ankomstkortet. Gebyret må likevel betales og refunderes ikke, så du må selv vurdere om det er verdt det.",
    },
    {
      h: "K-ETA bestemmer ikke hvor lenge du kan bli",
      p: `Tillatelsen gjelder bare selve ombordstigningen. Hvor lenge du kan oppholde deg i landet, avhenger av visumfritaket som gjelder for ditt statsborgerskap (vanligvis ${STAY_RANGE}; for norske pass ${STAY_NO}). Avgjørelsen om innreise tas av grensekontrollen.`,
    },
    {
      h: "Bare de offisielle kanalene er ekte",
      p: `Søknaden sendes utelukkende på ${F.officialHost} og i den offisielle appen. Det statlige gebyret er ${F.fee}. Nettsider som tar vesentlig mer, er mellomledd.`,
    },
  ],
  eligibility: {
    h2: "Hva du bør gjøre nå",
    lead: "Svaret avhenger av passet ditt og innreisedatoen. Unntaket er allerede forlenget mer enn én gang. Republikken Koreas ambassade har offentliggjort listen over unntatte land, og Norge står på den. Den endelige bekreftelsen er hurtigvinduet som vises når du skanner passet i den offisielle søknaden (nettside eller app).",
    th: ["Din situasjon", "Kreves K-ETA?", "Hva du bør gjøre", "Pris"],
    rows: [
      [
        `Norsk pass, innreise senest ${EXEMPT_UNTIL}`,
        "Nei",
        "Du kan reise. Den som vil slippe ankomstkortet, kan søke frivillig",
        "0 uten søknad",
      ],
      [
        `Innreise fra og med ${REQUIRED_FROM}`,
        "Sannsynligvis ja",
        `Sjekk kort før avreise på ${F.officialHost} om unntaket er forlenget, og søk ellers i god tid`,
        F.fee,
      ],
      [
        "Visumfritt land som ikke er unntatt fra K-ETA",
        "Ja",
        `Søknad på ${F.officialHost}`,
        F.fee,
      ],
      ["Pass uten visumfritak", "Ikke relevant", "Det kreves visum, ikke K-ETA", "etter visumet"],
    ],
    note: `Listen over de 22 unntatte landene og regionene er offentliggjort av Republikken Koreas ambassade og omfatter Norge. Tallet 67, som ofte nevnes, viser ifølge de offisielle ofte stilte spørsmålene til de visumfrie landene og regionene som omfattes av K-ETA, ikke de unntatte. Den offisielle forlengelseskunngjøringen lister ikke opp landene: den som er unntatt, får et hurtigvindu når passets personside skannes i søknaden på ${F.officialHost}. Kontrollert ${CHECKED}.`,
  },
  steps: {
    h2: "Slik foregår søknaden når den er nødvendig",
    items: [
      {
        h: "Sjekk først om du er unntatt",
        p: `Unntaket gjelder til og med ${EXEMPT_UNTIL}. Når du starter søknaden på ${F.officialHost} eller i den offisielle appen og skanner passets personside, viser et hurtigvindu om du er unntatt.`,
      },
      {
        h: "Bruk den offisielle nettsiden eller appen",
        p: `Bare ${F.officialHost} og den offisielle appen er ekte kanaler. Det statlige gebyret er ${F.fee}; høyere priser inneholder et gebyr for å fylle ut skjemaet for deg.`,
      },
      {
        h: "Last opp bilde og betal",
        p: "Oppgi passopplysninger, et ansiktsbilde og opplysninger om reisen, og betal deretter med kort. Alle opplysninger må stemme nøyaktig overens med passet.",
      },
      {
        h: "Reis først når du har fått avgjørelsen",
        p: `Behandlingen tar normalt opptil ${DECISION}, uten garanti. Ikke søk samme dag som du reiser. En utstedt tillatelse garanterer heller ikke innreise.`,
      },
    ],
    cta: `Til ${F.officialHost}`,
  },
  rules: {
    h2: "Hva som er tillatt, og hva som ikke er det",
    allowedH: "Tillatt",
    allowed: [
      "Turisme og besøk hos familie og venner",
      "Kortere forretningsopphold som møter og konferanser",
      "Flere innreiser i gyldighetsperioden",
      "Frivillig søknad for å slippe ankomstkortet",
    ],
    deniedH: "Ikke tillatt",
    denied: [
      "Å arbeide mot betaling i Sør-Korea",
      "Å bli lenger enn visumfritaket tillater",
      "Å bruke K-ETA i stedet for visum (uten visumfritak kreves det fortsatt visum)",
      "Å søke via uoffisielle nettsider i den tro at det går raskere",
    ],
  },
  border: {
    h2: "Ved ankomst",
    p: "Reis med det samme passet som du søkte med: tillatelsen er elektronisk knyttet til dette passet, og du trenger ikke å skrive ut noe. Hvor lenge du kan bli, avhenger av visumfritaket; avgjørelsen tas av grensekontrollen, og en utstedt K-ETA garanterer ikke innreise. Den som har K-ETA, trenger ikke å fylle ut ankomstkortet; den som ikke har K-ETA, også unntatte statsborgere, fyller det ut (også i elektronisk form). Derfor søker noen reisende også i unntaksperioden.",
  },
  faq: {
    h2: "Ofte stilte spørsmål",
    items: [
      {
        q: "Trenger jeg K-ETA nå med norsk pass?",
        a: `Nei. Kravet er opphevet for Norge og andre land til og med ${EXEMPT_UNTIL}. Fram til da reiser du uten søknad. Norge står på listen over unntatte land som Republikken Koreas ambassade har offentliggjort; den endelige kontrollen er hurtigvinduet som vises når du skanner passet i den offisielle søknaden på ${F.officialHost}.`,
      },
      {
        q: `Hva skjer etter ${EXEMPT_UNTIL}?`,
        a: `Hvis unntaket ikke forlenges igjen, gjelder kravet om søknad på nytt fra og med ${REQUIRED_FROM}. Unntaket er allerede forlenget flere ganger, så utfallet er ikke sikkert. Den som reiser rundt den datoen, bør undersøke saken i god tid.`,
      },
      {
        q: "Hvorfor søker noen til tross for unntaket?",
        a: "Fordi man med K-ETA ikke trenger å fylle ut ankomstkortet. Gebyret må likevel betales, og det er det eneste som må veies opp mot fordelen.",
      },
      {
        q: "Hva koster K-ETA?",
        a: `Det statlige gebyret er ${F.fee} (${USD_APPROX}) og betales med kort i søknaden. Vesentlig høyere priser kommer fra mellomledd.`,
      },
      {
        q: "Hvor lenge gjelder den?",
        a: `${F.validYears} år fra utstedelsen, eller til passets utløpsdato hvis den kommer tidligere. I den perioden er flere innreiser tillatt.`,
      },
      {
        q: "Hvor lenge kan jeg bli?",
        a: `Det avgjøres ikke av K-ETA, men av visumfritaket som gjelder for ditt statsborgerskap (vanligvis ${STAY_RANGE}; for norske pass oppgir den offisielle nettsiden ${STAY_NO}). Den faktiske oppholdstiden fastsettes av grensekontrollen.`,
      },
      {
        q: "Er K-ETA et visum?",
        a: "Nei. Det er en forhåndstillatelse for dem som allerede kan reise inn uten visum. Uten visumfritak kreves det visum.",
      },
    ],
  },
  cta: {
    h2: "Sjekk din situasjon på den offisielle nettsiden",
    p: `Bare ${F.officialHost} og den offisielle appen er ekte kanaler. Denne guiden er uavhengig og tar ikke imot søknader.`,
    button: `Åpne ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Uavhengig guide. Ingen tilknytning til Sør-Koreas regjering, utlendingsmyndighetene eller ${F.officialHost}. Vi tar ikke imot søknader: søknad skjer utelukkende via de offisielle kanalene.`,
  },
  ui: {
    updated: "Oppdatert",
    backToTop: "Til toppen",
    languages: "Språk",
    articles: "Flere temaer",
    readMore: "Les mer",
    updatedLabel: "19. desember 2026",
  },
  pages: [
    {
      slug: "keta-pris",
      title: "Hva koster K-ETA – og må du betale?",
      description:
        "Det offisielle gebyret, om du må betale i unntaksperioden, og hvorfor noen nettsider tar vesentlig mer.",
      blocks: [
        { h2: "Før gebyret: må du i det hele tatt søke?" },
        {
          p: `Norske pass er for tiden unntatt fra K-ETA (til og med ${EXEMPT_UNTIL}). I de fleste tilfeller trenger du derfor verken å søke eller betale. Avklar det spørsmålet først og først deretter spørsmålet om gebyr.`,
        },
        { h2: "Det offisielle gebyret når søknad er nødvendig" },
        {
          p: `Hvis søknad er nødvendig, er gebyret ${F.fee} (${USD_APPROX}). Det er beløpet som betales til den koreanske myndigheten. Det finnes ingen andre obligatoriske kostnader.`,
        },
        { h2: "Hvorfor det finnes høyere priser på nettet" },
        {
          p: `Nettsider som tar vesentlig mer enn ${F.fee}, er som regel mellomledd som tar betalt for å fylle ut skjemaet. Det gjør verken behandlingen raskere eller en godkjenning mer sannsynlig.`,
        },
        {
          ul: [
            `Offisiell nettside: ${F.officialHost}`,
            "Det finnes ingen offisiell betalt hurtigbehandling",
            "Den som er unntatt, men likevel søker, betaler gebyret; ifølge den offisielle kunngjøringen er fordelen at ankomstkortet ikke er nødvendig",
          ],
        },
        {
          note: "Den dyreste feilen er ikke å velge feil tilbyder, men å betale uten å ha behov for det. Sjekk først, betal etterpå.",
        },
      ],
    },
    {
      slug: "keta-dokumenter",
      title: "Hva du trenger for å søke om K-ETA",
      description: "Opplysningene som faktisk etterspørres, og kravene til bildet.",
      blocks: [
        { h2: "Hva du trenger" },
        {
          ul: [
            "Et gyldig pass (passnummer og utløpsdato oppgis)",
            "Et digitalt ansiktsbilde (lastes opp i søknaden)",
            "En e-postadresse du har tilgang til",
            "Overnatting i Korea (navn og adresse)",
            "Et betalingsmiddel (kredittkort)",
          ],
        },
        { h2: "Krav til bildet" },
        {
          p: "Bildet skal være nytt, tatt rett forfra og ha ensfarget bakgrunn. Ifølge de offisielle ofte stilte spørsmålene: i farger, i JPG-format, høyst 20 MB, uten hatt, skjerf eller solbriller, ansiktet rett forfra (ca. 75 % av bildet), øynene åpne og rettet mot kameraet. Sikrest er en hvit vegg og jevnt lys.",
        },
        { h2: "Hvis overnattingen ennå ikke er bestemt" },
        {
          p: "Oppgi den planlagte overnattingen. En senere endring gjør ikke en allerede utstedt K-ETA ugyldig. Det viktige er ikke å la feltet stå tomt og ikke å oppgi en oppdiktet adresse.",
        },
        {
          note: "Skriv navnet nøyaktig som i passet. Ved avvik kan flyselskapet få problemer med å finne tillatelsen ved innsjekking.",
        },
      ],
    },
    {
      slug: "keta-behandlingstid",
      title: "Hvor lang tid tar K-ETA?",
      description:
        "Hva «normalt innen 72 timer» betyr i praksis, hva som forsinker behandlingen, og hvorfor det ikke finnes et raskere alternativ.",
      blocks: [
        { h2: "Den offisielle opplysningen" },
        {
          p: `Ifølge de offisielle opplysningene kommer avgjørelsen normalt innen ${DECISION}. Det er en retningslinje, ikke et løfte. I høysesongen kan det ta lengre tid.`,
        },
        { h2: "Hva som forsinker behandlingen" },
        {
          ul: [
            "Opplysninger som ikke stemmer overens med passet",
            "Et bilde som ikke oppfyller kravene og må lastes opp på nytt",
            "En tidligere avvisning på grensen eller et overskredet opphold",
            "Mange søknader i forkant av helligdager",
          ],
        },
        { h2: "Det finnes ingen betalt hurtigbehandling" },
        {
          p: "Myndigheten tilbyr ingen raskere behandling. Den som markedsfører noe slikt, gjør i beste fall sin egen utfylling av skjemaet raskere, men endrer ikke rekkefølgen i behandlingen.",
        },
        {
          note: "Ikke søk dagen før avreise. Riktig tidspunkt er så snart reisen er bestemt.",
        },
      ],
    },
    {
      slug: "keta-gyldighet",
      title: "K-ETAs gyldighet, og hva som gjelder ved nytt pass",
      description:
        "Hvor lenge en utstedt K-ETA kan brukes, hvorfor et nytt pass gjør den ugyldig, og hvordan gyldigheten skiller seg fra oppholdstiden.",
      blocks: [
        { h2: "Gyldighetsperiode" },
        {
          p: `En K-ETA kan brukes i ${F.validYears} år fra utstedelsen og gir mulighet for flere innreiser i den perioden. Hvis passet utløper tidligere, opphører K-ETA samtidig med passet.`,
        },
        { h2: "Nytt pass, ny K-ETA" },
        {
          p: "Tillatelsen er knyttet til passnummeret. Etter fornyelse, tap eller ny utstedelse kan den gamle K-ETA ikke lenger brukes, og det må sendes en ny søknad med det nye passet. Dette er lett å overse.",
        },
        { h2: "Gyldighet er ikke det samme som oppholdstid" },
        {
          p: `De to blandes ofte sammen. De ${F.validYears} årene angir hvor lenge tillatelsen kan brukes, ikke hvor lenge du kan bli ved hver innreise. Det avgjøres av visumfritaket og er vanligvis ${STAY_RANGE}.`,
        },
        {
          note: "Hvor mange dager som faktisk gis, avgjøres av grensekontrollen ved ankomst.",
        },
      ],
    },
    {
      slug: "keta-status",
      title: "Sjekk status for K-ETA – hvis e-posten ikke kommer",
      description:
        "Hvordan du sjekker søknadens status, og hvor du under ingen omstendigheter bør oppgi passnummeret ditt.",
      blocks: [
        { h2: "Avgjørelsen kommer per e-post" },
        {
          p: "Når behandlingen er avsluttet, sendes det en melding. K-ETA er elektronisk knyttet til passet og skal ikke skrives ut. Et skjermbilde kan likevel være praktisk å ha.",
        },
        { h2: "Hvis e-posten ikke kommer" },
        {
          ul: [
            "Sjekk først mappene for søppelpost og reklame",
            "Kontroller at den oppgitte adressen ikke inneholder skrivefeil",
            `Sjekk status med søknadsnummeret på ${F.officialHost}`,
          ],
        },
        { h2: "Oppgi passnummeret bare på den offisielle nettsiden" },
        {
          p: `Det eneste stedet der du skal oppgi passnummeret ditt, er ${F.officialHost}. Tredjeparter som tilbyr en betalt «statussjekk», er unødvendige, og de får tilgang til passopplysningene dine.`,
        },
        {
          note: "Ved innsjekking kontrollerer flyselskapet status direkte i det koreanske systemet. Det er derfor ingen ulempe å ikke ha en utskrift.",
        },
      ],
    },
    {
      slug: "keta-sporsmal",
      title: "K-ETA: ofte stilte spørsmål",
      description: "Korte svar på de vanligste spørsmålene fra reisende med norsk pass.",
      checked: CHECKED,
      blocks: [
        { h2: "Trenger jeg den nå eller ikke?" },
        {
          p: `Norge er for tiden unntatt fra K-ETA til og med ${EXEMPT_UNTIL} etter forlengelsen som ble kunngjort 23. november 2026; unntaket var allerede forlenget tidligere. Norge står på listen over unntatte land som Republikken Koreas ambassade har offentliggjort; den endelige bekreftelsen er hurtigvinduet som vises når du skanner passet i den offisielle søknaden. Hvis unntaket ikke forlenges igjen, kreves K-ETA fra og med ${REQUIRED_FROM}.`,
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
        { h2: "Hva skjer hvis jeg likevel søker i unntaksperioden?" },
        {
          p: "Det er frivillig og medfører ingen ulemper. Gebyret må betales og refunderes ikke; ifølge den offisielle kunngjøringen er fordelen at du ikke trenger å fylle ut ankomstkort. Allerede utstedte K-ETA gjelder til utløpsdatoen.",
        },
        { h2: "Er K-ETA et visum?" },
        {
          p: "Nei. Det er en elektronisk forhåndstillatelse. Også med tillatelse er det grensekontrollen som avgjør innreisen.",
        },
        { h2: "Hvor lenge kan jeg bli?" },
        {
          p: `Det fastsettes av visumfritaket, vanligvis ${STAY_RANGE}; for norske pass oppgir den offisielle nettsiden ${STAY_NO}. K-ETA i seg selv fastsetter ikke den perioden.`,
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Trenger jeg den ved mellomlanding?" },
        {
          p: "Hvis du ikke reiser inn i landet og ikke forlater transittområdet, er den som regel ikke nødvendig. Den som forlater flyplassen, reiser inn i landet, og da gjelder innreisevilkårene.",
        },
        { h2: "Kan jeg arbeide?" },
        {
          p: "Nei. Turisme, besøk og kortere forretningsopphold er tillatt, men ikke lønnet arbeid.",
        },
      ],
    },
    {
      slug: "om-oss",
      title: "Om oss og om nettsiden",
      description: "Hvem som driver denne uavhengige guiden til Sør-Koreas K-ETA.",
      blocks: [
        { h2: "Utgiver" },
        {
          p: "Dette er en uavhengig guide til Sør-Koreas elektroniske reisetillatelse (K-ETA). Vi er ikke en myndighet og har ingen tilknytning til Sør-Koreas regjering eller utlendingsmyndigheter. Utgiver: MediaX Co., Ltd. (Japan). Kontakt: webmaster@mediax.biz",
        },
        { h2: "Hva vi ikke gjør" },
        {
          ul: [
            "Vi tar ikke imot søknader.",
            "Vi krever ingen søknadsgebyrer.",
            "Vi gir ingen juridisk eller utlendingsrettslig rådgivning.",
          ],
        },
        { h2: "Om opplysningenes riktighet" },
        {
          p: "Alle opplysninger bygger på offisielle publikasjoner per den angitte datoen. Reglene endres; den offisielle nettsiden gjelder alltid. Meldinger om feil tas gjerne imot og rettes.",
        },
      ],
    },
    {
      slug: "personvern",
      title: "Personvernerklæring",
      description: "Hvilke opplysninger nettsiden behandler, hvorfor, og hvilke rettigheter du har.",
      blocks: [
        { h2: "Oversikt" },
        {
          p: "Nettsiden består av statiske informasjonssider. Den har ingen registrering, ikke noe salg og samler ikke inn passopplysninger. Personopplysninger behandles bare i den grad det er teknisk nødvendig.",
        },
        { h2: "Serverlogger" },
        {
          p: "Nettsiden leveres via Cloudflare Pages. Ved besøk registreres IP-adresse, dato og klokkeslett, den forespurte adressen og nettleseropplysninger for å sikre stabil drift og beskyttelse mot angrep.",
        },
        { h2: "Informasjonskapsler og statistikk" },
        {
          p: "Vi bruker ingen informasjonskapsler for reklame og ingen sporingsskript fra tredjeparter. Hvis det i framtiden innføres besøksmåling, beskrives den først i dette avsnittet.",
        },
        { h2: "Eksterne lenker" },
        {
          p: "Sidene lenker til offisielle nettsider, der deres egne personvernerklæringer gjelder.",
        },
        { h2: "Kontakt" },
        { p: "Spørsmål om personvern: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "vilkar",
      title: "Bruksvilkår",
      description: "Vilkårene som gjelder for bruken av opplysningene på nettsiden.",
      blocks: [
        { h2: "Formål" },
        {
          p: "Innholdet er generell informasjon om Sør-Koreas K-ETA. Det utgjør ikke juridisk eller utlendingsrettslig rådgivning og etablerer ikke noe avtaleforhold.",
        },
        { h2: "Ingen behandling av søknader" },
        {
          p: "Vi er verken mellomledd eller myndighet. Søknader sendes utelukkende via de offisielle kanalene; vi tar ikke imot skjemaer, gebyrer eller passopplysninger.",
        },
        { h2: "Ansvar" },
        {
          p: "Vi bestreber oss på å holde opplysningene oppdaterte og korrekte, men kan ikke garantere at de er fullstendige og feilfrie. Vi er ansvarlige for skader som følge av bruken bare ved forsett eller grov uaktsomhet.",
        },
        { h2: "Opphavsrett" },
        {
          p: "Tekster og grafikk er beskyttet av opphavsrett. Full gjengivelse uten tillatelse er ikke tillatt; korte sitater med kildeangivelse og lenke er uttrykkelig velkomne.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "keta-unntak-2027",
      title: `Unntaket fra K-ETA forlenget til og med ${EXEMPT_UNTIL} – dette bør norske reisende vite`,
      description:
        "Bakgrunnen for unntaket, hvor lenge det gjelder, og hva du bør gjøre hvis reisen faller rundt sluttdatoen.",
      checked: CHECKED,
      blocks: [
        {
          p: `Sør-Korea har opphevet kravet om K-ETA for en rekke land, blant dem Norge. Med den offisielle kunngjøringen av 23. november 2026 ble unntaket forlenget med ytterligere ett år, fra 1. januar 2027 til og med ${EXEMPT_UNTIL} (koreansk tid). I den perioden kan innehavere av norsk pass gå om bord uten K-ETA.`,
        },
        {
          source: {
            label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
            url: F.exemptionExtensionNoticeUrl,
          },
        },
        { h2: "Hvorfor unntaket finnes" },
        {
          p: "Det ble innført for å tiltrekke flere besøkende og har siden blitt forlenget mer enn én gang. Det dreier seg altså om et midlertidig tiltak: selve ordningen er ikke avskaffet.",
        },
        { h2: "Norge står på listen over unntatte land" },
        {
          p: "Forlengelseskunngjøringen gjelder de landene og regionene som for tiden er unntatt, men lister dem ikke opp. Listen over de 22 unntatte landene og regionene er offentliggjort av Republikken Koreas ambassade og omfatter Norge. Tallet 67, som ofte nevnes, viser til de visumfrie landene og regionene som omfattes av K-ETA, ikke de unntatte. Den endelige kontrollen er fortsatt hurtigvinduet som vises på k-eta.go.kr når passets personside skannes.",
        },
        {
          source: {
            label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
            url: F.exemptionListUrl,
          },
        },
        { h2: "Vær oppmerksom hvis reisen faller rundt sluttdatoen" },
        {
          ul: [
            `Innreise senest ${EXEMPT_UNTIL}: K-ETA er ikke nødvendig per i dag`,
            `Innreise fra og med ${REQUIRED_FROM}: hvis unntaket ikke forlenges igjen, kreves det søknad på nytt`,
            "Reise rundt sluttdatoen: det er regelen på innreisedagen som er avgjørende, ikke den som gjaldt da du bestilte",
          ],
        },
        {
          note: `Unntaket og sluttdatoen kan endres igjen. Ikke stol på eldre blogginnlegg, men sjekk på ${F.officialHost} kort før avreise.`,
        },
        { h2: "Hvis du vil søke til tross for unntaket" },
        {
          p: `Det er mulig. Fordelen er at du ikke trenger å fylle ut ankomstkortet ved ankomst; gebyret på ${F.fee} må likevel betales og refunderes ikke. Allerede utstedte K-ETA gjelder til utløpsdatoen. Det kan lønne seg for den som vil spare et trinn på flyplassen; ellers er det ingen grunn til å søke.`,
        },
      ],
    },
    {
      slug: "soke-om-keta",
      title: "Slik søker du om K-ETA: trinn for trinn og vanlige feil",
      description: `De offisielle kanalene, gebyret på ${F.fee}, behandlingstiden og feilene som faktisk stopper søknader.`,
      blocks: [
        {
          p: `Når søknad er nødvendig, sendes den utelukkende på ${F.officialHost} eller i den offisielle appen. Det statlige gebyret er ${F.fee} (${USD_APPROX}), og avgjørelsen kommer normalt innen ${DECISION}.`,
        },
        { h2: "Hva du bør ha klart" },
        {
          ul: [
            "Et gyldig pass",
            "Et ansiktsbilde som oppfyller kravene",
            "Overnatting og omtrentlige reisedatoer",
            "Et kredittkort for betaling på nett",
          ],
        },
        { h2: "Vanlige feil" },
        {
          ul: [
            "Navnet staves annerledes enn i passet",
            "Bildet oppfyller ikke kravene og avvises",
            "En mellomleddsnettside forveksles med den offisielle, og det betales et servicegebyr",
            "Søknaden sendes først en eller to dager før avreise: ved manuell behandling blir tiden knapp",
          ],
        },
        {
          note: `Den offisielle adressen er ${F.officialHost}. I søkeresultatene vises annonser fra mellomledd ofte høyere opp: kontroller adressen før du skriver inn personopplysninger.`,
        },
        { h2: "Etter godkjenningen" },
        {
          p: "Tillatelsen er elektronisk knyttet til passet og skal ikke skrives ut. Reis med det samme passet; etter bytte av pass kreves en ny søknad.",
        },
      ],
    },
    {
      slug: "oppholdets-lengde-korea",
      title: "Hvor lenge du kan bli i Sør-Korea – det avgjøres ikke av K-ETA",
      description:
        "Oppholdstiden avhenger av visumfritaket, ikke av K-ETA. Slik henger de to sammen, og derfor er forskjellen viktig.",
      blocks: [
        {
          p: "Mange oversikter skriver «med K-ETA 90 dager». Dermed blandes to ting sammen. K-ETA er forhåndstillatelsen til ombordstigning; oppholdstiden avhenger av visumfritaket som gjelder for ditt statsborgerskap.",
        },
        { h2: "Forskjellen" },
        {
          ul: [
            `K-ETAs gyldighet: ${F.validYears} år, flere innreiser`,
            `Tillatt oppholdstid per innreise: etter visumfritaket, vanligvis ${STAY_RANGE}; for norske pass oppgir den offisielle nettsiden ${STAY_NO}`,
            "Faktisk tildelt oppholdstid: avgjøres av grensekontrollen ved ankomst",
          ],
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Hvorfor de må holdes adskilt" },
        {
          p: "Fordi visumfritak fastsettes og endres mellom de enkelte statene. Den som planlegger en lang reise fordi «en annen fikk bli i 90 dager», løper en risiko. Sjekk hva som gjelder for passet ditt før du bestiller.",
        },
        {
          note: "En utstedt K-ETA garanterer ikke innreise. Ved ankomst kan du fortsatt bli spurt om returbillett, overnatting og formålet med reisen.",
        },
      ],
    },
  ],
};
