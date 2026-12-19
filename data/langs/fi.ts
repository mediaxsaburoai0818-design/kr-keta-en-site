import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31. joulukuuta 2027"; // = F.exemptionUntilExtended
const REQUIRED_FROM = "1. tammikuuta 2028"; // = day after F.exemptionUntilExtended
const DECISION = "72 tunnin"; // = F.decisionTypical (genetiivi: "72 tunnin kuluessa")
const DECISION_NOM = "72 tuntia"; // = F.decisionTypical (nominatiivi)
const USD_APPROX = "noin 7–8 Yhdysvaltain dollaria"; // = F.feeUsdApprox
const STAY_RANGE = "30–90 päivää"; // = F.stayRange
const STAY_FI = "90 päivää"; // = F.stayByCountry.finland
const CHECKED = "19. joulukuuta 2026";

/**
 * フィンランド語（/fi/）。読者＝フィンランドのパスポート保持者。
 *
 * ⚠️ フィンランドは K-ETA の一時免除の対象（2027-12-31 まで延長・2026-11-23 公式告知、2026-12-19 確認）。
 *    読者にとっての事実は「いまは要らない。2028年1月1日以降は、再延長がなければ要る見込み」。
 *    「今すぐ申請」と書かない。任意申請は選択肢として触れるだけ。
 * ⚠️ 滞在日数はK-ETAでは決まらない。フィンランド旅券は F.stayByCountry.finland（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体はフィンランド外務省の渡航情報に近い丁寧な案内文（受動態中心）。
 */
export const fi: LangContent = {
  code: "fi",
  htmlLang: "fi",
  label: "Suomi",
  audience: "Suomi",
  meta: {
    title: `Suomen passilla ei tarvita K-ETA:ta ${EXEMPT_UNTIL} asti – entä sen jälkeen?`,
    description: `Suomen passin haltijoita koskeva K-ETA-vaatimus on väliaikaisesti keskeytetty ${EXEMPT_UNTIL} asti. Sen jälkeen vaatimuksen odotetaan palaavan voimaan, ellei vapautusta jatketa uudelleen: ${F.fee}, voimassa ${F.validYears} vuotta.`,
  },
  header: {
    site: "K-ETA-opas",
    tagline: "Etelä-Korea · Sähköinen matkustuslupa (K-ETA)",
    official: "Virallinen sivusto",
  },
  hero: {
    eyebrow: "Etelä-Korea · Sähköinen matkustuslupa · K-ETA",
    h1Before: "Suomen passilla ",
    h1Highlight: "K-ETA:ta ei tarvita",
    h1After: " tällä hetkellä",
    lead: `Etelä-Korea on väliaikaisesti keskeyttänyt K-ETA-vaatimuksen useiden maiden kansalaisilta, myös Suomen. Vapautusta on jatkettu ${EXEMPT_UNTIL} asti. Siihen saakka Koreaan voi matkustaa ilman hakemusta. ${REQUIRED_FROM} alkaen vaatimuksen odotetaan olevan jälleen voimassa, ellei vapautusta jatketa edelleen: ${F.fee}, voimassa ${F.validYears} vuotta.`,
    ctaPrimary: "Tarkista virallisilta sivuilta",
    ctaSecondary: "Tarvitsenko sen nyt?",
    disclaimer: "Riippumaton opas · ei yhteyttä Etelä-Korean hallitukseen · Päivitetty",
    imageAlt: "Korealaisen palatsin kaareva katto, taustalla Soulin siluetti",
  },
  stats: [
    { v: "Ei hakemusta", l: `${EXEMPT_UNTIL} asti`, s: "koskee Suomen passeja" },
    { v: F.fee, l: "Maksu sen jälkeen", s: USD_APPROX },
    { v: `${F.validYears} vuotta`, l: "Voimassaolo", s: "useita maahantuloja" },
    { v: DECISION_NOM, l: "Päätös", s: "hae hyvissä ajoin" },
  ],
  whatIs: {
    h2: "Tarvitsenko K-ETA:n nyt? Kyllä vai ei?",
    p1: `Ei. Osana matkailun edistämistoimiaan Etelä-Korea on keskeyttänyt K-ETA-vaatimuksen useilta mailta, ja vapautusta on jatkettu useammin kuin kerran. Virallisella 23. marraskuuta 2026 annetulla tiedotteella sitä jatkettiin ${EXEMPT_UNTIL} asti. Siihen saakka Suomen passilla matkustetaan ilman K-ETA:ta.`,
    p2: `Vapautus on kuitenkin väliaikainen. Ellei sitä jatketa uudelleen, hakuvelvollisuus palaa voimaan ${REQUIRED_FROM} alkaen. Suomi on mukana Korean tasavallan suurlähetystön julkaisemassa vapautettujen maiden luettelossa. Lopullinen varmistus on kuitenkin ponnahdusikkuna, joka näkyy ${F.officialHost}-sivustolla, kun passin henkilötietosivu skannataan virallisessa hakemuksessa.`,
  },
  features: [
    {
      h: "Hakemuksen voi silti tehdä",
      p: "Myös vapautetut voivat hakea K-ETA:ta vapaaehtoisesti. Käytännön etu on, että K-ETA:n haltijan ei tarvitse täyttää saapumiskorttia. Maksu on kuitenkin suoritettava, eikä sitä palauteta, joten kannattavuus on kunkin itse arvioitava.",
    },
    {
      h: "K-ETA ei määrää oleskelun kestoa",
      p: `Lupa koskee ainoastaan koneeseen nousua. Maassa oleskelun kesto määräytyy kansalaisuutesi viisumivapauden mukaan (yleensä ${STAY_RANGE}; Suomen passilla ${STAY_FI}). Maahantulosta päättää rajatarkastus.`,
    },
    {
      h: "Vain viralliset kanavat ovat aitoja",
      p: `Hakemus tehdään ainoastaan ${F.officialHost}-sivustolla ja virallisessa sovelluksessa. Viranomaismaksu on ${F.fee}. Sivustot, jotka veloittavat huomattavasti enemmän, ovat välittäjiä.`,
    },
  ],
  eligibility: {
    h2: "Mitä nyt kannattaa tehdä",
    lead: "Vastaus riippuu passista ja maahantulopäivästä. Vapautusta on jo jatkettu useammin kuin kerran. Korean tasavallan suurlähetystö on julkaissut vapautettujen maiden luettelon, ja Suomi on siinä mukana. Lopullinen vahvistus on ponnahdusikkuna, joka näkyy, kun passi skannataan virallisessa hakemuksessa (sivusto tai sovellus).",
    th: ["Tilanteesi", "Tarvitaanko K-ETA?", "Mitä kannattaa tehdä", "Kustannus"],
    rows: [
      [
        `Suomen passi, maahantulo viimeistään ${EXEMPT_UNTIL}`,
        "Ei",
        "Voit matkustaa. Saapumiskortin välttämiseksi voi hakea vapaaehtoisesti",
        "0 ilman hakemusta",
      ],
      [
        `Maahantulo ${REQUIRED_FROM} tai myöhemmin`,
        "Todennäköisesti kyllä",
        `Tarkista juuri ennen lähtöä ${F.officialHost}-sivustolta, onko vapautusta jatkettu, ja hae muussa tapauksessa hyvissä ajoin`,
        F.fee,
      ],
      [
        "Viisumivapaa maa, jota ei ole vapautettu K-ETA:sta",
        "Kyllä",
        `Hakemus ${F.officialHost}-sivustolla`,
        F.fee,
      ],
      ["Passi ilman viisumivapautta", "Ei sovellu", "Tarvitaan viisumi, ei K-ETA:ta", "viisumin mukaan"],
    ],
    note: `Korean tasavallan suurlähetystö on julkaissut luettelon 22 vapautetusta maasta ja alueesta, ja Suomi on siinä mukana. Usein mainittu luku 67 tarkoittaa virallisten usein kysyttyjen kysymysten mukaan niitä viisumivapaita maita ja alueita, joita K-ETA koskee, ei vapautettuja maita. Virallinen jatkotiedote ei luettele maita: vapautettu hakija näkee ponnahdusikkunan, kun passin henkilötietosivu skannataan hakemuksessa ${F.officialHost}-sivustolla. Tarkistettu ${CHECKED}.`,
  },
  steps: {
    h2: "Näin hakeminen etenee, kun sitä tarvitaan",
    items: [
      {
        h: "Tarkista ensin, oletko vapautettu",
        p: `Vapautus on voimassa ${EXEMPT_UNTIL} asti. Kun aloitat hakemuksen ${F.officialHost}-sivustolla tai virallisessa sovelluksessa ja skannaat passin henkilötietosivun, ponnahdusikkuna kertoo, oletko vapautettu.`,
      },
      {
        h: "Käytä virallista sivustoa tai sovellusta",
        p: `Ainoastaan ${F.officialHost} ja virallinen sovellus ovat aitoja kanavia. Viranomaismaksu on ${F.fee}; korkeampiin hintoihin sisältyy maksu lomakkeen täyttämisestä puolestasi.`,
      },
      {
        h: "Lataa valokuva ja maksa",
        p: "Syötä passitiedot, kasvokuva ja matkan tiedot ja maksa sen jälkeen kortilla. Kaikkien tietojen on vastattava passia täsmälleen.",
      },
      {
        h: "Matkusta vasta, kun päätös on tullut",
        p: `Käsittely kestää tavallisesti enintään ${DECISION} ajan, ilman takuuta. Älä hae samana päivänä, jona matkustat. Myönnetty lupa ei myöskään takaa maahanpääsyä.`,
      },
    ],
    cta: `Siirry sivustolle ${F.officialHost}`,
  },
  rules: {
    h2: "Mikä on sallittua ja mikä ei",
    allowedH: "Sallittua",
    allowed: [
      "Matkailu sekä perheen ja ystävien tapaaminen",
      "Lyhyet liikematkat, kuten kokoukset ja konferenssit",
      "Useat maahantulot voimassaoloaikana",
      "Vapaaehtoinen hakemus saapumiskortin välttämiseksi",
    ],
    deniedH: "Ei sallittua",
    denied: [
      "Palkallinen työ Etelä-Koreassa",
      "Oleskelu pidempään kuin viisumivapaus sallii",
      "K-ETA:n käyttäminen viisumin sijasta (ilman viisumivapautta tarvitaan edelleen viisumi)",
      "Hakeminen epävirallisten sivustojen kautta siinä uskossa, että se olisi nopeampaa",
    ],
  },
  border: {
    h2: "Saavuttaessa",
    p: "Matkusta samalla passilla, jolla hait luvan: lupa on sähköisesti sidottu kyseiseen passiin, eikä mitään tarvitse tulostaa. Oleskelun kesto määräytyy viisumivapauden mukaan; siitä päättää rajatarkastus, eikä myönnetty K-ETA takaa maahanpääsyä. K-ETA:n haltijan ei tarvitse täyttää saapumiskorttia; ilman K-ETA:ta matkustavat, myös vapautettujen maiden kansalaiset, täyttävät sen (myös sähköisessä muodossa). Siksi osa matkustajista hakee lupaa vapautuksen aikanakin.",
  },
  faq: {
    h2: "Usein kysytyt kysymykset",
    items: [
      {
        q: "Tarvitsenko K-ETA:n nyt Suomen passilla?",
        a: `En. Vaatimus on keskeytetty Suomen ja muiden maiden osalta ${EXEMPT_UNTIL} asti. Siihen saakka matkustetaan ilman hakemusta. Suomi on mukana Korean tasavallan suurlähetystön julkaisemassa vapautettujen maiden luettelossa; lopullinen varmistus on ponnahdusikkuna, joka näkyy, kun passi skannataan virallisessa hakemuksessa ${F.officialHost}-sivustolla.`,
      },
      {
        q: `Mitä tapahtuu ${EXEMPT_UNTIL} jälkeen?`,
        a: `Ellei vapautusta jatketa uudelleen, hakuvelvollisuus palaa voimaan ${REQUIRED_FROM} alkaen. Vapautusta on jo jatkettu useita kertoja, joten lopputulos ei ole varma. Päivämäärän tienoilla matkustavien kannattaa tarkistaa asia hyvissä ajoin.`,
      },
      {
        q: "Miksi jotkut hakevat vapautuksesta huolimatta?",
        a: "Koska K-ETA:n haltijan ei tarvitse täyttää saapumiskorttia. Maksu on silti suoritettava, ja se on ainoa asia, joka on punnittava.",
      },
      {
        q: "Paljonko K-ETA maksaa?",
        a: `Viranomaismaksu on ${F.fee} (${USD_APPROX}), ja se maksetaan kortilla hakemuksen yhteydessä. Huomattavasti korkeammat hinnat ovat välittäjien perimiä.`,
      },
      {
        q: "Kuinka kauan lupa on voimassa?",
        a: `${F.validYears} vuotta myöntämisestä tai passin viimeiseen voimassaolopäivään, jos se on aiemmin. Tänä aikana useat maahantulot ovat sallittuja.`,
      },
      {
        q: "Kuinka kauan saan oleskella?",
        a: `Sitä ei ratkaise K-ETA vaan kansalaisuutesi viisumivapaus (yleensä ${STAY_RANGE}; Suomen passin osalta virallinen sivusto ilmoittaa ${STAY_FI}). Todellisen oleskeluajan määrää rajatarkastus.`,
      },
      {
        q: "Onko K-ETA viisumi?",
        a: "Ei. Se on ennakkolupa niille, jotka saavat jo saapua maahan ilman viisumia. Ilman viisumivapautta tarvitaan viisumi.",
      },
    ],
  },
  cta: {
    h2: "Tarkista tilanteesi virallisilta sivuilta",
    p: `Ainoastaan ${F.officialHost} ja virallinen sovellus ovat aitoja kanavia. Tämä opas on riippumaton eikä ota vastaan hakemuksia.`,
    button: `Avaa ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Riippumaton opas. Ei yhteyttä Etelä-Korean hallitukseen, maahanmuuttoviranomaiseen tai ${F.officialHost}-sivustoon. Emme ota vastaan hakemuksia: hakemus tehdään ainoastaan virallisten kanavien kautta.`,
  },
  ui: {
    updated: "Päivitetty",
    backToTop: "Alkuun",
    languages: "Kielet",
    articles: "Lisää aiheita",
    readMore: "Lue lisää",
    updatedLabel: "19. joulukuuta 2026",
  },
  pages: [
    {
      slug: "keta-hinta",
      title: "Paljonko K-ETA maksaa – ja onko sinun maksettava?",
      description:
        "Virallinen maksu, onko maksu suoritettava vapautuksen aikana ja miksi jotkin sivustot veloittavat huomattavasti enemmän.",
      blocks: [
        { h2: "Ennen maksua: onko hakemus ylipäätään tarpeen?" },
        {
          p: `Suomen passit on tällä hetkellä vapautettu K-ETA:sta (${EXEMPT_UNTIL} asti). Useimmissa tapauksissa ei siis tarvitse hakea eikä maksaa. Tämä kysymys kannattaa selvittää ensin ja vasta sen jälkeen maksuun liittyvä kysymys.`,
        },
        { h2: "Virallinen maksu, kun hakemus tarvitaan" },
        {
          p: `Jos hakemus tarvitaan, maksu on ${F.fee} (${USD_APPROX}). Se on Korean viranomaiselle maksettava summa. Muita pakollisia kuluja ei ole.`,
        },
        { h2: "Miksi verkossa näkyy korkeampia hintoja" },
        {
          p: `Sivustot, jotka veloittavat huomattavasti enemmän kuin ${F.fee}, ovat yleensä välittäjiä, jotka perivät maksun lomakkeen täyttämisestä. Se ei nopeuta käsittelyä eikä paranna myöntämisen todennäköisyyttä.`,
        },
        {
          ul: [
            `Virallinen sivusto: ${F.officialHost}`,
            "Virallista maksullista pikakäsittelyä ei ole",
            "Vapautettu, joka silti hakee, maksaa maksun; virallisen tiedotteen mukaan etu on, ettei saapumiskorttia tarvita",
          ],
        },
        {
          note: "Kallein virhe ei ole väärän palveluntarjoajan valinta, vaan maksaminen ilman tarvetta. Tarkista ensin, maksa sitten.",
        },
      ],
    },
    {
      slug: "keta-asiakirjat",
      title: "Mitä K-ETA-hakemukseen tarvitaan",
      description: "Tiedot, joita hakemuksessa todella kysytään, ja valokuvaa koskevat vaatimukset.",
      blocks: [
        { h2: "Mitä tarvitset" },
        {
          ul: [
            "Voimassa oleva passi (passin numero ja viimeinen voimassaolopäivä ilmoitetaan)",
            "Digitaalinen kasvokuva (ladataan hakemukseen)",
            "Sähköpostiosoite, jota käytät",
            "Majoitus Koreassa (nimi ja osoite)",
            "Maksuväline (luottokortti)",
          ],
        },
        { h2: "Valokuvaa koskevat vaatimukset" },
        {
          p: "Kuvan on oltava tuore, suoraan edestä otettu, ja taustan on oltava yksivärinen. Virallisten usein kysyttyjen kysymysten mukaan: värikuva, JPG-muodossa, enintään 20 Mt, ilman hattua, huivia tai aurinkolaseja, kasvot suoraan edestä (noin 75 % kuvasta), silmät auki ja katse kameraan. Varminta on käyttää valkoista seinää ja tasaista valoa.",
        },
        { h2: "Jos majoitus ei ole vielä selvillä" },
        {
          p: "Ilmoita suunniteltu majoitus. Myöhempi muutos ei tee jo myönnetystä K-ETA:sta pätemätöntä. Tärkeintä on, ettei kenttää jätetä tyhjäksi eikä siihen kirjoiteta keksittyä osoitetta.",
        },
        {
          note: "Kirjoita nimi täsmälleen kuten passissa. Jos tiedot poikkeavat toisistaan, lentoyhtiön voi olla vaikea löytää lupaa lähtöselvityksessä.",
        },
      ],
    },
    {
      slug: "keta-kasittelyaika",
      title: "Kuinka kauan K-ETA:n käsittely kestää?",
      description:
        "Mitä ”tavallisesti 72 tunnin kuluessa” tarkoittaa käytännössä, mikä viivästyttää käsittelyä ja miksi pikavaihtoehtoa ei ole.",
      blocks: [
        { h2: "Virallinen tieto" },
        {
          p: `Virallisten tietojen mukaan päätös tulee tavallisesti ${DECISION} kuluessa. Kyse on suuntaa antavasta arviosta, ei lupauksesta. Sesonkiaikoina käsittely voi kestää pidempään.`,
        },
        { h2: "Mikä viivästyttää käsittelyä" },
        {
          ul: [
            "Tiedot, jotka eivät vastaa passia",
            "Vaatimuksia täyttämätön valokuva, joka on ladattava uudelleen",
            "Aiempi käännytys rajalla tai sallitun oleskeluajan ylitys",
            "Suuri hakemusmäärä ennen lomakausia",
          ],
        },
        { h2: "Maksullista pikakäsittelyä ei ole" },
        {
          p: "Viranomainen ei tarjoa nopeampaa käsittelyä. Sitä markkinoiva taho nopeuttaa parhaimmillaankin vain omaa lomakkeen täyttöään, mutta ei muuta käsittelyjärjestystä.",
        },
        {
          note: "Älä hae lähtöä edeltävänä päivänä. Oikea hetki hakea on heti, kun matka on varmistunut.",
        },
      ],
    },
    {
      slug: "keta-voimassaolo",
      title: "K-ETA:n voimassaolo ja mitä uusi passi tarkoittaa",
      description:
        "Kuinka kauan myönnettyä K-ETA:ta voi käyttää, miksi uusi passi tekee siitä pätemättömän ja miten voimassaolo eroaa oleskeluajasta.",
      blocks: [
        { h2: "Voimassaoloaika" },
        {
          p: `K-ETA:ta voi käyttää ${F.validYears} vuoden ajan myöntämisestä, ja se sallii useita maahantuloja tänä aikana. Jos passi vanhenee aiemmin, K-ETA päättyy samanaikaisesti passin kanssa.`,
        },
        { h2: "Uusi passi, uusi K-ETA" },
        {
          p: "Lupa on sidottu passin numeroon. Passin uusimisen, katoamisen tai uuden passin myöntämisen jälkeen vanhaa K-ETA:ta ei voi enää käyttää, ja uudella passilla on tehtävä uusi hakemus. Tämä jää helposti huomaamatta.",
        },
        { h2: "Voimassaolo ei ole sama asia kuin oleskeluaika" },
        {
          p: `Nämä sekoitetaan usein keskenään. ${F.validYears} vuotta kertoo, kuinka kauan lupaa voi käyttää, ei sitä, kuinka kauan kullakin maahantulokerralla saa oleskella. Oleskeluaika määräytyy viisumivapauden mukaan ja on yleensä ${STAY_RANGE}.`,
        },
        {
          note: "Todellisuudessa myönnettävien päivien määrästä päättää rajatarkastus saavuttaessa.",
        },
      ],
    },
    {
      slug: "keta-tila",
      title: "K-ETA-hakemuksen tilan tarkistaminen – jos sähköpostia ei tule",
      description:
        "Miten hakemuksen tilan voi tarkistaa ja mihin passin numeroa ei missään tapauksessa pidä syöttää.",
      blocks: [
        { h2: "Päätös ilmoitetaan sähköpostilla" },
        {
          p: "Kun käsittely on valmis, lähetetään ilmoitus. K-ETA on sähköisesti sidottu passiin, eikä sitä tarvitse tulostaa. Kuvakaappaus voi silti olla hyödyllinen.",
        },
        { h2: "Jos sähköpostia ei tule" },
        {
          ul: [
            "Tarkista ensin roskaposti- ja mainoskansiot",
            "Tarkista, ettei ilmoitetussa osoitteessa ole kirjoitusvirheitä",
            `Tarkista tila hakemusnumerolla ${F.officialHost}-sivustolla`,
          ],
        },
        { h2: "Syötä passin numero vain viralliselle sivustolle" },
        {
          p: `Ainoa paikka, johon passin numero syötetään, on ${F.officialHost}. Kolmansia osapuolia, jotka tarjoavat maksullista ”tilan tarkistusta”, ei tarvita, ja ne saavat passitietosi käyttöönsä.`,
        },
        {
          note: "Lähtöselvityksessä lentoyhtiö tarkistaa tilan suoraan Korean järjestelmästä. Tulosteen puuttuminen ei siksi ole haitta.",
        },
      ],
    },
    {
      slug: "keta-kysymykset",
      title: "K-ETA: usein kysytyt kysymykset",
      description: "Lyhyet vastaukset Suomen passilla matkustavien yleisimpiin kysymyksiin.",
      checked: CHECKED,
      blocks: [
        { h2: "Tarvitaanko lupaa nyt vai ei?" },
        {
          p: `Suomi on tällä hetkellä vapautettu K-ETA:sta ${EXEMPT_UNTIL} asti 23. marraskuuta 2026 tiedotetun jatkon perusteella; vapautusta oli jatkettu jo aiemmin. Suomi on mukana Korean tasavallan suurlähetystön julkaisemassa vapautettujen maiden luettelossa; lopullinen vahvistus on ponnahdusikkuna, joka näkyy, kun passi skannataan virallisessa hakemuksessa. Ellei vapautusta jatketa uudelleen, K-ETA vaaditaan ${REQUIRED_FROM} alkaen.`,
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
        { h2: "Mitä tapahtuu, jos haen vapautuksen aikana?" },
        {
          p: "Hakeminen on vapaaehtoista eikä siitä ole haittaa. Maksu on suoritettava, eikä sitä palauteta; virallisen tiedotteen mukaan etu on, ettei saapumiskorttia tarvitse jättää. Jo myönnetyt K-ETA-luvat ovat voimassa voimassaoloaikansa loppuun.",
        },
        { h2: "Onko K-ETA viisumi?" },
        {
          p: "Ei. Se on sähköinen ennakkolupa. Luvasta huolimatta maahantulosta päättää rajatarkastus.",
        },
        { h2: "Kuinka kauan saan oleskella?" },
        {
          p: `Sen määrää viisumivapaus, yleensä ${STAY_RANGE}; Suomen passin osalta virallinen sivusto ilmoittaa ${STAY_FI}. K-ETA itsessään ei määritä tätä aikaa.`,
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Tarvitaanko lupaa vaihdon yhteydessä?" },
        {
          p: "Jos et saavu maahan etkä poistu kauttakulkualueelta, lupaa ei yleensä tarvita. Lentoasemalta poistuva saapuu maahan, ja silloin sovelletaan maahantulon edellytyksiä.",
        },
        { h2: "Saanko tehdä työtä?" },
        {
          p: "Et. Matkailu, vierailut ja lyhyet liikematkat ovat sallittuja, ansiotyö ei.",
        },
      ],
    },
    {
      slug: "tietoa-meista",
      title: "Tietoa meistä ja sivustosta",
      description: "Kuka ylläpitää tätä riippumatonta opasta Etelä-Korean K-ETA:sta.",
      blocks: [
        { h2: "Julkaisija" },
        {
          p: "Tämä on riippumaton opas Etelä-Korean sähköiseen matkustuslupaan (K-ETA). Emme ole viranomainen, eikä meillä ole yhteyttä Etelä-Korean hallitukseen tai maahanmuuttoviranomaiseen. Julkaisija: MediaX Co., Ltd. (Japani). Yhteystiedot: webmaster@mediax.biz",
        },
        { h2: "Mitä emme tee" },
        {
          ul: [
            "Emme ota vastaan hakemuksia.",
            "Emme peri hakemusmaksuja.",
            "Emme anna oikeudellista tai maahanmuuttoon liittyvää neuvontaa.",
          ],
        },
        { h2: "Tietojen paikkansapitävyys" },
        {
          p: "Kaikki tiedot perustuvat virallisiin julkaisuihin ilmoitettuna ajankohtana. Säännöt muuttuvat; virallinen sivusto on aina ratkaiseva. Ilmoitukset virheistä otetaan kiitollisuudella vastaan ja korjataan.",
        },
      ],
    },
    {
      slug: "tietosuoja",
      title: "Tietosuojaseloste",
      description: "Mitä tietoja sivusto käsittelee, miksi ja mitkä oikeudet sinulla on.",
      blocks: [
        { h2: "Yleiskatsaus" },
        {
          p: "Sivusto koostuu staattisista tietosivuista. Sivustolla ei ole rekisteröitymistä eikä myyntiä, eikä se kerää passitietoja. Henkilötietoja käsitellään vain siinä laajuudessa kuin se on teknisesti välttämätöntä.",
        },
        { h2: "Palvelinlokit" },
        {
          p: "Sivusto toimitetaan Cloudflare Pages -palvelun kautta. Käynnin yhteydessä tallentuvat IP-osoite, päivämäärä ja kellonaika, pyydetty osoite sekä selaintiedot vakaan toiminnan varmistamiseksi ja hyökkäyksiltä suojautumiseksi.",
        },
        { h2: "Evästeet ja tilastot" },
        {
          p: "Emme käytä mainosevästeitä emmekä kolmansien osapuolten seurantaskriptejä. Jos kävijämittaus otetaan tulevaisuudessa käyttöön, se kuvataan ensin tässä osiossa.",
        },
        { h2: "Ulkoiset linkit" },
        {
          p: "Sivuilla on linkkejä virallisille sivustoille, joihin sovelletaan niiden omia tietosuojaselosteita.",
        },
        { h2: "Yhteystiedot" },
        { p: "Tietosuojaa koskevat kysymykset: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "kayttoehdot",
      title: "Käyttöehdot",
      description: "Sivuston tietojen käyttöön sovellettavat ehdot.",
      blocks: [
        { h2: "Tarkoitus" },
        {
          p: "Sisältö on yleistä tietoa Etelä-Korean K-ETA:sta. Se ei ole oikeudellista tai maahanmuuttoon liittyvää neuvontaa eikä muodosta toimeksiantosuhdetta.",
        },
        { h2: "Emme käsittele hakemuksia" },
        {
          p: "Emme ole välittäjä emmekä viranomainen. Hakemukset tehdään ainoastaan virallisten kanavien kautta; emme ota vastaan lomakkeita, maksuja tai passitietoja.",
        },
        { h2: "Vastuu" },
        {
          p: "Pyrimme pitämään tiedot ajantasaisina ja oikeina, mutta emme voi taata niiden täydellisyyttä ja virheettömyyttä. Vastaamme tietojen käytöstä aiheutuvista vahingoista vain tahallisuuden tai törkeän huolimattomuuden perusteella.",
        },
        { h2: "Tekijänoikeus" },
        {
          p: "Tekstit ja grafiikka ovat tekijänoikeuden suojaamia. Kokonaisuudessaan kopioiminen ilman lupaa ei ole sallittua; lyhyet lainaukset lähdemaininnan ja linkin kera ovat nimenomaisesti tervetulleita.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "keta-vapautus-2027",
      title: `K-ETA-vapautusta jatkettu ${EXEMPT_UNTIL} asti – tämä suomalaisten matkustajien on hyvä tietää`,
      description:
        "Vapautuksen tausta, sen kesto ja miten toimia, jos matka osuu päättymispäivän tienoille.",
      checked: CHECKED,
      blocks: [
        {
          p: `Etelä-Korea on keskeyttänyt K-ETA-vaatimuksen useiden maiden osalta, myös Suomen. Virallisella 23. marraskuuta 2026 annetulla tiedotteella vapautusta jatkettiin vielä vuodella, 1. tammikuuta 2027 alkaen ${EXEMPT_UNTIL} asti (Korean aikaa). Tänä aikana Suomen passin haltijat voivat nousta koneeseen ilman K-ETA:ta.`,
        },
        {
          source: {
            label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
            url: F.exemptionExtensionNoticeUrl,
          },
        },
        { h2: "Miksi vapautus on olemassa" },
        {
          p: "Se otettiin käyttöön matkailijamäärien kasvattamiseksi, ja sitä on sen jälkeen jatkettu useammin kuin kerran. Kyse on siis väliaikaisesta toimenpiteestä: itse järjestelmää ei ole lakkautettu.",
        },
        { h2: "Suomi on vapautettujen maiden luettelossa" },
        {
          p: "Jatkotiedote koskee tällä hetkellä vapautettuja maita ja alueita, mutta ei luettele niitä. Korean tasavallan suurlähetystö on julkaissut luettelon 22 vapautetusta maasta ja alueesta, ja Suomi on siinä mukana. Usein mainittu luku 67 tarkoittaa niitä viisumivapaita maita ja alueita, joita K-ETA koskee, ei vapautettuja maita. Lopullinen varmistus on edelleen ponnahdusikkuna, joka näkyy k-eta.go.kr-sivustolla, kun passin henkilötietosivu skannataan.",
        },
        {
          source: {
            label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
            url: F.exemptionListUrl,
          },
        },
        { h2: "Ole tarkkana, jos matka osuu päättymispäivän tienoille" },
        {
          ul: [
            `Maahantulo viimeistään ${EXEMPT_UNTIL}: K-ETA:ta ei tällä hetkellä tarvita`,
            `Maahantulo ${REQUIRED_FROM} tai myöhemmin: ellei vapautusta jatketa uudelleen, hakemus vaaditaan jälleen`,
            "Matka päättymispäivän tienoilla: ratkaisevaa on maahantulopäivänä voimassa oleva sääntö, ei varaushetkellä voimassa ollut",
          ],
        },
        {
          note: `Vapautus ja sen päättymispäivä voivat muuttua uudelleen. Älä luota vanhoihin blogikirjoituksiin, vaan tarkista tilanne ${F.officialHost}-sivustolta juuri ennen lähtöä.`,
        },
        { h2: "Jos haluat hakea vapautuksesta huolimatta" },
        {
          p: `Se on mahdollista. Etuna on, ettei saapumiskorttia tarvitse täyttää saavuttaessa; ${F.fee}:n maksu on kuitenkin suoritettava, eikä sitä palauteta. Jo myönnetyt K-ETA-luvat ovat voimassa voimassaoloaikansa loppuun. Hakeminen voi kannattaa, jos haluaa välttää yhden vaiheen lentoasemalla; muuten hakemiseen ei ole syytä.`,
        },
      ],
    },
    {
      slug: "keta-hakeminen",
      title: "Näin haet K-ETA:ta: vaihe vaiheelta ja yleiset virheet",
      description: `Viralliset kanavat, ${F.fee}:n maksu, käsittelyaika ja virheet, jotka todella pysäyttävät hakemuksia.`,
      blocks: [
        {
          p: `Kun hakemus tarvitaan, se tehdään ainoastaan ${F.officialHost}-sivustolla tai virallisessa sovelluksessa. Viranomaismaksu on ${F.fee} (${USD_APPROX}), ja päätös tulee tavallisesti ${DECISION} kuluessa.`,
        },
        { h2: "Mitä kannattaa pitää valmiina" },
        {
          ul: [
            "Voimassa oleva passi",
            "Vaatimukset täyttävä kasvokuva",
            "Majoitus ja matkan arvioidut päivämäärät",
            "Luottokortti verkkomaksua varten",
          ],
        },
        { h2: "Yleiset virheet" },
        {
          ul: [
            "Nimi kirjoitetaan eri tavalla kuin passissa",
            "Valokuva ei täytä vaatimuksia ja hylätään",
            "Välittäjän sivustoa luullaan viralliseksi ja maksetaan palvelumaksu",
            "Hakemus tehdään vasta päivä tai kaksi ennen lähtöä: manuaalisessa käsittelyssä aika käy tiukaksi",
          ],
        },
        {
          note: `Virallinen osoite on ${F.officialHost}. Hakutuloksissa välittäjien mainokset näkyvät usein ylempänä: tarkista osoite ennen kuin syötät henkilötietoja.`,
        },
        { h2: "Myöntämisen jälkeen" },
        {
          p: "Lupa on sähköisesti sidottu passiin, eikä sitä tarvitse tulostaa. Matkusta samalla passilla; passin vaihtamisen jälkeen tarvitaan uusi hakemus.",
        },
      ],
    },
    {
      slug: "oleskelun-kesto-korea",
      title: "Kuinka kauan Etelä-Koreassa saa oleskella – sitä ei ratkaise K-ETA",
      description:
        "Oleskeluaika määräytyy viisumivapauden, ei K-ETA:n mukaan. Näin ne liittyvät toisiinsa ja siksi ero on tärkeä.",
      blocks: [
        {
          p: "Monissa yhteenvedoissa kirjoitetaan ”K-ETA:lla 90 päivää”. Siinä sekoitetaan kaksi eri asiaa. K-ETA on koneeseen nousua varten tarvittava ennakkolupa; oleskeluaika määräytyy kansalaisuutesi viisumivapauden mukaan.",
        },
        { h2: "Ero" },
        {
          ul: [
            `K-ETA:n voimassaolo: ${F.validYears} vuotta, useita maahantuloja`,
            `Sallittu oleskeluaika maahantuloa kohden: viisumivapauden mukaan, yleensä ${STAY_RANGE}; Suomen passin osalta virallinen sivusto ilmoittaa ${STAY_FI}`,
            "Todellisuudessa myönnetty oleskeluaika: rajatarkastus päättää siitä saavuttaessa",
          ],
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Miksi ne on pidettävä erillään" },
        {
          p: "Koska viisumivapaudesta sovitaan ja sitä muutetaan valtioiden välillä. Joka suunnittelee pitkää matkaa sen varaan, että ”joku sai oleskella 90 päivää”, ottaa riskin. Tarkista passiasi koskevat säännöt ennen varaamista.",
        },
        {
          note: "Myönnetty K-ETA ei takaa maahanpääsyä. Saavuttaessa sinulta voidaan silti kysyä paluulipusta, majoituksesta ja matkan tarkoituksesta.",
        },
      ],
    },
  ],
};
