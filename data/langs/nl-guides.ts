import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * Nederlandse versie van de aanvullende onderwerpen (structuur = de-guides.ts, bron = data/pages.ts per enSlug).
 * ⚠️ Cijfers komen uit F (data/facts.ts). Niet rechtstreeks in de tekst schrijven.
 * ⚠️ Lezers = Nederlands en Belgisch paspoort = VRIJGESTELD van de K-ETA tot en met 31 december 2027
 *    (officiële K-ETA-mededeling van 23 november 2026, F.exemptionExtensionNoticeUrl).
 *    Niet herschrijven tot „vraag hem nu aan”. Een aanvraag tijdens de vrijstelling is vrijwillig
 *    (de vergoeding wordt betaald; voordeel volgens de mededeling = geen aankomstkaart).
 *    Nederland en België staan op de lijst van vrijgestelde landen die de Koreaanse ambassade heeft gepubliceerd
 *    (F.exemptionListUrl); de definitieve controle blijft de pop-up bij het scannen van het paspoort op k-eta.go.kr.
 */

/** Gelokaliseerde schrijfwijzen. ⚠️ De waarden komen overeen met FACTS (geen andere gegevens invoegen). */
const EXEMPT_UNTIL = "31 december 2027"; // = F.exemptionUntilExtended
const DECISION = "72 uur"; // = F.decisionTypical
const USD_APPROX = "ongeveer 7–8 Amerikaanse dollar"; // = F.feeUsdApprox
const STAY_RANGE = "30 tot 90 dagen"; // = F.stayRange
const STAY_NL_BE = "3 maanden"; // = F.stayByCountry.netherlands / F.stayByCountry.belgium
const QUARANTINE_MAX_FINE = "5 miljoen won (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `wet ter voorkoming van besmettelijke dierziekten (${F.quarantineLaw})`;

/** Data van controle op de officiële websites (= NEW_CHECKED van de Engelse pagina's) */
const CHECKED = "15 november 2026";
/** Pagina's die de verlengde vrijstellingsdatum noemen */
const CHECKED_EXEMPT = "19 december 2026";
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

export const nlGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "wat-is-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    title: "Wat is de K-ETA? De Koreaanse reisvergunning in het kort",
    description:
      "De K-ETA is de elektronische reisvergunning van Zuid-Korea voor visumvrije reizigers: wat het is, voor wie hij geldt en waarom Nederlanders en Belgen hem op dit moment niet nodig hebben.",
    related: ["aankomst-in-korea", "heb-ik-een-keta-nodig", "verblijfsduur-korea"],
    blocks: [
      {
        p: `De K-ETA (Korea Electronic Travel Authorization) is een online vergunning die visumvrije reizigers normaal gesproken vóór hun vlucht naar Zuid-Korea verkrijgen. Hij kost ${F.fee} (${USD_APPROX}) en is ${F.validYears} jaar geldig.`,
      },
      { h2: "Controleer vóór de aanvraag eerst de vrijstelling" },
      {
        p: `Op dit punt gaan de meeste gidsen de mist in. Zuid-Korea heeft de K-ETA-plicht voor een reeks landen en regio's tijdelijk opgeschort tot en met ${EXEMPT_UNTIL}, en Nederland en België horen daarbij. Is uw nationaliteit vrijgesteld, dan hebt u geen K-ETA nodig. U kunt er wel vrijwillig een aanvragen – de officiële mededeling noemt als voordeel dat u dan geen aankomstkaart hoeft in te vullen –, maar in dat geval betaalt u de vergoeding.`,
      },
      {
        note: `De officiële verlengingsmededeling noemt de vrijgestelde landen niet; de lijst is gepubliceerd door de ambassade van de Republiek Korea en vermeldt Nederland en België. De beslissende controle blijft de pop-upmelding die vrijgestelde reizigers te zien krijgen wanneer zij in de aanvraag op ${F.officialHost} de gegevenspagina van hun paspoort scannen. Controleer uw paspoort op deze manier voordat u verdere stappen zet.`,
      },
      { h2: "Het is geen visum" },
      {
        p: "De K-ETA geeft geen recht op toegang. Hij bevestigt dat u aan boord mag gaan. Bij aankomst beslist de grenspolitie nog altijd over uw toegang, en zij kan die weigeren.",
      },
      { h2: "Hij bepaalt niet hoe lang u mag blijven" },
      {
        p: `De toegestane verblijfsduur volgt uit de visumvrijstellingsregeling tussen Korea en uw land – meestal ${STAY_RANGE}; voor Nederlandse en Belgische paspoorten vermeldt de officiële website ${STAY_NL_BE}. Twee reizigers op dezelfde vlucht met dezelfde K-ETA kunnen een verschillende verblijfsduur krijgen.`,
      },
      { source: { label: "K-ETA — Eligible countries and allowed period of stay", url: F.stayByCountryUrl } },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "heb-ik-een-keta-nodig",
    enSlug: "do-i-need-keta",
    added: ADDED,
    title: "Hebt u een K-ETA nodig? Zo controleert u of u vrijgesteld bent",
    description:
      "Veel landen zijn tot en met 31 december 2027 tijdelijk vrijgesteld van de K-ETA, waaronder Nederland en België. Hoe u uw paspoort controleert en wat geldt voor wie niet is vrijgesteld.",
    related: ["aankomstkaart-en-e-gates", "reizen-met-kinderen", "keta-vrijstelling-2027"],
    blocks: [
      {
        p: `Voordat u geld uitgeeft, moet één vraag beantwoord zijn: is uw paspoort op dit moment vrijgesteld? De vrijstelling geldt tot en met ${EXEMPT_UNTIL} en hangt af van uw nationaliteit – niet van uw woonplaats of de luchtvaartmaatschappij waarmee u vliegt. Voor Nederlandse en Belgische paspoorten is zij momenteel van kracht: vanaf 1 januari 2028 wordt de K-ETA naar verwachting weer verplicht, tenzij de vrijstelling opnieuw wordt verlengd.`,
      },
      { h2: "Zo controleert u het" },
      {
        ul: [
          `Begin de aanvraag op de officiële website (${F.officialHost}) of in de K-ETA-app. Volgens de officiële mededeling krijgen vrijgestelde reizigers een pop-upmelding wanneer zij de gegevenspagina van hun paspoort scannen.`,
          "Het gaat om het paspoort waarmee u daadwerkelijk reist – niet om een eventuele tweede nationaliteit.",
          "Wie vrijgesteld is, hoeft niets aan te vragen en niets te betalen. U kunt het toch doen om de aankomstkaart te vermijden; in dat geval betaalt u de vergoeding.",
          "Wie niet vrijgesteld is, moet de aanvraag vóór vertrek afronden.",
        ],
      },
      { h2: "De lijst van vrijgestelde landen" },
      {
        p: "De vrijstelling is meer dan eens verlengd en gewijzigd, en het aantal landen wordt in de media verschillend weergegeven. De verlengingsmededeling van 23 november 2026 noemt de landen niet: zij geldt voor de landen die op dat moment zijn vrijgesteld. De lijst is gepubliceerd door de ambassade van de Republiek Korea, en Nederland en België staan erop. Het getal 67, dat in sommige artikelen opduikt, is volgens de officiële veelgestelde vragen het aantal visumvrije landen en regio's waarvoor de K-ETA geldt, niet het aantal vrijgestelde landen. Een lijst die in een gids is overgenomen, kan verouderen zonder dat iemand het merkt: de definitieve controle blijft de pop-up in de officiële aanvraag.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "Vrijgesteld betekent niet dat u niets hoeft voor te bereiden" },
      {
        p: "Ook zonder K-ETA hebt u een geldig reisdocument nodig, een ticket voor de verdere reis of de terugreis en een adres in Korea voor de aankomstkaart. Aan sommige reizigers wordt bovendien een inreisverklaring gevraagd.",
      },
      {
        note: "Wie met een visum reist (werk, studie, langdurig verblijf), heeft niets met de K-ETA te maken. Die bestaat alleen voor visumvrije inreis.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "paspoort-en-gegevens",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "De K-ETA is gekoppeld aan één paspoort",
    description:
      "De K-ETA is verbonden met het paspoort waarmee hij is aangevraagd. Een nieuw paspoort maakt hem voortijdig onbruikbaar, en afwijkende gegevens houden u tegen bij het inchecken.",
    related: ["aankomst-in-korea", "aankomstkaart-en-e-gates", "veelgemaakte-fouten"],
    blocks: [
      {
        p: `Een K-ETA is ${F.validYears} jaar geldig, maar met een voorwaarde die veel mensen over het hoofd zien: hij is gekoppeld aan het paspoort waarmee hij is aangevraagd. Wordt dat paspoort vervangen, dan is de vergunning niet meer bruikbaar, ook als de ${F.validYears} jaar nog niet voorbij zijn.`,
      },
      { h2: "Wanneer een nieuwe aanvraag nodig is" },
      {
        ul: [
          "Uw paspoort is verlengd of vervangen",
          "Uw paspoort is opnieuw uitgegeven na verlies of beschadiging",
          "U reist met een andere nationaliteit",
        ],
      },
      { h2: "Gegevens precies invullen zoals ze zijn afgedrukt" },
      {
        ul: [
          "De naam zoals in de machineleesbare zone, niet zoals u hem gewoonlijk schrijft",
          "Het paspoortnummer teken voor teken – 0 en O, 1 en I",
          "De nationaliteit die in het paspoort staat, niet het land waar u woont",
          "Een foto die aan de eisen voldoet",
        ],
      },
      { h2: "Eén officieel kanaal" },
      {
        p: `De aanvraag verloopt uitsluitend via ${F.officialHost}. De vergoeding bedraagt ${F.fee}. Websites die meer vragen, zijn derden die een eigen toeslag rekenen – en uw paspoortnummer elders invoeren is een risico dat u niet hoeft te nemen.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Controleer vóór elke aanvraag of uw nationaliteit op dit moment is vrijgesteld: voor Nederlandse en Belgische paspoorten geldt de vrijstelling tot en met ${EXEMPT_UNTIL}. Een aanvraag tijdens de vrijstelling is vrijwillig: de vergoeding is verschuldigd en wordt niet terugbetaald, en het voordeel volgens de officiële mededeling is dat u geen aankomstkaart hoeft in te vullen.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-vrijgesteld-wat-nu",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    title: `Vrijgesteld van de K-ETA tot en met ${EXEMPT_UNTIL}: wat dat betekent`,
    description:
      "Veel nationaliteiten, waaronder de Nederlandse en de Belgische, hebben op dit moment geen K-ETA nodig. Een aanvraag is vrijwillig en kost de vergoeding. Wat er toch geldt.",
    related: ["aankomst-in-korea", "aankomstkaart-en-e-gates", "keta-vrijstelling-2027"],
    blocks: [
      {
        p: `Tal van landen zijn tot en met ${EXEMPT_UNTIL} tijdelijk vrijgesteld van de K-ETA-plicht, en Nederland en België horen daarbij. Is uw nationaliteit vrijgesteld, dan hoeft u geen aanvraag in te dienen. U kunt het wel doen: volgens de officiële mededeling kunnen vrijgestelde reizigers die gebruik willen maken van de voordelen van een K-ETA – bijvoorbeeld geen aankomstkaart hoeven in te vullen – een aanvraag indienen; in dat geval betaalt u de vergoeding.`,
      },
      { h2: "Eerst controleren, dan betalen" },
      {
        p: "De officiële verlengingsmededeling van 23 november 2026 noemt de vrijgestelde landen en regio's niet: de verlenging geldt voor de landen die op dat moment zijn vrijgesteld, en vrijgestelde reizigers krijgen een pop-upmelding wanneer zij in de aanvraag de gegevenspagina van hun paspoort scannen. De lijst is gepubliceerd door de ambassade van de Republiek Korea en vermeldt Nederland en België. De media hebben verschillende aantallen vrijgestelde landen genoemd. Het getal 67, dat in sommige artikelen opduikt, is volgens de officiële veelgestelde vragen het aantal visumvrije landen en regio's waarvoor de K-ETA geldt – niet het aantal vrijgestelde landen. Vertrouw niet op een getal uit een artikel, maar controleer uw paspoort in de officiële aanvraag.",
      },
      { h2: "Als u vrijgesteld bent en toch een aanvraag indient" },
      {
        ul: [
          `U betaalt ${F.fee} voor iets wat niet nodig is`,
          "Er volgt geen terugbetaling",
          "Het voordeel volgens de officiële mededeling: u hoeft geen aankomstkaart in te vullen",
          "Een al afgegeven K-ETA blijft geldig tot de vervaldatum",
        ],
      },
      { h2: "Wat tijdens de vrijstelling toch geldt" },
      {
        ul: [
          `De toegestane verblijfsduur uit de visumvrijstellingsregeling van uw land (voor Nederlandse en Belgische paspoorten ${STAY_NL_BE})`,
          "De quarantaineaangifte en de bijbehorende boetes",
          "De douanevrijstelling",
          "De controle door de grenspolitie bij aankomst",
        ],
      },
      {
        p: "De vrijstelling bespaart u dus één stap vóór vertrek. Aan alles wat na de landing gebeurt, verandert zij niets.",
      },
      { h2: "Wanneer de vrijstelling afloopt" },
      {
        p: `De vrijstelling geldt op dit moment tot en met ${EXEMPT_UNTIL}. Wordt zij niet opnieuw verlengd, dan hebben reizigers uit deze landen vanaf 1 januari 2028 weer een K-ETA nodig. Raadpleeg het officiële portaal kort voor uw reisdatum, in plaats van uit te gaan van de situatie bij uw vorige reis.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_FAQ },
      {
        note: "Met de K-ETA verliest u het meeste geld niet aan de vergoeding, maar door een tussenpersoon te betalen voor een aanvraag die niet eens nodig was.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "einde-vrijstelling",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    title: `Wat gebeurt er wanneer de vrijstelling op ${EXEMPT_UNTIL} afloopt?`,
    description: `Veel nationaliteiten, waaronder de Nederlandse en de Belgische, zijn tot en met ${EXEMPT_UNTIL} vrijgesteld van de K-ETA. Wat dat betekent voor reizen rond die datum.`,
    related: ["keta-nieuws", "keta-vrijgesteld-wat-nu", "keta-vrijstelling-2027"],
    blocks: [
      {
        p: `De huidige vrijstelling is tijdelijk: met de mededeling van 23 november 2026 is zij met nog een jaar verlengd, en de aangekondigde einddatum is ${EXEMPT_UNTIL}. Nederland en België staan op de lijst van vrijgestelde landen. Valt uw reis rond die datum, plan dan vanuit de veronderstelling dat de plicht vanaf 1 januari 2028 terugkeert, niet vanuit die van een nieuwe verlenging.`,
      },
      { h2: "Welke datum telt" },
      {
        p: "Het gaat om de dag waarop u in Korea aankomt – niet om de boekingsdatum of de dag van vertrek uit Nederland of België. Een vlucht die na het einde van de vrijstelling landt, vereist de vergunning, ook als hij daarvóór is vertrokken.",
      },
      { h2: "Als uw reis rond de einddatum valt" },
      {
        ul: [
          `Ligt uw aankomst dicht bij de einddatum, vraag dan toch aan. De K-ETA is ${F.validYears} jaar geldig, dus een overbodige aanvraag is geen verlies. Komt u ruim vóór de einddatum aan, dan is hij met een Nederlands of Belgisch paspoort niet nodig.`,
          "Reken er niet op dat de luchtvaartmaatschappij u waarschuwt. De controle vindt plaats op de dag van vertrek – te laat om het nog recht te zetten.",
          "Raadpleeg het officiële portaal kort voor de reis: verlengingen en wijzigingen worden daar het eerst bekendgemaakt.",
        ],
      },
      {
        note: "De vrijstelling is meermaals gewijzigd. De verlengingsmededeling noemt de landen niet; de lijst die de ambassade van de Republiek Korea heeft gepubliceerd, vermeldt Nederland en België, maar de beslissende controle is de pop-upmelding die verschijnt wanneer u in de officiële aanvraag de gegevenspagina van uw paspoort scant. Beschouw elke lijst die u elders leest – ook overzichten zoals dit – als een verwijzing naar de officiële pagina, niet als vervanging daarvan.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "veelgemaakte-fouten",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Veelgemaakte fouten bij de K-ETA-aanvraag – en wat de officiële veelgestelde vragen zeggen",
    description:
      "Geen correctie na verzending, nieuw paspoort betekent nieuwe K-ETA, reiswijzigingen moeten worden bijgewerkt: de fouten waarvoor de officiële K-ETA-pagina's waarschuwen.",
    related: ["keta-aanvragen", "keta-geldigheid", "keta-afgewezen", "keta-documenten"],
    blocks: [
      {
        p: "De officiële K-ETA-website publiceert geen ranglijst van de meest voorkomende fouten, en het K-ETA Center deelt aanvragers niet de precieze reden van een afwijzing mee, omdat de criteria vertrouwelijk zijn. Wel publiceert het uitgebreide veelgestelde vragen en een reeks mededelingen. Voor elk van de volgende punten waarschuwen deze officiële pagina's uitdrukkelijk.",
      },
      {
        note: `Met een Nederlands of Belgisch paspoort is de K-ETA tot en met ${EXEMPT_UNTIL} niet nodig. Deze pagina is bedoeld voor wie vrijwillig een aanvraag indient (bijvoorbeeld om de aankomstkaart te vermijden) of een reis plant vanaf 1 januari 2028, voor het geval de vrijstelling niet wordt verlengd.`,
      },
      { h2: "1. Ervan uitgaan dat u gegevens na verzending kunt corrigeren" },
      {
        p: "Vóór verzending kunt u alle gegevens corrigeren. Daarna niet meer. Volgens de officiële veelgestelde vragen kunnen paspoortgegevens (persoonsgegevens) na verzending niet worden gewijzigd, ongeacht de uitkomst; u moet een nieuwe aanvraag indienen met de juiste gegevens. De al betaalde vergoeding wordt niet terugbetaald, ongeacht de uitkomst.",
      },
      { h2: "2. Een vergunning met onjuiste gegevens als geldig beschouwen" },
      {
        p: "Komen de gegevens van een afgegeven K-ETA niet overeen met het paspoort – paspoortnummer, nationaliteit, geboortedatum enzovoort –, dan kan het gebeuren dat u niet aan boord mag van het vliegtuig of schip naar Korea, of dat u de toegang wordt geweigerd. Het officiële advies: controleer alles op juistheid vóór de betaling.",
      },
      { h2: "3. De naam invullen zoals u hem gewoonlijk schrijft" },
      {
        ul: [
          "Namen worden in Latijnse (Engelse) letters ingevuld; bijzondere tekens zoals het koppelteken (-) kunnen niet worden ingevoerd",
          "Volgens de veelgestelde vragen gebruikt u de eerste regel van de machineleesbare zone (MRZ) onderaan de gegevenspagina van het paspoort",
          "Maakt het paspoort geen onderscheid tussen achternaam en voornaam, dan mag u de volledige naam invullen precies zoals die in de MRZ staat",
          "Vermeldt het paspoort alleen het geboortejaar (bijvoorbeeld 1999-XX-XX), dan vult u 1999-00-00 in",
        ],
      },
      { h2: "4. Met een ander paspoort reizen" },
      {
        p: "Het paspoort op de instapkaart, het paspoort waarmee u Korea binnenkomt en het paspoort in de K-ETA-vergunning moeten hetzelfde zijn. Krijgt u een nieuw paspoort – door een naamswijziging, verlies of verlenging –, dan is een nieuwe aanvraag nodig, ook als er voor het oude paspoort een vergunning bestond. Een nieuwe aanvraag is ook nodig als uw nationaliteit, naam, geslacht, geboortedatum, paspoortnummer, vervaldatum van het paspoort, uw situatie met betrekking tot besmettelijke ziekten of uw strafrechtelijk verleden verandert. Alleen een ander beroep vereist geen nieuwe aanvraag.",
      },
      { h2: "5. Reisgegevens niet bijwerken" },
      {
        p: "Veranderen na de vergunning het doel van de inreis, het verblijfsadres, de contactgegevens, de geplande aankomst- of vertrekdatum of uw reisgenoten, dan moet u die volgens de officiële instructies bijwerken op de pagina [Update Travel Information] van de K-ETA-website. Anders riskeert u weigering van de toegang of andere nadelen.",
      },
      { h2: "6. Te laat aanvragen" },
      {
        ul: [
          "Een aanvraag die pas na het instappen of al in Korea wordt ingediend, kan leiden tot weigering van de K-ETA of beperkingen bij de toegang",
          "Een K-ETA-mededeling raadt aan 1 tot 2 maanden vóór de geplande inreisdatum aan te vragen",
          `De beoordeling duurt doorgaans tot ${DECISION} en kan langer duren als er veel aanvragen binnenkomen`,
          "Aanvragen worden behandeld in volgorde van binnenkomst – er bestaat geen spoedprocedure",
          "Een als concept opgeslagen aanvraagformulier wordt automatisch verwijderd als u het niet binnen 7 dagen opnieuw opent",
        ],
      },
      { h2: "7. Na een afwijzing herhaaldelijk opnieuw aanvragen" },
      {
        p: "Wie binnen 6 maanden 3 of meer aanvragen indient, kan pas 6 maanden na de dag waarop de uitkomst van de eerste aanvraag is meegedeeld een nieuwe indienen. Dit geldt niet voor een nieuwe aanvraag die nodig is omdat persoonsgegevens – paspoortnummer, naam, geboortedatum, geslacht, nationaliteit, foto enzovoort – onjuist waren ingevuld. Moet u tijdens de blokkadeperiode reizen, dan verwijst de officiële mededeling naar een visumaanvraag bij een Koreaanse ambassade of een Koreaans consulaat.",
      },
      { h2: "8. Een foto die niet aan de eisen voldoet" },
      {
        ul: [
          "In kleur, in JPG-formaat, maximaal 20 MB",
          "Geen accessoires zoals een hoed, sjaal of zonnebril",
          "Volledig gezicht, van voren, ongeveer 75 % van de afbeelding, ogen open en recht in de camera kijkend",
          "Religieuze kleding is toegestaan, maar het gezicht moet van voorhoofd tot kin duidelijk zichtbaar zijn",
        ],
      },
      { h2: "9. Een e-mailadres waarop de uitkomst mogelijk niet aankomt" },
      {
        p: "Een K-ETA-mededeling meldt vertragingen bij de ontvangst van e-mails voor Gmail-gebruikers en vraagt een ander adres te gebruiken. Daarbij wordt vermeld dat Amerikaanse diensten zoals outlook.com en hotmail.com dezelfde vertragingen kunnen hebben.",
      },
      { h2: "10. Een betaling die niet lukt" },
      {
        p: "Verschijnt er een 3DS-fout (authenticatie van de kaarthouder), dan moet u zich volgens de veelgestelde vragen wenden tot de uitgever van uw kaart. De pagina over de vergoeding vermeldt dat de betaling kan mislukken als de kaart is geblokkeerd voor betalingen in het buitenland.",
      },
      { h2: "11. Ervan uitgaan dat de woonplaats bepaalt of u in aanmerking komt" },
      {
        p: "Het gaat om de nationaliteit op de gegevenspagina van het paspoort. Woonplaats, vertrekplaats, een visum voor een derde land en de vaccinatiestatus spelen geen rol.",
      },
      { h2: "Twee zaken die geen vormfouten zijn" },
      {
        ul: [
          "Valse verklaringen: een aanvraag met onjuiste gegevens kan worden afgewezen of ook na de vergunning op elk moment worden ingetrokken, en u riskeert sancties of beperkingen bij de toegang",
          "De K-ETA gebruiken voor werk of studie: arbeid, studie en andere betaalde activiteiten vereisen een visum dat is afgegeven door een Koreaanse ambassade of een Koreaans consulaat",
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
      { q: "Kan ik mijn K-ETA na verzending corrigeren?", a: "Nee. Gegevens kunnen alleen vóór verzending worden gecorrigeerd. Zijn de paspoortgegevens onjuist, dan moet u volgens de officiële veelgestelde vragen een nieuwe aanvraag indienen met de juiste gegevens." },
      { q: "Heb ik een nieuwe K-ETA nodig als ik van baan verander?", a: "Nee. Volgens de officiële veelgestelde vragen vereist een ander beroep geen nieuwe aanvraag. Een nieuw paspoort, een nieuwe naam of een andere nationaliteit wel." },
      { q: "Waarom is mijn K-ETA afgewezen?", a: "Het K-ETA Center deelt de precieze reden niet mee, omdat de criteria vertrouwelijk zijn. Wilt u toch naar Korea reizen, dan verwijzen de veelgestelde vragen naar een visumaanvraag bij een Koreaanse ambassade of een Koreaans consulaat." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "officiele-keta-app",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "De officiële K-ETA-app: waar u hem downloadt en wat u ermee kunt",
    description:
      "U vraagt alleen aan op k-eta.go.kr of in de officiële K-ETA-app van het Koreaanse ministerie van Justitie. Wat de app mogelijk maakt – en wat hij niet verandert.",
    related: ["officiele-keta-website", "keta-aanvragen", "keta-status", "veelgemaakte-fouten"],
    blocks: [
      {
        p: "Volgens de officiële K-ETA-website kan de aanvraag alleen worden ingediend op www.k-eta.go.kr of in de mobiele app met de naam K-ETA. De app is een tweede toegang tot hetzelfde systeem, geen aparte dienst.",
      },
      {
        note: `Met een Nederlands of Belgisch paspoort is de K-ETA tot en met ${EXEMPT_UNTIL} niet nodig. Begint u toch een aanvraag, dan meldt volgens de officiële mededeling een pop-up bij het scannen van de gegevenspagina van het paspoort dat u vrijgesteld bent. Een vrijwillige aanvraag blijft mogelijk; in dat geval betaalt u de vergoeding.`,
      },
      { h2: "Waar u de app downloadt" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Zoek op „K-ETA”",
          "Op Google Play staat als ontwikkelaar 법무부 (het ministerie van Justitie), in de App Store is de aanbieder Ministry of Justice",
          "De beschrijving in de store presenteert hem als officiële app van de regering van de Republiek Korea en noemt www.k-eta.go.kr als officiële website",
          `Het downloaden is gratis. De K-ETA-vergoeding van ${F.fee} per persoon betaalt u in de aanvraag`,
        ],
      },
      {
        note: "Controleer vóór de installatie de naam van de aanbieder. De officiële app wordt uitgegeven door het Koreaanse ministerie van Justitie.",
      },
      { h2: "Wat de app eenvoudiger maakt" },
      {
        p: "Op de website moeten de pasfoto en de afbeelding van de gegevenspagina van het paspoort elk als JPG-bestand van minder dan 20 MB worden geüpload. Volgens de officiële veelgestelde vragen worden afmetingen en bestandsgrootte in de app automatisch aangepast.",
      },
      { h2: "Wat u verder in de app kunt doen" },
      {
        ul: [
          "De uitkomst bekijken onder [K-ETA Application Results]",
          "Reisgegevens wijzigen via [Update Travel Information] in het tabblad [Application Results]",
          "De status van de aanvraag controleren – volgens de veelgestelde vragen op de website of in de app",
        ],
      },
      { h2: "Als iets niet werkt" },
      {
        ul: [
          "Betalingsfouten in de browser van de computer: een officiële mededeling raadt aan het opnieuw te proberen met de K-ETA-app of de mobiele website op een mobiel apparaat",
          "Fouten in de app: volgens een officiële mededeling moet u de K-ETA-app verwijderen en opnieuw installeren",
          "Een 3DS-fout (authenticatie van de kaarthouder): volgens de veelgestelde vragen wendt u zich tot de uitgever van uw kaart",
        ],
      },
      { h2: "Wat de app niet verandert" },
      {
        ul: [
          `De aanvraagvergoeding bedraagt ${F.fee} per persoon (${USD_APPROX}); daarbij kan een vergoeding voor de online betaling komen, meestal rond 3 %. De officiële pagina's noemen geen afwijkende prijs voor de app`,
          `De beoordeling duurt doorgaans tot ${DECISION}, en voor geen enkele aanvraag bestaat een spoedprocedure`,
          `Een afgegeven K-ETA is ${F.validYears} jaar geldig – ongeacht het kanaal waarlangs hij is aangevraagd`,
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
      { q: "Is de K-ETA-app gratis?", a: `Het downloaden is gratis. De K-ETA-aanvraagvergoeding van ${F.fee} per persoon betaalt u bij de aanvraag.` },
      { q: "Gaat het met de app sneller dan via de website?", a: "De officiële pagina's vermelden dat niet. Aanvragen worden behandeld in volgorde van binnenkomst, en er bestaat geen spoedprocedure." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "officiele-keta-website",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "De officiële K-ETA-website – en hoe u die herkent",
    description: `Vraag alleen aan op www.k-eta.go.kr of in de officiële K-ETA-app. Korea heeft geen tussenpersoon aangesteld. De vergoeding: ${F.fee} per persoon.`,
    related: ["officiele-keta-app", "keta-kosten", "keta-aanvragen", "aankomstkaart-en-e-gates"],
    blocks: [
      {
        p: "Er zijn twee officiële kanalen voor de aanvraag: de website www.k-eta.go.kr en de mobiele app met de naam K-ETA. De officiële website waarschuwt voor tussenpersonen die er vergelijkbaar uitzien en voor phishingsites die onder het voorwendsel van een K-ETA-aanvraag of een spoedprocedure hoge bedragen vragen.",
      },
      { h2: "Er bestaan geen erkende tussenpersonen" },
      {
        p: "Volgens een K-ETA-mededeling heeft de regering van de Republiek Korea de K-ETA-aanvraagdienst aan geen enkele tussenpersoon uitbesteed, en zijn er niet-officiële websites aangetroffen die een hogere vergoeding vragen. De Korea Immigration Service herhaalde de waarschuwing in augustus 2025: er is geen tussenpersoon aangesteld, en aanvragen moeten via de officiële website of de K-ETA-app worden ingediend.",
      },
      { h2: "Wat de officiële website rekent" },
      {
        ul: [
          `${F.fee} per persoon (${USD_APPROX})`,
          "Daarbij kan een vergoeding voor de online betaling komen – meestal rond 3 %",
          "Eenmaal betaald wordt de vergoeding niet terugbetaald, ongeacht de uitkomst",
          "Geaccepteerde kaarten: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay en Alipay+",
          "Voor aanvragen die zijn ingediend na 9:00 uur (Koreaanse tijd) op 3 juli 2023 wordt automatisch een betalingsbewijs naar het e-mailadres van de aanvrager gestuurd",
        ],
      },
      { h2: "Hoe lang het duurt" },
      {
        p: `Volgens de officiële website duurt de beoordeling doorgaans tot ${DECISION} en kan zij langer duren als er onverwacht veel aanvragen binnenkomen. Aanvragen worden behandeld in volgorde van binnenkomst; er bestaat geen spoedprocedure.`,
      },
      { h2: "Wie de website beheert en hoe u contact opneemt" },
      {
        ul: [
          "De website wordt beheerd door het Korea Electronic Travel Authorization (K-ETA) Center van het ministerie van Justitie van de Republiek Korea",
          "Het K-ETA Center biedt in principe geen telefonische of persoonlijke ondersteuning. Vragen stelt u via [Ask Us], in het Koreaans, Engels, Thai of Russisch",
          "Het aanvraagformulier en de belangrijkste mededelingen zijn in 10 talen beschikbaar, maar de velden van de aanvraag accepteren alleen Engels",
          "Op de website kunnen niet-geregistreerde gebruikers tot 9 andere personen in één aanvraag opnemen, geregistreerde gebruikers tot 1.000",
        ],
      },
      { h2: "De e-Arrival card heeft een eigen officiële website" },
      {
        p: "De Korea Immigration Service waarschuwt voor nepwebsites voor de e-Arrival card. De enige officiële website is www.e-arrivalcard.go.kr; elke website die hiervoor betaalgegevens vraagt, is geen officiële dienst. Voor reizigers met een Nederlands of Belgisch paspoort is dit op dit moment het belangrijkste adres: zolang u van de K-ETA bent vrijgesteld en er geen hebt aangevraagd, vult u een aankomstkaart in – online op deze website of op papier.",
      },
      {
        note: `Deze gids is onafhankelijk en geen officiële website. Wij nemen geen aanvragen of betalingen aan. Vraag alleen aan op ${F.officialHost} of in de K-ETA-app.`,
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
      { q: "Bestaat er een officieel erkende K-ETA-tussenpersoon?", a: "Nee. De Koreaanse regering verklaart geen tussenpersoon voor K-ETA-aanvragen te hebben aangesteld." },
      { q: "Kan ik het K-ETA Center bellen?", a: "Het K-ETA Center biedt in principe geen telefonische of persoonlijke ondersteuning. Gebruik [Ask Us] op de officiële website." },
    ],
  },

  /* ── news ── */
  {
    slug: "keta-nieuws",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPT,
    title: `K-ETA-nieuws: vrijstelling verlengd tot en met ${EXEMPT_UNTIL} en eerdere wijzigingen`,
    description: `Op 23 november 2026 is de tijdelijke vrijstelling van de K-ETA verlengd tot en met ${EXEMPT_UNTIL}. De officiële wijzigingen sinds 2021.`,
    related: ["keta-vrijstelling-2027", "keta-vragen", "aankomstkaart-en-e-gates"],
    blocks: [
      {
        p: "Deze pagina geeft een overzicht van de wijzigingen in de K-ETA die op de officiële websites van de Koreaanse overheid zijn gepubliceerd, elk met de datum die de officiële pagina vermeldt. Wij werken haar bij wanneer wij deze pagina's controleren; de datum van de laatste controle staat bovenaan.",
      },
      { h2: `23 november 2026 – vrijstelling verlengd tot en met ${EXEMPT_UNTIL}` },
      {
        ul: [
          `De tijdelijke vrijstelling is met nog een jaar verlengd. De verlengde periode loopt van 1 januari 2027 tot en met ${EXEMPT_UNTIL} (Koreaanse tijd)`,
          "De verlenging geldt voor de landen en regio's die op dit moment zijn vrijgesteld. De mededeling noemt ze niet; vrijgestelde reizigers krijgen een pop-upmelding wanneer zij in de aanvraag de gegevenspagina van hun paspoort scannen",
          "Vrijgestelde reizigers die de voordelen van een K-ETA willen, bijvoorbeeld geen aankomstkaart hoeven in te vullen, kunnen toch een aanvraag indienen; in dat geval betalen zij de vergoeding",
          "Wie al een K-ETA heeft, kan die gebruiken tot de vervaldatum. De betaalde vergoeding wordt niet terugbetaald",
        ],
      },
      {
        note: `Voor reizigers met een Nederlands of Belgisch paspoort betekent dit: tot en met ${EXEMPT_UNTIL} is de K-ETA niet nodig. Nederland en België staan op de lijst van vrijgestelde landen die de ambassade van de Republiek Korea heeft gepubliceerd.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23 december 2025 – vrijstelling verlengd voor heel 2026" },
      {
        ul: [
          "Het ministerie van Justitie had de tijdelijke vrijstelling ter ondersteuning van het toerisme met een jaar verlengd, van 1 januari 2026 tot het einde van dat jaar (Koreaanse tijd)",
          "Ook die mededeling noemde de vrijgestelde landen niet en verwees naar de pop-upmelding in de aanvraag",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Na ${EXEMPT_UNTIL}` },
      {
        p: "Wordt de vrijstelling niet opnieuw verlengd, dan wordt de K-ETA vanaf 1 januari 2028 naar verwachting ook voor Nederlandse en Belgische paspoorten weer verplicht. Een nieuwe verlenging was op de datum van onze laatste controle niet aangekondigd. Reist u vanaf 1 januari 2028, raadpleeg dan de K-ETA-mededelingen kort voor uw vertrekdatum.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Eerdere wijzigingen" },
      {
        ul: [
          "1 september 2021 – invoering van de K-ETA",
          "1 september 2022 – reizigers uit de 112 landen die toen voor de K-ETA in aanmerking kwamen, moeten hem verkrijgen voordat zij vanuit het buitenland aan boord gaan van een vliegtuig of schip naar Jeju",
          "9 januari 2023 – houders van een diplomatiek of dienstpaspoort worden vrijgesteld van de K-ETA",
          `3 juli 2023 – visumvrije reizigers van ${F.ketaChildMaxAge} jaar of jonger en van ${F.ketaSeniorMinAge} jaar of ouder worden vrijgesteld, en de geldigheid gaat van 2 naar ${F.validYears} jaar. Voor aanvragen die vanaf die dag na 9:00 uur (Koreaanse tijd) zijn ingediend, komt het betalingsbewijs automatisch per e-mail`,
          "18 maart 2024 – het inreisdoel ‘Tour (Incentive Travel)’ wordt toegevoegd, voor reizen en bijeenkomsten van 10 of meer personen die door een onderneming worden betaald",
          "31 augustus 2025 – de Korea Immigration Service opent op de luchthaven Incheon een aparte inreisbalie voor buitenlandse zakenreizigers, die tot december in gebruik is",
          "2026 (mededeling van 11 maart 2026) – het K-ETA Center meldt vertragingen bij de ontvangst van e-mails voor Gmail-gebruikers en vraagt een ander adres te gebruiken",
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
        note: "De begindatum van de tijdelijke vrijstelling en de data van verlengingen vóór 2025 zijn niet opgenomen. Oudere mededelingen staan niet meer op k-eta.go.kr, en wij hebben deze data op geen enkele officiële pagina kunnen bevestigen.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "visum-c3-kort-verblijf",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Het Koreaanse visum voor kort verblijf (C-3): wanneer u een visum nodig hebt in plaats van een K-ETA",
    description:
      "K-ETA afgewezen, aanvraagblokkade, werk of studie: in deze gevallen loopt de weg via een visum. De categorieën van het visum voor kort verblijf C-3 in het kort.",
    related: ["keta-afgewezen", "verblijfsduur-korea", "veelgemaakte-fouten"],
    blocks: [
      {
        p: "De K-ETA bestaat alleen voor reizigers die Korea zonder visum mogen binnenkomen. In verschillende situaties verwijzen de officiële K-ETA-pagina's in plaats daarvan naar een visum, aan te vragen via een Koreaanse ambassade of een Koreaans consulaat.",
      },
      { h2: "Wanneer u in plaats daarvan een visum nodig hebt" },
      {
        ul: [
          "Uw K-ETA is afgewezen – volgens de veelgestelde vragen vraagt u dan een visum aan bij de dichtstbijzijnde Koreaanse ambassade of het dichtstbijzijnde Koreaanse consulaat",
          "U valt onder de aanvraagblokkade (3 of meer aanvragen binnen 6 maanden) en moet in die periode reizen",
          "U bent van plan te werken, te studeren of een andere betaalde activiteit te verrichten",
          "Uw nationaliteit is niet vrijgesteld van de visumplicht – of u voor de K-ETA in aanmerking komt, hangt af van de nationaliteit op de gegevenspagina van het paspoort. Voor Nederlandse en Belgische paspoorten is dat niet het geval",
        ],
      },
      { h2: "Als u al een visum hebt" },
      {
        p: "Wie een geldig Koreaans visum heeft, heeft geen K-ETA nodig. Volgens de officiële instructies worden met een geldig visum de verblijfsstatus en de verblijfsduur door dat visum bepaald, ongeacht of u een K-ETA bezit.",
      },
      { h2: "De categorieën van het visum voor kort verblijf C-3" },
      {
        p: "In het Korea Visa Portal heeft de rubriek ‘Short Term Visit’ betrekking op verblijven van 90 dagen of korter en is zij onderverdeeld in de volgende categorieën:",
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
        p: "De Visa Navigator omschrijft Short-Term General (C-3-1) als de categorie voor familiebezoek, vriendschappelijke sportwedstrijden, deelname aan of bezoek van evenementen en bijeenkomsten, cultuur en kunst, algemene opleiding, cursussen, religieuze plechtigheden, het verzamelen van wetenschappelijk materiaal en vergelijkbare doeleinden. Betaalde activiteiten en arbeid zijn niet toegestaan.",
      },
      {
        p: "Houders van een APEC Business Travel Card krijgen bij de inreis de status Short-Term Business (C-3-4) en mogen tot 90 dagen blijven.",
      },
      { h2: "Hoe u aanvraagt" },
      {
        p: "De Visa Navigator noemt drie kanalen: de aanvraag bij een Koreaanse vertegenwoordiging in het buitenland, de aanvraag van een elektronisch visum en de aanvraag van een bevestiging van visumafgifte (Confirmation of Visa Issuance). Welk kanaal beschikbaar is, welke documenten nodig zijn, wat het kost en hoe lang de procedure duurt, hangt af van uw nationaliteit en van de bevoegde ambassade of het bevoegde consulaat. Informeer daar of in de Visa Navigator voordat u aanvraagt.",
      },
      {
        note: "Het Immigration Contact Center is bereikbaar op +82-1345. Nederlands behoort niet tot de talen van deze dienst; wij raden aan Engels te gebruiken.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Heb ik een K-ETA nodig als ik een Koreaans visum heb?", a: "Nee. Volgens de officiële veelgestelde vragen hebben houders van een geldig Koreaans visum geen K-ETA nodig." },
      { q: "Welke documenten zijn nodig voor een C-3-visum?", a: "Dat hangt af van uw nationaliteit en van de bevoegde Koreaanse ambassade of het bevoegde Koreaanse consulaat. Informeer daar of in het Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-afgewezen",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA afgewezen – wat nu?",
    description:
      "Een afwijzing betekent niet automatisch dat u niet kunt reizen, maar de online weg is afgesloten. Wat werkelijk de volgende stap is.",
    related: ["visum-c3-kort-verblijf", "veelgemaakte-fouten"],
    blocks: [
      {
        p: `Over de meeste aanvragen wordt binnen ${DECISION} beslist. Luidt de uitkomst afwijzing, dan kunt u in de praktijk niet zonder visum inreizen en moet u in plaats daarvan een visum aanvragen.`,
      },
      {
        note: `Met een Nederlands of Belgisch paspoort bent u tot en met ${EXEMPT_UNTIL} vrijgesteld van de K-ETA. Deze pagina is op u van toepassing als u vrijwillig een aanvraag hebt ingediend of er een indient voor een reis vanaf 2028.`,
      },
      { h2: "Opnieuw aanvragen helpt zelden" },
      {
        p: "Wie dezelfde gegevens opnieuw verstuurt, krijgt doorgaans dezelfde uitkomst. Was er iets onjuist ingevuld – een paspoortnummer, een geboortedatum, een naam die anders is geschreven dan in het paspoort –, dan loont het om dat te corrigeren. Anders loopt de weg via een visumaanvraag bij een Koreaanse vertegenwoordiging in het buitenland.",
      },
      { h2: "Vertrek niet op goed geluk" },
      {
        p: "Luchtvaartmaatschappijen controleren de status vóór het instappen. Wie met een afwijzing in het systeem op de luchthaven verschijnt, wordt al bij het inchecken tegengehouden, niet pas aan de grens.",
      },
      {
        note: "Een afwijzing is een beslissing over die ene aanvraag, geen permanent verbod. Een visumaanvraag wordt afzonderlijk beoordeeld, op basis van de eigen stukken.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "transit-via-korea",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Transit via Korea: hebt u een K-ETA nodig?",
    description:
      "Of u tijdens een overstap een K-ETA nodig hebt, hangt ervan af of u door de inreiscontrole gaat. In de transitzone blijven en het land binnenkomen zijn twee verschillende dingen.",
    related: ["aankomst-in-korea", "vloeistoffen-en-powerbanks", "luchthavens-korea"],
    blocks: [
      {
        p: "Een overstap in Incheon is een van de meest voorkomende aanleidingen voor deze vraag, en het antwoord hangt van één punt af: verlaat u de internationale transitzone?",
      },
      { h2: "Als u in de transitzone blijft" },
      {
        p: "Wie in de internationale transitzone blijft en een aansluitende vlucht neemt, komt Korea niet binnen. Er is dus geen inreisvergunning nodig, omdat er geen inreis is.",
      },
      { h2: "Als u de luchthaven verlaat" },
      {
        p: "Wie door de inreiscontrole gaat – om ingecheckte bagage op te halen, buiten de luchthaven te overnachten of tussen twee vluchten de stad te bezoeken –, komt het land binnen. Dan telt de K-ETA of een geldende vrijstelling, precies zoals bij een vakantie.",
      },
      { h2: "Bij lange overstappen wordt het ingewikkelder" },
      {
        ul: [
          "Bagage die niet tot de eindbestemming is doorgelabeld, dwingt u het land binnen te komen",
          "Een overstap met overnachting in een hotel buiten de luchthaven is een inreis",
          "Een terminalwissel waarbij u opnieuw door de inreiscontrole moet, is een inreis",
        ],
      },
      {
        note: `Zoek dit uit vóór de boeking, niet bij de transitbalie. Met een Nederlands of Belgisch paspoort hebt u voor een inreis tot en met ${EXEMPT_UNTIL} geen K-ETA nodig. Voor latere reizen: bestaat de kans dat u de luchthaven verlaat, vraag dan tijdig aan en zorg dat u de vergunning hebt – hij is ${F.validYears} jaar geldig, dus niet verspild.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "grenscontrole-bij-aankomst",
    enSlug: "border-questions",
    added: ADDED,
    title: "Wat er gebeurt bij aankomst in Korea",
    description:
      "Inreiscontrole, quarantaine en douane zijn drie afzonderlijke controles. Wie weet wat elk ervan vraagt, is in tien minuten klaar in plaats van in een uur.",
    related: ["aankomst-in-korea", "aankomstkaart-en-e-gates", "medicijnen-meenemen"],
    blocks: [
      {
        p: "Aankomende passagiers gaan door drie controles, die onder drie verschillende instanties vallen. Zij vragen verschillende dingen, en de formulieren zijn gescheiden.",
      },
      { h2: "1. Inreiscontrole" },
      {
        ul: [
          "Hoe lang en waar u verblijft",
          "Of u een ticket voor de verdere reis of de terugreis hebt",
          "Het doel van het bezoek",
          "Vingerafdrukken en een gezichtsfoto voor de meeste aankomende reizigers",
        ],
      },
      {
        p: "Hier wordt de toegestane verblijfsduur vastgesteld. Een geldige K-ETA – of een geldende vrijstelling, zoals op dit moment voor Nederlandse en Belgische paspoorten – brengt u tot deze balie; hij bepaalt de uitkomst niet.",
      },
      { h2: "2. Quarantaine" },
      {
        p: `Korea controleert aankomende reizigers op producten van dierlijke en plantaardige oorsprong. Dat is geen formaliteit: wie geen aangifte doet, riskeert op grond van de ${QUARANTINE_LAW} een boete tot ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Douane" },
      {
        p: `Alle reizigers doen aangifte van hun persoonlijke bezittingen. Goederen boven de vrijstelling van ${F.customsGoodsAllowance} moeten worden aangegeven.`,
      },
      { h2: "Wat u vóór de landing klaar moet hebben" },
      {
        ul: [
          "Het volledig uitgeschreven adres van uw accommodatie in Korea",
          "De gegevens van uw vervolgvlucht",
          "Een eerlijk antwoord op de vraag naar levensmiddelen en planten in uw bagage",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Twijfelt u of u iets moet aangeven, geef het dan aan. Wie iets aangeeft dat toegestaan blijkt te zijn, riskeert geen boete.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "quarantaine-voedsel",
    enSlug: "quarantine",
    added: ADDED,
    title: "Quarantaine in Korea: vlees, planten en de boete voor het niet aangeven",
    description: `Wie bij aankomst in Korea producten van dierlijke of plantaardige oorsprong niet aangeeft, riskeert een boete tot ${QUARANTINE_MAX_FINE}.`,
    related: ["aankomst-in-korea", "medicijnen-meenemen", "douanevrijstellingen-korea"],
    blocks: [
      {
        p: "Korea heeft de quarantaine aan de grens aanzienlijk aangescherpt vanwege Afrikaanse varkenspest en andere dierziekten. Vleesproducten in de bagage zijn een van de manieren waarop deze ziekten zich verspreiden, en de regels worden bij aankomst gehandhaafd.",
      },
      { h2: "De boete" },
      {
        p: `Wie geen quarantaineaangifte doet, kan op grond van de ${QUARANTINE_LAW} een boete tot ${QUARANTINE_MAX_FINE} krijgen. De boete geldt voor het niet aangeven, niet alleen voor goederen die verboden blijken te zijn.`,
      },
      { h2: "Wat u moet aangeven" },
      {
        ul: [
          "Vlees en vleesproducten van elke soort – ook gezouten, gedroogd of ingeblikt",
          "Zuivelproducten en eieren",
          "Vers fruit, groenten, zaden en noten",
          "Planten, aarde en voorwerpen waaraan aarde kleeft",
          "Levende dieren en alles wat met dieren is gebruikt",
        ],
      },
      { h2: "Wat reizigers onschuldig vinden – en niet is" },
      {
        ul: [
          "Vleeswaren of gedroogd vlees gekocht op de luchthaven van vertrek",
          "Zelfbereid eten dat de familie in de koffer heeft gestopt",
          "Gedroogd vlees in verpakkingen van instantnoedels",
          "Fruit dat u in het vliegtuig hebt meegenomen",
        ],
      },
      { h2: "De regel die u beschermt" },
      {
        p: "Aangeven kost niets. Is het product toegestaan, dan houdt u het; is het niet toegestaan, dan wordt het vernietigd en is de zaak afgedaan. De boete betreft het niet aangeven – zwijgen is dus in geen enkel geval de beste keuze.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "douanevrijstellingen-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Douanevrijstellingen bij inreis in Korea",
    description: `De algemene vrijstelling bedraagt ${F.customsGoodsAllowance}, met aparte grenzen voor alcohol, tabak en parfum. Onder de ${F.customsAgeMin} jaar gelden geen vrijstellingen voor alcohol en tabak.`,
    related: ["aankomst-in-korea", "geld-en-fooien", "btw-teruggave-korea", "roken-vapen-alcohol"],
    blocks: [
      {
        p: "Douane en quarantaine zijn twee verschillende zaken. De quarantaine vraagt of een product een gezondheidsrisico vormt; de douane vraagt of er rechten verschuldigd zijn. Beide worden bij aankomst aangegeven, en wie de ene controle is gepasseerd, heeft de andere nog niet afgehandeld.",
      },
      { h2: "De vrijstellingen" },
      {
        ul: [
          `Goederen in het algemeen: in totaal ${F.customsGoodsAllowance} aan waarde van belastbare goederen`,
          `Alcohol: tot ${F.customsAlcoholLitres} liter in totaal en ${F.customsAlcoholValue}, los berekend van de algemene vrijstelling`,
          `Tabak: ${F.customsCigarettes} sigaretten`,
          `Parfum: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Leeftijdsgrens" },
      {
        p: `Reizigers jonger dan ${F.customsAgeMin} jaar – berekend op basis van het geboortejaar, niet de verjaardag – hebben geen recht op de vrijstellingen voor alcohol en tabak. Hier vergissen gezinnen zich die rekenen op de vrijstelling van een tienerkind.`,
      },
      { h2: "Als u de grens overschrijdt" },
      {
        p: "Geef het aan. Rechten en belastingen worden berekend over het meerdere. Goederen boven de vrijstelling niet aangeven is een probleem op zich, los van de rechten – en duurder.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Ook taxfree aankopen tijdens de reis naar Korea vallen onder de vrijstelling. Kopen in het afgeschermde deel van de luchthaven stelt u daar niet van vrij.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "vertrek-en-terugkeer",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Korea verlaten en terugkeren – met dezelfde K-ETA",
    description: `Een K-ETA is ${F.validYears} jaar geldig voor meerdere inreizen; u hoeft niet voor elke reis opnieuw aan te vragen. Bij elke inreis wordt de verblijfsduur echter opnieuw vastgesteld.`,
    related: ["aankomst-in-korea", "btw-teruggave-korea", "vloeistoffen-en-powerbanks"],
    blocks: [
      {
        p: `Een K-ETA is ${F.validYears} jaar geldig en voor meerdere inreizen. Korte reizen buiten Korea en terug vereisen dus geen nieuwe aanvraag. Elke inreis wordt echter afzonderlijk beoordeeld, en de grenspolitie stelt telkens opnieuw de toegestane verblijfsduur vast.`,
      },
      {
        note: `Met een Nederlands of Belgisch paspoort hebt u tot en met ${EXEMPT_UNTIL} voor dit soort reizen helemaal geen K-ETA nodig. Controleer uw situatie voordat u iets betaalt.`,
      },
      { h2: "Wat niet opnieuw begint" },
      {
        ul: [
          "De visumvrijstelling zelf – een regeling van 30 dagen wordt door herhaalde inreizen geen permanent verblijf",
          "De geldigheid van de K-ETA – die verloopt hoe dan ook op de oorspronkelijke datum",
          "De registratie van hoe u hem tot nu toe hebt gebruikt",
        ],
      },
      { h2: "Herhaalde bezoeken vallen op" },
      {
        p: "Zoals de meeste landen beschouwt Korea visumvrije inreis als inreis voor een bezoek. Wie voor een paar dagen vertrekt en terugkomt telkens wanneer de verblijfsduur bijna afloopt, is zichtbaar in het systeem, en de grenspolitie kan de toegang ook met een geldige K-ETA weigeren.",
      },
      { h2: "Wat u bij terugkeer klaar moet hebben" },
      {
        ul: [
          "Een ticket voor de verdere reis of de terugreis",
          "Het adres van uw accommodatie in Korea",
          "Iets waaruit blijkt dat u naar huis terugkeert: werk, studie, familie",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "reisvergunningen-vergeleken",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Welke reisvergunning hebt u nodig? NZeTA, eVisitor, K-ETA, ESTA en andere vergeleken",
    description:
      "Gelijkende namen, sterk verschillende regels. Welk systeem geldt voor welke bestemming, wat het kost en welke fouten door verwarring ontstaan.",
    related: ["keta-kosten", "verblijfsduur-korea", "officiele-keta-website"],
    blocks: [
      {
        p: "Elektronische reisvergunningen lijken onderling uitwisselbaar. Dat zijn ze niet. Elk land beheert een eigen systeem, met een eigen lijst van toegelaten landen, een eigen prijs en een eigen opvatting over wat het document is – sommige zijn visa, andere uitdrukkelijk niet.",
      },
      {
        p: `Deze pagina zet op een rij wat wat is. Voor Zuid-Korea gaat het om de K-ETA, die ${F.fee} kost.`,
      },
      {
        note: "Eén regel geldt overal: u vraagt aan op de website van de betrokken overheid, en geen tussenpersoon kan een beslissing versnellen. Websites die een veelvoud van de officiële vergoeding vragen, vullen voor u hetzelfde formulier in.",
      },
      { h2: "Zuid-Korea – K-ETA" },
      {
        p: `Kost ${F.fee} en is ${F.validYears} jaar geldig. Veel nationaliteiten zijn tijdelijk vrijgesteld tot en met ${EXEMPT_UNTIL} – waaronder op dit moment Nederland en België. Controleer vóór een aanvraag dus of die werkelijk nodig is. De verblijfsduur wordt bepaald door de visumvrijstellingsregeling van uw nationaliteit, niet door de K-ETA zelf – meestal ${STAY_RANGE}; voor Nederlandse en Belgische paspoorten ${STAY_NL_BE}.`,
      },
      { h2: "Nieuw-Zeeland – NZeTA" },
      {
        p: "Een voorafgaande vergunning voor paspoorten zonder visumplicht, geen visum. De kosten bestaan uit twee delen: een aanvraagvergoeding en een afzonderlijke bijdrage voor natuurbehoud en toerisme. Daarom verschillen de totaalbedragen per bron.",
      },
      { h2: "Australië – eVisitor of ETA" },
      {
        p: "Australië gebruikt afhankelijk van het paspoort twee systemen. De eVisitor (subclass 651) is een visum en is gratis. De ETA (subclass 601) is het betaalde alternatief en wordt aangevraagd in de officiële app.",
      },
      { h2: "Verenigd Koninkrijk – ETA" },
      {
        p: "Geldt voor bezoeken tot 6 maanden aan het Verenigd Koninkrijk, Jersey, Guernsey en het eiland Man. GOV.UK vermeldt kosten van 20 £. U vraagt aan via de officiële dienst.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Verenigde Staten – ESTA, en Canada – eTA" },
      {
        p: "Beide landen hebben vergelijkbare systemen voor visumvrije reizigers. Wij vermelden hier hun vergoedingen niet, omdat wij de actuele bedragen bij het schrijven van deze pagina niet in officiële bronnen konden bevestigen – een verouderde prijs is erger dan geen prijs. Controleer het rechtstreeks op de officiële websites, en alleen daar.",
      },
      {
        ul: [
          "Verenigde Staten: esta.cbp.dhs.gov",
          "Canada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "De fouten die werkelijk geld kosten" },
      {
        ul: [
          "Ervan uitgaan dat één vergunning een reis door meerdere landen dekt. Elke bestemming moet afzonderlijk worden bekeken, ook een overstap waarbij u de luchthaven verlaat.",
          "Ervan uitgaan dat het een visum is. Sommige zijn dat, andere niet – en het verschil bepaalt wat u ter plaatse mag doen.",
          "Ervan uitgaan dat de prijs vastligt. Verschillende systemen rekenen een extra bijdrage of vragen een ander bedrag afhankelijk van het aanvraagkanaal.",
          "Via een betaalde tussenpersoon aanvragen in de veronderstelling dat het sneller gaat. Het gaat om hetzelfde formulier en dezelfde beslissing.",
        ],
      },
      { h2: "Controleer uw paspoort, niet een overzicht" },
      {
        p: "Lijsten van toegelaten landen veranderen, en wie twee paspoorten heeft, krijgt vaak twee verschillende antwoorden. Elk van de genoemde systemen biedt een officiële controle. Gebruik die voor het paspoort waarmee u daadwerkelijk reist.",
      },
    ],
  },
];
