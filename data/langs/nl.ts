import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31 december 2027"; // = F.exemptionUntilExtended
const REQUIRED_FROM = "1 januari 2028"; // = dag na F.exemptionUntilExtended
const DECISION = "72 uur"; // = F.decisionTypical
const USD_APPROX = "ongeveer 7–8 Amerikaanse dollar"; // = F.feeUsdApprox
const STAY_RANGE = "30 tot 90 dagen"; // = F.stayRange
const STAY_NL = "3 maanden"; // = F.stayByCountry.netherlands (= F.stayByCountry.belgium)
const CHECKED = "19 december 2026";

/**
 * オランダ語（/nl/）。読者＝オランダ・ベルギー（フランデレン）のパスポート保持者。
 *
 * ⚠️ オランダ・ベルギーとも K-ETA の一時免除の対象（2027-12-31 まで延長・2026-11-23 公式告知、2026-12-19 確認）。
 *    読者にとっての事実は「いまは要らない。2028年1月1日以降は、再延長がなければ要る見込み」。
 *    「今すぐ申請」と書かない。任意申請は選択肢として触れるだけ。
 * ⚠️ 滞在期間はK-ETAでは決まらない。オランダ・ベルギー旅券とも F.stayByCountry（3か月）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。敬語は「u」。
 */
export const nl: LangContent = {
  code: "nl",
  htmlLang: "nl",
  label: "Nederlands",
  audience: "Nederland en België",
  meta: {
    title: `Met een Nederlands of Belgisch paspoort geen K-ETA nodig tot ${EXEMPT_UNTIL} — en daarna?`,
    description: `Voor Nederlandse en Belgische paspoorten is de K-ETA-plicht opgeschort tot ${EXEMPT_UNTIL}. Daarna wordt de K-ETA, tenzij opnieuw verlengd, weer verplicht: ${F.fee}, ${F.validYears} jaar geldig.`,
  },
  header: {
    site: "K-ETA-gids",
    tagline: "Zuid-Korea · Elektronische reisvergunning (K-ETA)",
    official: "Officiële website",
  },
  hero: {
    eyebrow: "Zuid-Korea · Elektronische reisvergunning · K-ETA",
    h1Before: "Met een Nederlands of Belgisch paspoort ",
    h1Highlight: "is een K-ETA nu niet nodig",
    h1After: "",
    lead: `Zuid-Korea heeft de K-ETA-plicht tijdelijk opgeschort voor een aantal landen, waaronder Nederland en België. De opschorting is verlengd tot ${EXEMPT_UNTIL}. Tot die datum kunt u zonder aanvraag reizen. Vanaf ${REQUIRED_FROM} wordt de K-ETA, tenzij de vrijstelling opnieuw wordt verlengd, naar verwachting weer verplicht: ${F.fee}, ${F.validYears} jaar geldig.`,
    ctaPrimary: "Controleren op de officiële website",
    ctaSecondary: "Heb ik nu een K-ETA nodig?",
    disclaimer: "Onafhankelijke gids · geen band met de Zuid-Koreaanse overheid · Bijgewerkt op",
    imageAlt: "Gebogen dak van een Koreaans paleis met de skyline van Seoul op de achtergrond",
  },
  stats: [
    { v: "Geen aanvraag", l: `tot ${EXEMPT_UNTIL}`, s: "geldt voor Nederlandse en Belgische paspoorten" },
    { v: F.fee, l: "Kosten daarna", s: USD_APPROX },
    { v: `${F.validYears} jaar`, l: "Geldigheid", s: "meerdere reizen" },
    { v: DECISION, l: "Beslissing", s: "tijdig aanvragen" },
  ],
  whatIs: {
    h2: "Heb ik nu een K-ETA nodig? Ja of nee?",
    p1: `Nee. Om het toerisme te bevorderen heeft Zuid-Korea de K-ETA-plicht voor een aantal landen opgeschort, en deze opschorting is al meer dan eens verlengd. Met de officiële mededeling van 23 november 2026 is zij verlengd tot ${EXEMPT_UNTIL}. Tot die datum reist u met een Nederlands of Belgisch paspoort zonder K-ETA.`,
    p2: `De vrijstelling blijft echter tijdelijk. Wordt zij niet opnieuw verlengd, dan geldt vanaf ${REQUIRED_FROM} weer de plicht om een K-ETA aan te vragen. Nederland en België staan op de lijst van vrijgestelde landen die de ambassade van de Republiek Korea heeft gepubliceerd; de doorslaggevende controle is het pop-upbericht dat op ${F.officialHost} verschijnt wanneer u in de officiële aanvraag de gegevenspagina van uw paspoort scant.`,
  },
  features: [
    {
      h: "Aanvragen blijft mogelijk",
      p: "Ook wie is vrijgesteld, kan vrijwillig een K-ETA aanvragen. Het praktische voordeel is dat u met een K-ETA geen aankomstkaart hoeft in te vullen. De kosten moeten wel worden betaald en worden niet terugbetaald; de afweging is aan u.",
    },
    {
      h: "De K-ETA bepaalt niet hoe lang u mag blijven",
      p: `De K-ETA geeft alleen toestemming om aan boord te gaan. De verblijfsduur volgt uit de visumvrijstelling voor uw nationaliteit (meestal ${STAY_RANGE}; voor Nederlandse en Belgische paspoorten ${STAY_NL}); over de toegang beslist de grenscontrole.`,
    },
    {
      h: "Alleen de officiële kanalen zijn echt",
      p: `Aanvragen gebeurt uitsluitend via ${F.officialHost} en de officiële app. De overheidsvergoeding bedraagt ${F.fee}. Websites die aanzienlijk hogere bedragen vragen, zijn tussenpersonen.`,
    },
  ],
  eligibility: {
    h2: "Wat u nu moet doen",
    lead: "Het antwoord hangt af van uw paspoort en uw datum van binnenkomst. De vrijstelling is al meer dan eens verlengd. De ambassade van de Republiek Korea heeft de lijst van vrijgestelde landen gepubliceerd en Nederland en België staan daarop; de definitieve bevestiging is het pop-upbericht dat verschijnt wanneer u uw paspoort scant in de officiële aanvraag (website of app).",
    th: ["Uw situatie", "K-ETA nodig?", "Wat te doen", "Kosten"],
    rows: [
      [
        `Nederlands of Belgisch paspoort, binnenkomst uiterlijk ${EXEMPT_UNTIL}`,
        "Nee",
        "U kunt reizen. Wie de aankomstkaart wil vermijden, kan vrijwillig een aanvraag indienen",
        "0 zonder aanvraag",
      ],
      [
        `Binnenkomst vanaf ${REQUIRED_FROM}`,
        "Waarschijnlijk wel",
        `Kort voor vertrek op ${F.officialHost} nagaan of de vrijstelling is verlengd en zo niet, tijdig aanvragen`,
        F.fee,
      ],
      [
        "Visumvrij land dat niet van de K-ETA is vrijgesteld",
        "Ja",
        `Aanvragen via ${F.officialHost}`,
        F.fee,
      ],
      ["Paspoort zonder visumvrijstelling", "Niet van toepassing", "U hebt een visum nodig, geen K-ETA", "volgens het visum"],
    ],
    note: `De lijst van 22 vrijgestelde landen en regio's is gepubliceerd door de ambassade van de Republiek Korea en omvat Nederland en België. Het vaak genoemde getal 67 is volgens de officiële FAQ het aantal visumvrije landen en regio's waarop de K-ETA van toepassing is, niet het aantal vrijgestelde landen. De officiële verlengingsmededeling noemt geen landen: wie is vrijgesteld, krijgt een pop-upbericht wanneer de gegevenspagina van het paspoort wordt gescand in de aanvraag op ${F.officialHost}. Gecontroleerd op ${CHECKED}.`,
  },
  steps: {
    h2: "De procedure, als een aanvraag nodig is",
    items: [
      {
        h: "Eerst nagaan of u bent vrijgesteld",
        p: `De vrijstelling geldt tot ${EXEMPT_UNTIL}. Wanneer u de aanvraag start op ${F.officialHost} of in de officiële app en de gegevenspagina van uw paspoort scant, laat een pop-upbericht zien of u bent vrijgesteld.`,
      },
      {
        h: "De officiële website of de officiële app gebruiken",
        p: `Alleen ${F.officialHost} en de officiële app zijn echte kanalen. De overheidsvergoeding bedraagt ${F.fee}; hogere prijzen bevatten een vergoeding voor het invullen van het formulier.`,
      },
      {
        h: "Foto uploaden en betalen",
        p: "Vul uw paspoortgegevens, een pasfoto en de reisgegevens in en betaal met een betaalkaart. Alle velden moeten exact overeenkomen met uw paspoort.",
      },
      {
        h: "Pas vertrekken na de beslissing",
        p: `De beoordeling duurt doorgaans tot ${DECISION}, zonder garantie. Dien de aanvraag niet op de dag van vertrek in; bovendien garandeert de vergunning geen toegang tot het land.`,
      },
    ],
    cta: `Naar ${F.officialHost}`,
  },
  rules: {
    h2: "Wat wel en niet is toegestaan",
    allowedH: "Toegestaan",
    allowed: [
      "Toerisme en bezoek aan familie en vrienden",
      "Korte zakelijke activiteiten zoals vergaderingen en conferenties",
      "Meerdere reizen binnen de geldigheidsduur",
      "Vrijwillige aanvraag om de aankomstkaart te vermijden",
    ],
    deniedH: "Niet toegestaan",
    denied: [
      "Betaald werk verrichten in Zuid-Korea",
      "Langer blijven dan de visumvrijstelling toestaat",
      "De K-ETA gebruiken in plaats van een visum (zonder visumvrijstelling blijft een visum nodig)",
      "Aanvragen via niet-officiële websites in de veronderstelling dat het sneller gaat",
    ],
  },
  border: {
    h2: "Bij aankomst",
    p: "U reist met hetzelfde paspoort waarmee u de aanvraag hebt ingediend: de vergunning is elektronisch aan dat document gekoppeld en u hoeft niets af te drukken. De verblijfsduur volgt uit de visumvrijstelling; de beslissing ligt bij de grenscontrole en een goedgekeurde K-ETA garandeert geen toegang. Wie een K-ETA heeft, hoeft geen aankomstkaart in te vullen; wie er geen heeft, ook vrijgestelde reizigers, vult deze in (ook elektronisch mogelijk). Daarom vragen sommige reizigers ook tijdens de vrijstelling een K-ETA aan.",
  },
  faq: {
    h2: "Veelgestelde vragen",
    items: [
      {
        q: "Heb ik met een Nederlands of Belgisch paspoort nu een K-ETA nodig?",
        a: `Nee. De plicht is voor Nederland, België en andere landen opgeschort tot ${EXEMPT_UNTIL}. Tot die datum reist u zonder aanvraag. Nederland en België staan op de lijst van vrijgestelde landen die de ambassade van de Republiek Korea heeft gepubliceerd; de doorslaggevende controle is het pop-upbericht dat verschijnt wanneer u uw paspoort scant in de officiële aanvraag op ${F.officialHost}.`,
      },
      {
        q: `Wat gebeurt er na ${EXEMPT_UNTIL}?`,
        a: `Zonder nieuwe verlenging geldt vanaf ${REQUIRED_FROM} weer de aanvraagplicht. De vrijstelling is al meerdere keren verlengd, dus de uitkomst staat niet vast. Wie rond die datum reist, doet er goed aan dit tijdig na te gaan.`,
      },
      {
        q: "Waarom vragen sommigen toch een K-ETA aan, ondanks de vrijstelling?",
        a: "Omdat u met een K-ETA geen aankomstkaart hoeft in te vullen. De kosten moeten wel worden betaald: dat is het enige punt om af te wegen.",
      },
      {
        q: "Wat kost de K-ETA?",
        a: `De overheidsvergoeding bedraagt ${F.fee} (${USD_APPROX}) en wordt in de aanvraag met een betaalkaart voldaan. Aanzienlijk hogere prijzen komen van tussenpersonen.`,
      },
      {
        q: "Hoe lang is de K-ETA geldig?",
        a: `${F.validYears} jaar vanaf de afgifte, of tot de vervaldatum van het paspoort als die eerder valt. In die periode zijn meerdere reizen mogelijk.`,
      },
      {
        q: "Hoe lang mag ik blijven?",
        a: `Dat bepaalt niet de K-ETA, maar de visumvrijstelling voor uw nationaliteit (meestal ${STAY_RANGE}; voor Nederlandse en Belgische paspoorten vermeldt de officiële website ${STAY_NL}). De werkelijke verblijfsduur wordt vastgesteld door de grenscontrole.`,
      },
      {
        q: "Is de K-ETA een visum?",
        a: "Nee. Het is een voorafgaande toestemming voor wie al zonder visum het land in mag. Zonder visumvrijstelling hebt u een visum nodig.",
      },
    ],
  },
  cta: {
    h2: "Controleer uw situatie op de officiële website",
    p: `Alleen ${F.officialHost} en de officiële app zijn echte kanalen. Deze gids is onafhankelijk en neemt geen aanvragen in behandeling.`,
    button: `${F.officialHost} openen`,
  },
  footer: {
    disclaimer: `Onafhankelijke gids. Geen band met de Zuid-Koreaanse overheid, de immigratiedienst of ${F.officialHost}. Wij nemen geen aanvragen in behandeling: aanvragen gebeurt uitsluitend via de officiële kanalen.`,
  },
  ui: {
    updated: "Bijgewerkt op",
    backToTop: "Naar boven",
    languages: "Taal",
    articles: "Meer onderwerpen",
    readMore: "Verder lezen",
    updatedLabel: "19 december 2026",
  },
  pages: [
    {
      slug: "keta-kosten",
      title: "Wat kost de K-ETA — en moet u wel betalen?",
      description:
        "De officiële vergoeding, of u tijdens de vrijstelling moet betalen en waarom sommige websites veel hogere bedragen vragen.",
      blocks: [
        { h2: "Vóór de kosten: moet u wel aanvragen?" },
        {
          p: `Nederlandse en Belgische paspoorten zijn momenteel vrijgesteld van de K-ETA (tot ${EXEMPT_UNTIL}). In de meeste gevallen hoeft u dus niet aan te vragen en ook niet te betalen. Stel dit eerst vast en kijk pas daarna naar de kosten.`,
        },
        { h2: "De officiële vergoeding, als een aanvraag nodig is" },
        {
          p: `Als een aanvraag nodig is, bedraagt de vergoeding ${F.fee} (${USD_APPROX}). Dit is het bedrag dat aan de Koreaanse overheid wordt betaald. Er zijn geen andere verplichte kosten.`,
        },
        { h2: "Waarom online hogere prijzen te zien zijn" },
        {
          p: `Websites die aanzienlijk meer vragen dan ${F.fee}, zijn doorgaans tussenpersonen die het invullen van het formulier in rekening brengen. Dat maakt de beoordeling niet sneller en de goedkeuring niet waarschijnlijker.`,
        },
        {
          ul: [
            `Officiële website: ${F.officialHost}`,
            "Officieel bestaat er geen betaalde spoedprocedure",
            "Wie is vrijgesteld en toch aanvraagt, betaalt de vergoeding; volgens de officiële mededeling is het voordeel dat geen aankomstkaart nodig is",
          ],
        },
        {
          note: "De duurste fout is niet de verkeerde aanbieder kiezen, maar betalen zonder dat het nodig is. Eerst controleren, dan pas betalen.",
        },
      ],
    },
    {
      slug: "keta-documenten",
      title: "Wat u nodig hebt voor de K-ETA-aanvraag",
      description: "De gegevens die werkelijk worden gevraagd en de eisen aan de foto.",
      blocks: [
        { h2: "Wat u nodig hebt" },
        {
          ul: [
            "Een geldig paspoort (u vult het nummer en de vervaldatum in)",
            "Een digitale pasfoto (te uploaden in de aanvraag)",
            "Een e-mailadres dat u kunt raadplegen",
            "De verblijfplaats in Korea (naam en adres)",
            "Een betaalmiddel (creditcard)",
          ],
        },
        { h2: "De eisen aan de foto" },
        {
          p: "De foto moet recent zijn, recht van voren genomen en met een egale achtergrond. Volgens de officiële FAQ: in kleur, in JPG-formaat, maximaal 20 MB, zonder hoed, sjaal of zonnebril, gezicht recht van voren (ongeveer 75 % van de afbeelding), ogen open en gericht op de camera. Het veiligst is een witte muur met gelijkmatig licht.",
        },
        { h2: "Als de verblijfplaats nog niet vaststaat" },
        {
          p: "Vul de geplande verblijfplaats in. Een latere wijziging maakt een al afgegeven K-ETA niet ongeldig. Het belangrijkste is het veld niet leeg te laten en geen verzonnen adres in te vullen.",
        },
        {
          note: "Schrijf uw naam precies zoals in uw paspoort. Bij afwijkingen kan de luchtvaartmaatschappij de vergunning bij het inchecken mogelijk niet vinden.",
        },
      ],
    },
    {
      slug: "keta-verwerkingstijd",
      title: "Hoe lang duurt de K-ETA?",
      description:
        "Wat „doorgaans binnen 72 uur” in de praktijk betekent, wat de beoordeling vertraagt en waarom er geen spoedoptie bestaat.",
      blocks: [
        { h2: "De officiële indicatie" },
        {
          p: `Officieel volgt de beslissing doorgaans binnen ${DECISION}. Dit is een indicatie, geen toezegging. In drukke perioden kan het langer duren.`,
        },
        { h2: "Wat de beoordeling vertraagt" },
        {
          ul: [
            "Gegevens die niet overeenkomen met het paspoort",
            "Een foto die niet aan de eisen voldoet en opnieuw moet worden geüpload",
            "Een eerdere weigering aan de grens of een eerdere overschrijding van de verblijfsduur",
            "Pieken in het aantal aanvragen rond feestdagen",
          ],
        },
        { h2: "Er bestaat geen betaalde spoedprocedure" },
        {
          p: "De overheid biedt geen versnelde beoordeling aan. Wie dat aanprijst, versnelt hooguit het eigen invullen van het formulier, maar verandert niets aan de volgorde van beoordeling.",
        },
        {
          note: "Vraag niet de dag ervoor aan. Het juiste moment is zodra uw reis vaststaat.",
        },
      ],
    },
    {
      slug: "keta-geldigheid",
      title: "Geldigheid van de K-ETA en wat er gebeurt met een nieuw paspoort",
      description:
        "Hoe lang een afgegeven K-ETA bruikbaar is, waarom een nieuw paspoort haar laat vervallen en hoe zij verschilt van de verblijfsduur.",
      blocks: [
        { h2: "Geldigheidsduur" },
        {
          p: `Een K-ETA is ${F.validYears} jaar vanaf de afgifte bruikbaar en geldt in die periode voor meerdere reizen. Verloopt het paspoort eerder, dan vervalt de K-ETA tegelijk met het paspoort.`,
        },
        { h2: "Nieuw paspoort, nieuwe K-ETA" },
        {
          p: "De vergunning is gekoppeld aan het paspoortnummer. Na verlenging, verlies of nieuwe afgifte van het paspoort is de oude K-ETA niet meer bruikbaar en moet u met het nieuwe paspoort opnieuw aanvragen. Dit wordt gemakkelijk over het hoofd gezien.",
        },
        { h2: "Geldigheid is niet hetzelfde als verblijfsduur" },
        {
          p: `Deze twee worden vaak verward. De ${F.validYears} jaar geven aan hoe lang de vergunning bruikbaar is, niet hoe lang u per reis mag blijven. Dat volgt uit de visumvrijstelling en bedraagt meestal ${STAY_RANGE}.`,
        },
        {
          note: "Het werkelijk toegestane aantal dagen wordt bij aankomst door de grenscontrole bepaald.",
        },
      ],
    },
    {
      slug: "keta-status",
      title: "De status van de K-ETA controleren — als de e-mail niet komt",
      description:
        "Hoe u de status van uw aanvraag nagaat en waar u uw paspoortnummer in geen geval moet invullen.",
      blocks: [
        { h2: "De beslissing komt per e-mail" },
        {
          p: "Na afloop van de beoordeling ontvangt u een bericht. De K-ETA is elektronisch aan het paspoort gekoppeld en hoeft niet te worden afgedrukt. Een schermafbeelding kan toch handig zijn.",
        },
        { h2: "Als de e-mail niet komt" },
        {
          ul: [
            "Controleer eerst de map met spam en reclame",
            "Ga na of het ingevulde e-mailadres geen typefouten bevat",
            `Raadpleeg de status met het aanvraagnummer op ${F.officialHost}`,
          ],
        },
        { h2: "Uw paspoortnummer alleen op de officiële website invullen" },
        {
          p: `De enige plek om uw paspoortnummer in te vullen is ${F.officialHost}. Derden die een betaalde „statuscontrole” aanbieden, zijn overbodig en krijgen uw paspoortgegevens in handen.`,
        },
        {
          note: "Bij het inchecken controleert de luchtvaartmaatschappij de status rechtstreeks in het Koreaanse systeem. Zonder afgedrukt exemplaar hebt u dus geen nadeel.",
        },
      ],
    },
    {
      slug: "keta-vragen",
      title: "K-ETA: veelgestelde vragen",
      description: "Korte antwoorden op de meest gestelde vragen van reizigers met een Nederlands of Belgisch paspoort.",
      checked: CHECKED,
      blocks: [
        { h2: "Heb ik nu een K-ETA nodig of niet?" },
        {
          p: `Nederland en België zijn momenteel tot ${EXEMPT_UNTIL} vrijgesteld van de K-ETA, na de verlenging die op 23 november 2026 is aangekondigd; de vrijstelling was eerder al verlengd. Nederland en België staan op de lijst van vrijgestelde landen die de ambassade van de Republiek Korea heeft gepubliceerd; de definitieve bevestiging is het pop-upbericht dat verschijnt wanneer u uw paspoort scant in de officiële aanvraag. Wordt de vrijstelling niet opnieuw verlengd, dan is de K-ETA vanaf ${REQUIRED_FROM} verplicht.`,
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
        { h2: "En als ik tijdens de vrijstelling toch aanvraag?" },
        {
          p: "Dat is vrijwillig en heeft geen nadelige gevolgen. De vergoeding moet worden betaald en wordt niet terugbetaald; volgens de officiële mededeling is het voordeel dat u geen aankomstkaart hoeft in te leveren. Al afgegeven K-ETA's blijven geldig tot hun vervaldatum.",
        },
        { h2: "Is de K-ETA een visum?" },
        {
          p: "Nee. Het is een voorafgaande elektronische toestemming. Ook met deze toestemming beslist de grenscontrole over de toegang.",
        },
        { h2: "Hoe lang mag ik blijven?" },
        {
          p: `Dat bepaalt de visumvrijstelling, meestal ${STAY_RANGE}; voor Nederlandse en Belgische paspoorten vermeldt de officiële website ${STAY_NL}. De K-ETA zelf legt die duur niet vast.`,
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Is een K-ETA nodig bij een overstap?" },
        {
          p: "Als u het land niet binnenkomt en de transitzone niet verlaat, doorgaans niet. Wie de luchthaven verlaat, reist het land in, en dan gelden de toegangsvoorwaarden.",
        },
        { h2: "Mag ik werken?" },
        {
          p: "Nee. Toerisme, bezoek en korte zakelijke activiteiten zijn toegestaan, werken niet.",
        },
      ],
    },
    {
      slug: "over-ons",
      title: "Over ons en informatie over deze website",
      description: "Wie deze onafhankelijke gids over de Zuid-Koreaanse K-ETA beheert.",
      blocks: [
        { h2: "Beheerder" },
        {
          p: "Dit is een onafhankelijke gids over de elektronische reisvergunning van Zuid-Korea (K-ETA). Wij zijn geen overheidsinstantie en hebben geen band met de Zuid-Koreaanse overheid of de immigratiedienst. Beheerder: MediaX Co., Ltd. (Japan). Contact: webmaster@mediax.biz",
        },
        { h2: "Wat wij niet doen" },
        {
          ul: [
            "Wij nemen geen aanvragen in behandeling.",
            "Wij innen geen aanvraagkosten.",
            "Wij geven geen juridisch of immigratieadvies.",
          ],
        },
        { h2: "Over de juistheid van de informatie" },
        {
          p: "Alle informatie is gebaseerd op officiële publicaties op de vermelde datum. Regels veranderen; de officiële website is altijd doorslaggevend. Meldingen van fouten zijn welkom en worden gecorrigeerd.",
        },
      ],
    },
    {
      slug: "privacy",
      title: "Privacyverklaring",
      description: "Welke gegevens deze website verwerkt, waarom en welke rechten u hebt.",
      blocks: [
        { h2: "Overzicht" },
        {
          p: "Deze website bestaat uit statische informatiepagina's. Er is geen registratie, geen verkoop en geen verzameling van paspoortgegevens. Persoonsgegevens worden alleen verwerkt voor zover dit technisch noodzakelijk is.",
        },
        { h2: "Serverlogs" },
        {
          p: "De website wordt aangeboden via Cloudflare Pages. Bij een bezoek worden IP-adres, datum en tijd, het opgevraagde adres en browsergegevens vastgelegd, ten behoeve van een stabiele werking en de afweer van aanvallen.",
        },
        { h2: "Cookies en statistieken" },
        {
          p: "Wij gebruiken geen advertentiecookies en geen trackingscripts van derden. Mocht in de toekomst bezoekersmeting worden ingevoerd, dan wordt dit eerst in dit gedeelte beschreven.",
        },
        { h2: "Externe links" },
        {
          p: "De pagina's verwijzen naar officiële websites, waarop hun eigen privacyverklaringen van toepassing zijn.",
        },
        { h2: "Contact" },
        { p: "Voor vragen over privacy: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "voorwaarden",
      title: "Gebruiksvoorwaarden",
      description: "De voorwaarden waaronder u de informatie op deze website kunt gebruiken.",
      blocks: [
        { h2: "Doel" },
        {
          p: "De inhoud dient als algemene informatie over de Zuid-Koreaanse K-ETA. Zij vormt geen juridisch of immigratieadvies en schept geen opdrachtrelatie.",
        },
        { h2: "Geen behandeling van aanvragen" },
        {
          p: "Wij zijn geen tussenpersoon en geen overheidsinstantie. Aanvragen gebeurt uitsluitend via de officiële kanalen; wij ontvangen geen formulieren, vergoedingen of paspoortgegevens.",
        },
        { h2: "Aansprakelijkheid" },
        {
          p: "Wij streven ernaar de informatie actueel en juist te houden, maar kunnen de volledigheid en foutloosheid ervan niet garanderen. Wij zijn alleen aansprakelijk voor schade door het gebruik ervan bij opzet of grove nalatigheid.",
        },
        { h2: "Auteursrecht" },
        {
          p: "Teksten en afbeeldingen zijn auteursrechtelijk beschermd. Volledige overname zonder toestemming is niet toegestaan; korte citaten met bronvermelding en link zijn uitdrukkelijk welkom.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "keta-vrijstelling-2027",
      title: `K-ETA-vrijstelling verlengd tot ${EXEMPT_UNTIL} — wat Nederlandse en Belgische reizigers moeten weten`,
      description:
        "Waar de vrijstelling vandaan komt, tot wanneer zij geldt en hoe u handelt als uw reis rond de einddatum valt.",
      checked: CHECKED,
      blocks: [
        {
          p: `Zuid-Korea heeft de K-ETA-plicht opgeschort voor een aantal landen, waaronder Nederland en België. Met de officiële mededeling van 23 november 2026 is de opschorting met nog een jaar verlengd, van 1 januari 2027 tot ${EXEMPT_UNTIL} (Koreaanse tijd). In die periode gaan houders van een Nederlands of Belgisch paspoort zonder K-ETA aan boord.`,
        },
        {
          source: {
            label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
            url: F.exemptionExtensionNoticeUrl,
          },
        },
        { h2: "Waarom de vrijstelling bestaat" },
        {
          p: "De vrijstelling is ingevoerd om meer bezoekers aan te trekken en is sindsdien meer dan eens verlengd. Het gaat dus om een tijdelijke maatregel: het systeem zelf is niet afgeschaft.",
        },
        { h2: "Nederland en België staan op de lijst van vrijgestelde landen" },
        {
          p: "De verlengingsmededeling geldt voor de landen en regio's die momenteel zijn vrijgesteld, maar noemt ze niet. De lijst van 22 vrijgestelde landen en regio's is gepubliceerd door de ambassade van de Republiek Korea en omvat Nederland en België. Het vaak genoemde getal 67 is het aantal visumvrije landen en regio's waarop de K-ETA van toepassing is, niet het aantal vrijgestelde landen. De doorslaggevende controle blijft het pop-upbericht dat op k-eta.go.kr verschijnt wanneer u de gegevenspagina van uw paspoort scant.",
        },
        {
          source: {
            label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
            url: F.exemptionListUrl,
          },
        },
        { h2: "Let op als uw reis rond de einddatum valt" },
        {
          ul: [
            `Binnenkomst uiterlijk ${EXEMPT_UNTIL}: een K-ETA is momenteel niet nodig`,
            `Binnenkomst vanaf ${REQUIRED_FROM}: tenzij opnieuw verlengd, wordt de aanvraag weer verplicht`,
            "Reis rond de einddatum: bepalend is de regel die geldt op de dag van binnenkomst, niet op de dag van boeking",
          ],
        },
        {
          note: `De vrijstelling en de einddatum kunnen opnieuw veranderen. Vertrouw niet op oude blogartikelen: controleer kort voor vertrek op ${F.officialHost}.`,
        },
        { h2: "Als u ondanks de vrijstelling toch wilt aanvragen" },
        {
          p: `Dat is mogelijk. Het voordeel is dat u bij aankomst geen aankomstkaart hoeft in te vullen; de vergoeding van ${F.fee} moet wel worden betaald en wordt niet terugbetaald. Al afgegeven K-ETA's blijven geldig tot hun vervaldatum. Dit kan zinvol zijn voor wie op de luchthaven een stap wil besparen; anders is er geen reden om aan te vragen.`,
        },
      ],
    },
    {
      slug: "keta-aanvragen",
      title: "De K-ETA aanvragen: procedure en veelgemaakte fouten",
      description: `De officiële kanalen, de vergoeding van ${F.fee}, de beoordelingstermijn en de fouten die aanvragen werkelijk ophouden.`,
      blocks: [
        {
          p: `Als een aanvraag nodig is, gebeurt die uitsluitend via ${F.officialHost} of de officiële app. De overheidsvergoeding bedraagt ${F.fee} (${USD_APPROX}) en de beslissing volgt doorgaans binnen ${DECISION}.`,
        },
        { h2: "Wat u bij de hand moet hebben" },
        {
          ul: [
            "Een geldig paspoort",
            "Een pasfoto die aan de eisen voldoet",
            "De verblijfplaats en de geplande reisdata",
            "Een creditcard voor de online betaling",
          ],
        },
        { h2: "Veelgemaakte fouten" },
        {
          ul: [
            "De naam is anders gespeld dan in het paspoort",
            "De foto voldoet niet aan de eisen en wordt afgewezen",
            "Een website van een tussenpersoon wordt voor de officiële website aangezien en er wordt een servicevergoeding betaald",
            "De aanvraag wordt pas een of twee dagen voor vertrek ingediend: bij een handmatige beoordeling wordt de tijd dan krap",
          ],
        },
        {
          note: `Het officiële adres is ${F.officialHost}. In zoekresultaten staan advertenties van tussenpersonen vaak bovenaan: controleer het adres voordat u persoonsgegevens invult.`,
        },
        { h2: "Na de goedkeuring" },
        {
          p: "De vergunning is elektronisch aan het paspoort gekoppeld en hoeft niet te worden afgedrukt. U reist met hetzelfde paspoort; na een nieuw paspoort is een nieuwe aanvraag nodig.",
        },
      ],
    },
    {
      slug: "verblijfsduur-korea",
      title: "Hoe lang u in Zuid-Korea mag blijven — dat bepaalt de K-ETA niet",
      description:
        "De verblijfsduur volgt uit de visumvrijstelling, niet uit de K-ETA. Hoe die twee samenhangen en waarom het onderscheid belangrijk is.",
      blocks: [
        {
          p: "Veel overzichten schrijven „met de K-ETA 90 dagen”. Daarmee worden twee zaken verward. De K-ETA is de voorafgaande toestemming om aan boord te gaan; de verblijfsduur volgt uit de visumvrijstelling voor uw nationaliteit.",
        },
        { h2: "Het verschil" },
        {
          ul: [
            `Geldigheid van de K-ETA: ${F.validYears} jaar, meerdere reizen`,
            `Toegestane duur per binnenkomst: volgens de visumvrijstelling, meestal ${STAY_RANGE}; voor Nederlandse en Belgische paspoorten vermeldt de officiële website ${STAY_NL}`,
            "Werkelijk toegestane duur: bij aankomst vastgesteld door de grenscontrole",
          ],
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Waarom u ze uit elkaar moet houden" },
        {
          p: "Omdat visumvrijstellingen tussen afzonderlijke staten worden vastgelegd en gewijzigd. Wie een lange reis plant omdat „iemand 90 dagen mocht blijven”, neemt daarmee een risico. Ga vóór het boeken na wat voor uw paspoort geldt.",
        },
        {
          note: "Een goedgekeurde K-ETA garandeert geen toegang. Bij aankomst kan alsnog worden gevraagd naar een retourticket, de verblijfplaats en het doel van de reis.",
        },
      ],
    },
  ],
};
