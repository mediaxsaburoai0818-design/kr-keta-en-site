import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31. december 2027"; // = F.exemptionUntilExtended
const REQUIRED_FROM = "1. januar 2028"; // = dagen efter F.exemptionUntilExtended
const DECISION = "72 timer"; // = F.decisionTypical
const USD_APPROX = "ca. 7–8 amerikanske dollar"; // = F.feeUsdApprox
const STAY_RANGE = "30 til 90 dage"; // = F.stayRange
const STAY_DK = "90 dage"; // = F.stayByCountry.denmark
const CHECKED = "19. december 2026";

/**
 * デンマーク語（/da/）。読者＝デンマークのパスポート保持者。
 *
 * ⚠️ デンマークは K-ETA の一時免除の対象（2027-12-31 まで延長・2026-11-23 公式告知、2026-12-19 確認）。
 *    読者にとっての事実は「いまは要らない。2028年1月1日以降は、再延長がなければ要る見込み」。
 *    「今すぐ申請」と書かない。任意申請は選択肢として触れるだけ。
 * ⚠️ 滞在日数はK-ETAでは決まらない。デンマーク旅券は F.stayByCountry.denmark（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体はデンマーク外務省の渡航情報と同じ「du」の丁寧な案内文。
 */
export const da: LangContent = {
  code: "da",
  htmlLang: "da",
  label: "Dansk",
  audience: "Danmark",
  meta: {
    title: `Med dansk pas skal du ikke have K-ETA til og med ${EXEMPT_UNTIL} – og hvad så?`,
    description: `For danske pas er kravet om K-ETA midlertidigt suspenderet til og med ${EXEMPT_UNTIL}. Derefter forventes kravet at gælde igen, hvis fritagelsen ikke forlænges på ny: ${F.fee}, gyldighed ${F.validYears} år.`,
  },
  header: {
    site: "K-ETA-guide",
    tagline: "Sydkorea · Elektronisk rejsetilladelse (K-ETA)",
    official: "Officiel hjemmeside",
  },
  hero: {
    eyebrow: "Sydkorea · Elektronisk rejsetilladelse · K-ETA",
    h1Before: "Med dansk pas ",
    h1Highlight: "skal du ikke have K-ETA",
    h1After: " lige nu",
    lead: `Sydkorea har midlertidigt suspenderet kravet om K-ETA for en række lande, herunder Danmark. Fritagelsen er forlænget til og med ${EXEMPT_UNTIL}. Indtil da kan du rejse uden at ansøge. Fra og med ${REQUIRED_FROM} forventes kravet at gælde igen, hvis fritagelsen ikke forlænges yderligere: ${F.fee}, gyldighed ${F.validYears} år.`,
    ctaPrimary: "Tjek på den officielle hjemmeside",
    ctaSecondary: "Skal jeg have den nu?",
    disclaimer: "Uafhængig guide · ingen tilknytning til Sydkoreas regering · Opdateret",
    imageAlt: "Svungent tag på et koreansk palads med Seouls skyline i baggrunden",
  },
  stats: [
    { v: "Ingen ansøgning", l: `til og med ${EXEMPT_UNTIL}`, s: "gælder danske pas" },
    { v: F.fee, l: "Gebyr derefter", s: USD_APPROX },
    { v: `${F.validYears} år`, l: "Gyldighed", s: "flere indrejser" },
    { v: DECISION, l: "Afgørelse", s: "ansøg i god tid" },
  ],
  whatIs: {
    h2: "Skal jeg have K-ETA nu? Ja eller nej?",
    p1: `Nej. Som led i sine turismetiltag har Sydkorea suspenderet kravet om K-ETA for flere lande, og fritagelsen er blevet forlænget mere end én gang. Med den officielle meddelelse af 23. november 2026 blev den forlænget til og med ${EXEMPT_UNTIL}. Indtil da rejser du med dansk pas uden K-ETA.`,
    p2: `Fritagelsen er dog midlertidig. Hvis den ikke forlænges igen, gælder kravet om ansøgning på ny fra og med ${REQUIRED_FROM}. Danmark står på den liste over fritagne lande, som Republikken Koreas ambassade har offentliggjort. Den endelige kontrol er dog det pop op-vindue, der vises på ${F.officialHost}, når du scanner passets personside i den officielle ansøgning.`,
  },
  features: [
    {
      h: "Du kan stadig ansøge",
      p: "Også den, der er fritaget, kan ansøge frivilligt. Den praktiske fordel er, at du med en K-ETA ikke skal udfylde ankomstkortet. Gebyret skal dog betales og refunderes ikke, så du må selv vurdere, om det er det værd.",
    },
    {
      h: "K-ETA bestemmer ikke, hvor længe du må blive",
      p: `Tilladelsen gælder kun selve boardingen. Hvor længe du må opholde dig i landet, afhænger af den visumfritagelse, der gælder for dit statsborgerskab (som regel ${STAY_RANGE}; for danske pas ${STAY_DK}). Afgørelsen om indrejse træffes af grænsekontrollen.`,
    },
    {
      h: "Kun de officielle kanaler er ægte",
      p: `Ansøgningen indgives udelukkende på ${F.officialHost} og i den officielle app. Det statslige gebyr er ${F.fee}. Hjemmesider, der tager væsentligt mere, er mellemmænd.`,
    },
  ],
  eligibility: {
    h2: "Hvad du bør gøre nu",
    lead: "Svaret afhænger af dit pas og din indrejsedato. Fritagelsen er allerede forlænget mere end én gang. Republikken Koreas ambassade har offentliggjort listen over fritagne lande, og Danmark står på den. Den endelige bekræftelse er det pop op-vindue, der vises, når du scanner passet i den officielle ansøgning (hjemmeside eller app).",
    th: ["Din situation", "Kræves K-ETA?", "Hvad du bør gøre", "Pris"],
    rows: [
      [
        `Dansk pas, indrejse senest ${EXEMPT_UNTIL}`,
        "Nej",
        "Du kan rejse. Den, der vil undgå ankomstkortet, kan ansøge frivilligt",
        "0 uden ansøgning",
      ],
      [
        `Indrejse fra og med ${REQUIRED_FROM}`,
        "Sandsynligvis ja",
        `Tjek kort før afrejsen på ${F.officialHost}, om fritagelsen er forlænget, og ansøg ellers i god tid`,
        F.fee,
      ],
      [
        "Visumfrit land, der ikke er fritaget for K-ETA",
        "Ja",
        `Ansøgning på ${F.officialHost}`,
        F.fee,
      ],
      ["Pas uden visumfritagelse", "Ikke relevant", "Der kræves visum, ikke K-ETA", "efter visummet"],
    ],
    note: `Listen over de 22 fritagne lande og regioner er offentliggjort af Republikken Koreas ambassade og omfatter Danmark. Tallet 67, som ofte nævnes, angiver ifølge de officielle ofte stillede spørgsmål de visumfrie lande og regioner, der er omfattet af K-ETA, ikke de fritagne. Den officielle forlængelsesmeddelelse opregner ikke landene: den, der er fritaget, får et pop op-vindue, når passets personside scannes i ansøgningen på ${F.officialHost}. Kontrolleret ${CHECKED}.`,
  },
  steps: {
    h2: "Sådan foregår ansøgningen, når den er nødvendig",
    items: [
      {
        h: "Tjek først, om du er fritaget",
        p: `Fritagelsen gælder til og med ${EXEMPT_UNTIL}. Når du påbegynder ansøgningen på ${F.officialHost} eller i den officielle app og scanner passets personside, viser et pop op-vindue, om du er fritaget.`,
      },
      {
        h: "Brug den officielle hjemmeside eller app",
        p: `Kun ${F.officialHost} og den officielle app er ægte kanaler. Det statslige gebyr er ${F.fee}; højere priser indeholder et gebyr for at udfylde formularen for dig.`,
      },
      {
        h: "Upload foto og betal",
        p: "Angiv pasoplysninger, et ansigtsfoto og oplysninger om rejsen, og betal derefter med kort. Alle oplysninger skal stemme nøjagtigt overens med passet.",
      },
      {
        h: "Rejs først, når du har fået afgørelsen",
        p: `Behandlingen tager normalt op til ${DECISION}, uden garanti. Ansøg ikke samme dag, som du rejser. En udstedt tilladelse garanterer heller ikke indrejse.`,
      },
    ],
    cta: `Til ${F.officialHost}`,
  },
  rules: {
    h2: "Hvad er tilladt, og hvad er ikke",
    allowedH: "Tilladt",
    allowed: [
      "Turisme og besøg hos familie og venner",
      "Kortere forretningsophold som møder og konferencer",
      "Flere indrejser i gyldighedsperioden",
      "Frivillig ansøgning for at undgå ankomstkortet",
    ],
    deniedH: "Ikke tilladt",
    denied: [
      "At arbejde mod betaling i Sydkorea",
      "At blive længere, end visumfritagelsen tillader",
      "At bruge K-ETA i stedet for visum (uden visumfritagelse kræves der stadig visum)",
      "At ansøge via uofficielle hjemmesider i den tro, at det går hurtigere",
    ],
  },
  border: {
    h2: "Ved ankomsten",
    p: "Rejs med det samme pas, som du ansøgte med: tilladelsen er elektronisk knyttet til dette pas, og du behøver ikke at printe noget. Hvor længe du må blive, afhænger af visumfritagelsen; afgørelsen træffes af grænsekontrollen, og en udstedt K-ETA garanterer ikke indrejse. Den, der har en K-ETA, skal ikke udfylde ankomstkortet; den, der ikke har en K-ETA, også fritagne statsborgere, udfylder det (også i elektronisk form). Derfor ansøger nogle rejsende også i fritagelsesperioden.",
  },
  faq: {
    h2: "Ofte stillede spørgsmål",
    items: [
      {
        q: "Skal jeg have K-ETA nu med dansk pas?",
        a: `Nej. Kravet er suspenderet for Danmark og andre lande til og med ${EXEMPT_UNTIL}. Indtil da rejser du uden ansøgning. Danmark står på den liste over fritagne lande, som Republikken Koreas ambassade har offentliggjort; den endelige kontrol er det pop op-vindue, der vises, når du scanner passet i den officielle ansøgning på ${F.officialHost}.`,
      },
      {
        q: `Hvad sker der efter ${EXEMPT_UNTIL}?`,
        a: `Hvis fritagelsen ikke forlænges igen, gælder kravet om ansøgning på ny fra og med ${REQUIRED_FROM}. Fritagelsen er allerede forlænget flere gange, så udfaldet er ikke sikkert. Den, der rejser omkring den dato, bør undersøge sagen i god tid.`,
      },
      {
        q: "Hvorfor ansøger nogle trods fritagelsen?",
        a: "Fordi man med en K-ETA ikke skal udfylde ankomstkortet. Gebyret skal dog betales, og det er det eneste, der skal vejes op imod fordelen.",
      },
      {
        q: "Hvad koster K-ETA?",
        a: `Det statslige gebyr er ${F.fee} (${USD_APPROX}) og betales med kort i ansøgningen. Væsentligt højere priser kommer fra mellemmænd.`,
      },
      {
        q: "Hvor længe gælder den?",
        a: `${F.validYears} år fra udstedelsen, eller til passets udløbsdato, hvis den falder tidligere. I den periode er flere indrejser tilladt.`,
      },
      {
        q: "Hvor længe må jeg blive?",
        a: `Det afgøres ikke af K-ETA, men af den visumfritagelse, der gælder for dit statsborgerskab (som regel ${STAY_RANGE}; for danske pas angiver den officielle hjemmeside ${STAY_DK}). Den faktiske opholdstid fastsættes af grænsekontrollen.`,
      },
      {
        q: "Er K-ETA et visum?",
        a: "Nej. Det er en forhåndstilladelse for dem, der allerede må rejse ind uden visum. Uden visumfritagelse kræves der visum.",
      },
    ],
  },
  cta: {
    h2: "Tjek din situation på den officielle hjemmeside",
    p: `Kun ${F.officialHost} og den officielle app er ægte kanaler. Denne guide er uafhængig og modtager ikke ansøgninger.`,
    button: `Åbn ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Uafhængig guide. Ingen tilknytning til Sydkoreas regering, immigrationsmyndighederne eller ${F.officialHost}. Vi modtager ikke ansøgninger: ansøgning sker udelukkende via de officielle kanaler.`,
  },
  ui: {
    updated: "Opdateret",
    backToTop: "Til toppen",
    languages: "Sprog",
    articles: "Flere emner",
    readMore: "Læs mere",
    updatedLabel: "19. december 2026",
  },
  pages: [
    {
      slug: "keta-pris",
      title: "Hvad koster K-ETA – og skal du betale?",
      description:
        "Det officielle gebyr, om du skal betale i fritagelsesperioden, og hvorfor nogle hjemmesider tager væsentligt mere.",
      blocks: [
        { h2: "Før gebyret: skal du overhovedet ansøge?" },
        {
          p: `Danske pas er i øjeblikket fritaget for K-ETA (til og med ${EXEMPT_UNTIL}). I de fleste tilfælde skal du derfor hverken ansøge eller betale. Afklar det spørgsmål først og først derefter spørgsmålet om gebyr.`,
        },
        { h2: "Det officielle gebyr, når ansøgning er nødvendig" },
        {
          p: `Hvis ansøgning er nødvendig, er gebyret ${F.fee} (${USD_APPROX}). Det er det beløb, der betales til den koreanske myndighed. Der er ingen andre obligatoriske omkostninger.`,
        },
        { h2: "Hvorfor der findes højere priser på nettet" },
        {
          p: `Hjemmesider, der tager væsentligt mere end ${F.fee}, er som regel mellemmænd, der tager betaling for at udfylde formularen. Det gør hverken behandlingen hurtigere eller en godkendelse mere sandsynlig.`,
        },
        {
          ul: [
            `Officiel hjemmeside: ${F.officialHost}`,
            "Der findes ingen officiel betalt hurtigbehandling",
            "Den, der er fritaget, men alligevel ansøger, betaler gebyret; ifølge den officielle meddelelse er fordelen, at ankomstkortet ikke er nødvendigt",
          ],
        },
        {
          note: "Den dyreste fejl er ikke at vælge den forkerte udbyder, men at betale uden at have behov for det. Tjek først, betal bagefter.",
        },
      ],
    },
    {
      slug: "keta-dokumenter",
      title: "Hvad du skal bruge for at ansøge om K-ETA",
      description: "De oplysninger, der faktisk efterspørges, og kravene til fotoet.",
      blocks: [
        { h2: "Hvad du skal bruge" },
        {
          ul: [
            "Et gyldigt pas (pasnummer og udløbsdato angives)",
            "Et digitalt ansigtsfoto (uploades i ansøgningen)",
            "En e-mailadresse, som du har adgang til",
            "Indkvartering i Korea (navn og adresse)",
            "Et betalingsmiddel (kreditkort)",
          ],
        },
        { h2: "Krav til fotoet" },
        {
          p: "Fotoet skal være nyt, taget lige forfra og have en ensfarvet baggrund. Ifølge de officielle ofte stillede spørgsmål: i farver, i JPG-format, højst 20 MB, uden hat, tørklæde eller solbriller, ansigtet lige forfra (ca. 75 % af billedet), øjnene åbne og rettet mod kameraet. Sikrest er en hvid væg og jævnt lys.",
        },
        { h2: "Hvis indkvarteringen endnu ikke er fastlagt" },
        {
          p: "Angiv den planlagte indkvartering. En senere ændring gør ikke en allerede udstedt K-ETA ugyldig. Det vigtige er ikke at lade feltet stå tomt og ikke at angive en opdigtet adresse.",
        },
        {
          note: "Skriv navnet nøjagtigt som i passet. Ved afvigelser kan flyselskabet have svært ved at finde tilladelsen ved check-in.",
        },
      ],
    },
    {
      slug: "keta-behandlingstid",
      title: "Hvor lang tid tager K-ETA?",
      description:
        "Hvad „normalt inden for 72 timer“ betyder i praksis, hvad der forsinker behandlingen, og hvorfor der ikke findes en hurtigere mulighed.",
      blocks: [
        { h2: "Den officielle oplysning" },
        {
          p: `Ifølge de officielle oplysninger kommer afgørelsen normalt inden for ${DECISION}. Det er en retningslinje, ikke et løfte. I højsæsonen kan det tage længere tid.`,
        },
        { h2: "Hvad der forsinker behandlingen" },
        {
          ul: [
            "Oplysninger, der ikke stemmer overens med passet",
            "Et foto, der ikke opfylder kravene og skal uploades igen",
            "En tidligere afvisning ved grænsen eller et overskredet ophold",
            "Mange ansøgninger op til helligdage",
          ],
        },
        { h2: "Der findes ingen betalt hurtigbehandling" },
        {
          p: "Myndigheden tilbyder ingen hurtigere behandling. Den, der markedsfører en sådan, gør i bedste fald sin egen udfyldning af formularen hurtigere, men ændrer ikke rækkefølgen i behandlingen.",
        },
        {
          note: "Ansøg ikke dagen før afrejsen. Det rette tidspunkt er, så snart rejsen er fastlagt.",
        },
      ],
    },
    {
      slug: "keta-gyldighed",
      title: "K-ETA's gyldighed, og hvad der gælder ved nyt pas",
      description:
        "Hvor længe en udstedt K-ETA kan bruges, hvorfor et nyt pas gør den ugyldig, og hvordan gyldigheden adskiller sig fra opholdstiden.",
      blocks: [
        { h2: "Gyldighedsperiode" },
        {
          p: `En K-ETA kan bruges i ${F.validYears} år fra udstedelsen og giver mulighed for flere indrejser i den periode. Hvis passet udløber tidligere, ophører K-ETA samtidig med passet.`,
        },
        { h2: "Nyt pas, ny K-ETA" },
        {
          p: "Tilladelsen er knyttet til pasnummeret. Efter fornyelse, bortkomst eller ny udstedelse kan den gamle K-ETA ikke længere bruges, og der skal indgives en ny ansøgning med det nye pas. Det er let at overse.",
        },
        { h2: "Gyldighed er ikke det samme som opholdstid" },
        {
          p: `De to blandes ofte sammen. De ${F.validYears} år angiver, hvor længe tilladelsen kan bruges, ikke hvor længe du må blive ved hver indrejse. Det afgøres af visumfritagelsen og er som regel ${STAY_RANGE}.`,
        },
        {
          note: "Hvor mange dage der faktisk gives, afgøres af grænsekontrollen ved ankomsten.",
        },
      ],
    },
    {
      slug: "keta-status",
      title: "Tjek status for K-ETA – hvis e-mailen ikke kommer",
      description:
        "Hvordan du tjekker ansøgningens status, og hvor du under ingen omstændigheder skal angive dit pasnummer.",
      blocks: [
        { h2: "Afgørelsen kommer pr. e-mail" },
        {
          p: "Når behandlingen er afsluttet, sendes der en meddelelse. K-ETA er elektronisk knyttet til passet og skal ikke printes. Et skærmbillede kan dog være praktisk at have.",
        },
        { h2: "Hvis e-mailen ikke kommer" },
        {
          ul: [
            "Tjek først mapperne for uønsket post og reklamer",
            "Kontrollér, at den angivne adresse ikke indeholder stavefejl",
            `Tjek status med ansøgningsnummeret på ${F.officialHost}`,
          ],
        },
        { h2: "Angiv kun pasnummeret på den officielle hjemmeside" },
        {
          p: `Det eneste sted, hvor du skal angive dit pasnummer, er ${F.officialHost}. Tredjeparter, der tilbyder et betalt „statustjek“, er unødvendige, og de får adgang til dine pasoplysninger.`,
        },
        {
          note: "Ved check-in kontrollerer flyselskabet status direkte i det koreanske system. Det er derfor ingen ulempe ikke at have en udskrift.",
        },
      ],
    },
    {
      slug: "keta-spoergsmaal",
      title: "K-ETA: ofte stillede spørgsmål",
      description: "Korte svar på de mest almindelige spørgsmål fra rejsende med dansk pas.",
      checked: CHECKED,
      blocks: [
        { h2: "Skal jeg have den nu eller ej?" },
        {
          p: `Danmark er i øjeblikket fritaget for K-ETA til og med ${EXEMPT_UNTIL} efter den forlængelse, der blev meddelt den 23. november 2026; fritagelsen var allerede forlænget tidligere. Danmark står på den liste over fritagne lande, som Republikken Koreas ambassade har offentliggjort; den endelige bekræftelse er det pop op-vindue, der vises, når du scanner passet i den officielle ansøgning. Hvis fritagelsen ikke forlænges igen, kræves K-ETA fra og med ${REQUIRED_FROM}.`,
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
        { h2: "Hvad sker der, hvis jeg alligevel ansøger i fritagelsesperioden?" },
        {
          p: "Det er frivilligt og medfører ingen ulemper. Gebyret skal betales og refunderes ikke; ifølge den officielle meddelelse er fordelen, at du ikke skal udfylde et ankomstkort. Allerede udstedte K-ETA gælder til deres udløbsdato.",
        },
        { h2: "Er K-ETA et visum?" },
        {
          p: "Nej. Det er en elektronisk forhåndstilladelse. Også med tilladelse er det grænsekontrollen, der træffer afgørelse om indrejse.",
        },
        { h2: "Hvor længe må jeg blive?" },
        {
          p: `Det fastsættes af visumfritagelsen, som regel ${STAY_RANGE}; for danske pas angiver den officielle hjemmeside ${STAY_DK}. K-ETA i sig selv fastsætter ikke den periode.`,
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Skal jeg have den ved mellemlanding?" },
        {
          p: "Hvis du ikke rejser ind i landet og ikke forlader transitområdet, er den som regel ikke nødvendig. Den, der forlader lufthavnen, rejser ind i landet, og så gælder indrejsebetingelserne.",
        },
        { h2: "Må jeg arbejde?" },
        {
          p: "Nej. Turisme, besøg og kortere forretningsophold er tilladt, men ikke lønnet arbejde.",
        },
      ],
    },
    {
      slug: "om-os",
      title: "Om os og om hjemmesiden",
      description: "Hvem der driver denne uafhængige guide til Sydkoreas K-ETA.",
      blocks: [
        { h2: "Udgiver" },
        {
          p: "Dette er en uafhængig guide til Sydkoreas elektroniske rejsetilladelse (K-ETA). Vi er ikke en myndighed og har ingen tilknytning til Sydkoreas regering eller immigrationsmyndigheder. Udgiver: MediaX Co., Ltd. (Japan). Kontakt: webmaster@mediax.biz",
        },
        { h2: "Hvad vi ikke gør" },
        {
          ul: [
            "Vi modtager ikke ansøgninger.",
            "Vi opkræver ingen ansøgningsgebyrer.",
            "Vi yder ingen juridisk eller udlændingeretlig rådgivning.",
          ],
        },
        { h2: "Om oplysningernes rigtighed" },
        {
          p: "Alle oplysninger bygger på officielle publikationer pr. den angivne dato. Reglerne ændres; den officielle hjemmeside gælder altid. Oplysninger om fejl modtages gerne og rettes.",
        },
      ],
    },
    {
      slug: "privatliv",
      title: "Privatlivspolitik",
      description: "Hvilke oplysninger hjemmesiden behandler, hvorfor, og hvilke rettigheder du har.",
      blocks: [
        { h2: "Overblik" },
        {
          p: "Hjemmesiden består af statiske informationssider. Den har ingen registrering, intet salg og indsamler ikke pasoplysninger. Personoplysninger behandles kun i det omfang, det er teknisk nødvendigt.",
        },
        { h2: "Serverlogfiler" },
        {
          p: "Hjemmesiden leveres via Cloudflare Pages. Ved besøg registreres IP-adresse, dato og klokkeslæt, den anmodede adresse og browseroplysninger med henblik på stabil drift og beskyttelse mod angreb.",
        },
        { h2: "Cookies og statistik" },
        {
          p: "Vi bruger ingen reklamecookies og ingen sporingsscripts fra tredjeparter. Hvis der i fremtiden indføres besøgsmåling, beskrives den først i dette afsnit.",
        },
        { h2: "Eksterne links" },
        {
          p: "Siderne linker til officielle hjemmesider, hvor deres egne privatlivspolitikker gælder.",
        },
        { h2: "Kontakt" },
        { p: "Spørgsmål om privatliv: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "vilkaar",
      title: "Brugsvilkår",
      description: "De vilkår, der gælder for brugen af oplysningerne på hjemmesiden.",
      blocks: [
        { h2: "Formål" },
        {
          p: "Indholdet er generel information om Sydkoreas K-ETA. Det udgør ikke juridisk eller udlændingeretlig rådgivning og etablerer intet aftaleforhold.",
        },
        { h2: "Ingen behandling af ansøgninger" },
        {
          p: "Vi er hverken mellemmand eller myndighed. Ansøgninger indgives udelukkende via de officielle kanaler; vi modtager ikke formularer, gebyrer eller pasoplysninger.",
        },
        { h2: "Ansvar" },
        {
          p: "Vi bestræber os på at holde oplysningerne aktuelle og korrekte, men kan ikke garantere, at de er fuldstændige og fejlfri. Vi hæfter for skader som følge af brugen kun ved forsæt eller grov uagtsomhed.",
        },
        { h2: "Ophavsret" },
        {
          p: "Tekster og grafik er beskyttet af ophavsret. Fuld gengivelse uden tilladelse er ikke tilladt; korte citater med kildeangivelse og link er udtrykkeligt velkomne.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "keta-fritagelse-2027",
      title: `Fritagelsen for K-ETA forlænget til og med ${EXEMPT_UNTIL} – det skal danske rejsende vide`,
      description:
        "Baggrunden for fritagelsen, hvor længe den gælder, og hvad du bør gøre, hvis rejsen falder omkring slutdatoen.",
      checked: CHECKED,
      blocks: [
        {
          p: `Sydkorea har suspenderet kravet om K-ETA for en række lande, herunder Danmark. Med den officielle meddelelse af 23. november 2026 blev fritagelsen forlænget med endnu et år, fra 1. januar 2027 til og med ${EXEMPT_UNTIL} (koreansk tid). I den periode kan indehavere af dansk pas gå om bord uden K-ETA.`,
        },
        {
          source: {
            label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
            url: F.exemptionExtensionNoticeUrl,
          },
        },
        { h2: "Hvorfor fritagelsen findes" },
        {
          p: "Den blev indført for at tiltrække flere besøgende og er siden blevet forlænget mere end én gang. Der er altså tale om en midlertidig foranstaltning: selve ordningen er ikke afskaffet.",
        },
        { h2: "Danmark står på listen over fritagne lande" },
        {
          p: "Forlængelsesmeddelelsen gælder de lande og regioner, der i øjeblikket er fritaget, men opregner dem ikke. Listen over de 22 fritagne lande og regioner er offentliggjort af Republikken Koreas ambassade og omfatter Danmark. Tallet 67, som ofte nævnes, angiver de visumfrie lande og regioner, der er omfattet af K-ETA, ikke de fritagne. Den endelige kontrol er fortsat det pop op-vindue, der vises på k-eta.go.kr, når passets personside scannes.",
        },
        {
          source: {
            label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
            url: F.exemptionListUrl,
          },
        },
        { h2: "Vær opmærksom, hvis rejsen falder omkring slutdatoen" },
        {
          ul: [
            `Indrejse senest ${EXEMPT_UNTIL}: K-ETA er ikke nødvendig på nuværende tidspunkt`,
            `Indrejse fra og med ${REQUIRED_FROM}: hvis fritagelsen ikke forlænges igen, kræves der ansøgning på ny`,
            "Rejse omkring slutdatoen: det er reglen på indrejsedagen, der er afgørende, ikke den, der gjaldt, da du bestilte",
          ],
        },
        {
          note: `Fritagelsen og dens slutdato kan ændres igen. Stol ikke på ældre blogindlæg, men tjek på ${F.officialHost} kort før afrejsen.`,
        },
        { h2: "Hvis du vil ansøge trods fritagelsen" },
        {
          p: `Det er muligt. Fordelen er, at du ikke skal udfylde ankomstkortet ved ankomsten; gebyret på ${F.fee} skal dog betales og refunderes ikke. Allerede udstedte K-ETA gælder til deres udløbsdato. Det kan betale sig for den, der vil spare et trin i lufthavnen; ellers er der ingen grund til at ansøge.`,
        },
      ],
    },
    {
      slug: "ansoeg-om-keta",
      title: "Sådan ansøger du om K-ETA: trin for trin og almindelige fejl",
      description: `De officielle kanaler, gebyret på ${F.fee}, behandlingstiden og de fejl, der faktisk stopper ansøgninger.`,
      blocks: [
        {
          p: `Når ansøgning er nødvendig, indgives den udelukkende på ${F.officialHost} eller i den officielle app. Det statslige gebyr er ${F.fee} (${USD_APPROX}), og afgørelsen kommer normalt inden for ${DECISION}.`,
        },
        { h2: "Hvad du bør have parat" },
        {
          ul: [
            "Et gyldigt pas",
            "Et ansigtsfoto, der opfylder kravene",
            "Indkvartering og omtrentlige rejsedatoer",
            "Et kreditkort til betaling online",
          ],
        },
        { h2: "Almindelige fejl" },
        {
          ul: [
            "Navnet staves anderledes end i passet",
            "Fotoet opfylder ikke kravene og afvises",
            "En mellemmands hjemmeside forveksles med den officielle, og der betales et servicegebyr",
            "Ansøgningen indgives først en eller to dage før afrejsen: ved manuel behandling bliver tiden knap",
          ],
        },
        {
          note: `Den officielle adresse er ${F.officialHost}. I søgeresultaterne vises annoncer fra mellemmænd ofte længere oppe: kontrollér adressen, før du indtaster personoplysninger.`,
        },
        { h2: "Efter godkendelsen" },
        {
          p: "Tilladelsen er elektronisk knyttet til passet og skal ikke printes. Rejs med det samme pas; efter skift af pas kræves en ny ansøgning.",
        },
      ],
    },
    {
      slug: "opholdets-laengde-korea",
      title: "Hvor længe du må blive i Sydkorea – det afgøres ikke af K-ETA",
      description:
        "Opholdstiden afhænger af visumfritagelsen, ikke af K-ETA. Sådan hænger de to sammen, og derfor er forskellen vigtig.",
      blocks: [
        {
          p: "Mange oversigter skriver „med K-ETA 90 dage“. Dermed blandes to ting sammen. K-ETA er forhåndstilladelsen til boarding; opholdstiden afhænger af den visumfritagelse, der gælder for dit statsborgerskab.",
        },
        { h2: "Forskellen" },
        {
          ul: [
            `K-ETA's gyldighed: ${F.validYears} år, flere indrejser`,
            `Tilladt opholdstid pr. indrejse: efter visumfritagelsen, som regel ${STAY_RANGE}; for danske pas angiver den officielle hjemmeside ${STAY_DK}`,
            "Faktisk tildelt opholdstid: afgøres af grænsekontrollen ved ankomsten",
          ],
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Hvorfor de skal holdes adskilt" },
        {
          p: "Fordi visumfritagelse fastsættes og ændres mellem de enkelte stater. Den, der planlægger en lang rejse, fordi „en anden fik lov at blive i 90 dage“, løber en risiko. Tjek, hvad der gælder for dit pas, før du bestiller.",
        },
        {
          note: "En udstedt K-ETA garanterer ikke indrejse. Ved ankomsten kan du stadig blive spurgt om returbillet, indkvartering og rejsens formål.",
        },
      ],
    },
  ],
};
