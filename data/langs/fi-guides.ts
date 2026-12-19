import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * Suomenkielinen versio lisäaiheista (rakenne = de-guides.ts, lähde = data/pages.ts enSlugin mukaan).
 * ⚠️ Luvut tulevat F:stä (data/facts.ts). Älä kirjoita niitä suoraan tekstiin.
 * ⚠️ Lukijat = Suomen passi = VAPAUTETTU K-ETA:sta 31. joulukuuta 2027 asti
 *    (virallinen K-ETA-ilmoitus 23. marraskuuta 2026, F.exemptionExtensionNoticeUrl).
 *    Älä muuta tekstiä muotoon ”hae nyt”. Vapautuksen aikana tehty hakemus on vapaaehtoinen
 *    (maksu peritään; ilmoituksen mukainen etu = saapumiskorttia ei tarvitse täyttää).
 *    Suomi on Korean suurlähetystön julkaisemassa vapautettujen maiden luettelossa (F.exemptionListUrl);
 *    lopullinen tarkistus on edelleen ponnahdusikkuna, joka näkyy passin skannauksen yhteydessä k-eta.go.kr-sivustolla.
 */

/** Paikallistetut kirjoitusasut. ⚠️ Arvot vastaavat FACTS-tietoja (älä lisää muita tietoja). */
const EXEMPT_UNTIL = "31. joulukuuta 2027"; // = F.exemptionUntilExtended
const DECISION = "72 tuntia"; // = F.decisionTypical
const USD_APPROX = "noin 7–8 Yhdysvaltain dollaria"; // = F.feeUsdApprox
const STAY_RANGE = "30–90 päivää"; // = F.stayRange
const STAY_FINLAND = "90 päivää"; // = F.stayByCountry.finland
const QUARANTINE_MAX_FINE = "5 miljoonaa wonia (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `tarttuvien eläintautien ehkäisemisestä annetun lain (${F.quarantineLaw})`;

/** Virallisten sivustojen tarkistuspäivä (= NEW_CHECKED englanninkielisillä sivuilla) */
const CHECKED = "15. marraskuuta 2026";
/** Sivut, joilla mainitaan jatketun vapautuksen päättymispäivä */
const CHECKED_EXEMPT = "19. joulukuuta 2026";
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

export const fiGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "mika-on-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    title: "Mikä on K-ETA? Korean matkustuslupa lyhyesti",
    description:
      "K-ETA on Etelä-Korean sähköinen matkustuslupa viisumivapaasti matkustaville: mitä se on, ketä se koskee ja miksi Suomen kansalaiset eivät tarvitse sitä tällä hetkellä.",
    related: ["saapuminen-koreaan", "tarvitsenko-keta", "oleskelun-kesto-korea"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) on verkossa haettava lupa, jonka viisumivapaasti matkustavat tavallisesti hankkivat ennen lentoa Etelä-Koreaan. Sen hinta on ${F.fee} (${USD_APPROX}), ja se on voimassa ${F.validYears} vuotta.`,
      },
      { h2: "Tarkista vapautus ennen hakemista" },
      {
        p: `Tässä kohdassa useimmat oppaat erehtyvät. Etelä-Korea on väliaikaisesti poistanut K-ETA-vaatimuksen useilta mailta ja alueilta ${EXEMPT_UNTIL} asti, ja Suomi on yksi niistä. Jos kansalaisuutesi on vapautettu, et tarvitse K-ETA:ta. Luvan voi silti hakea vapaaehtoisesti – virallinen ilmoitus mainitsee etuna, ettei saapumiskorttia tällöin tarvitse täyttää – mutta silloin maksat hakemusmaksun.`,
      },
      {
        note: `Virallinen ilmoitus vapautuksen jatkamisesta ei luettele vapautettuja maita; luettelon on julkaissut Korean tasavallan suurlähetystö, ja Suomi on siinä mukana. Ratkaiseva tarkistus on silti ponnahdusikkuna, jonka vapautetut matkustajat näkevät skannatessaan passin henkilötietosivun hakemuksessa ${F.officialHost}-sivustolla. Tarkista passisi tällä tavoin ennen kuin teet mitään muuta.`,
      },
      { h2: "Se ei ole viisumi" },
      {
        p: "K-ETA ei anna oikeutta maahantuloon. Se vahvistaa, että saat nousta koneeseen. Saapuessasi maahantulosta päättää edelleen rajaviranomainen, joka voi myös evätä sen.",
      },
      { h2: "Se ei ratkaise, kuinka kauan saat oleskella" },
      {
        p: `Oleskelun enimmäiskesto määräytyy Korean ja kotimaasi välisen viisumivapaussopimuksen mukaan – tavallisesti ${STAY_RANGE}; Suomen passille virallinen sivusto ilmoittaa ${STAY_FINLAND}. Kaksi samalla lennolla samalla K-ETA:lla matkustavaa voi saada eripituisen sallitun oleskelun.`,
      },
      { source: { label: "K-ETA — Eligible countries and allowed period of stay", url: F.stayByCountryUrl } },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "tarvitsenko-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    title: "Tarvitsenko K-ETA:n? Näin tarkistat, oletko vapautettu",
    description:
      "Monet maat, myös Suomi, on vapautettu K-ETA:sta väliaikaisesti 31. joulukuuta 2027 asti. Näin tarkistat passisi ja mitä koskee niitä, joita vapautus ei koske.",
    related: ["saapumiskortti-ja-e-portit", "matkustaminen-lasten-kanssa", "keta-vapautus-2027"],
    blocks: [
      {
        p: `Ennen kuin maksat mitään, yksi kysymys on selvitettävä: onko passisi tällä hetkellä vapautettu? Vapautus on voimassa ${EXEMPT_UNTIL} asti, ja se riippuu kansalaisuudesta – ei asuinmaasta eikä lentoyhtiöstä. Suomen passi on tällä hetkellä vapautettu: 1. tammikuuta 2028 alkaen K-ETA:n odotetaan jälleen olevan pakollinen, ellei vapautusta jatketa uudelleen.`,
      },
      { h2: "Näin tarkistat asian" },
      {
        ul: [
          `Aloita hakemus virallisella sivustolla (${F.officialHost}) tai K-ETA-sovelluksessa. Virallisen ilmoituksen mukaan vapautetuille matkustajille näytetään ponnahdusikkuna, kun he skannaavat passin henkilötietosivun.`,
          "Ratkaisevaa on se passi, jolla todella matkustat – ei mahdollinen toinen kansalaisuus.",
          "Vapautetun ei tarvitse hakea eikä maksaa mitään. Hakemuksen voi silti tehdä, jotta saapumiskorttia ei tarvitse täyttää; tällöin maksu peritään.",
          "Jos vapautus ei koske sinua, hakemus on tehtävä loppuun ennen lähtöä.",
        ],
      },
      { h2: "Vapautettujen maiden luettelo" },
      {
        p: "Vapautusta on jatkettu ja muutettu useammin kuin kerran, ja eri tiedotusvälineet ilmoittavat maiden määrän eri tavoin. Vapautuksen jatkamista koskeva ilmoitus 23. marraskuuta 2026 ei luettele maita: se koskee maita, jotka ovat tällä hetkellä vapautettuja. Luettelon on julkaissut Korean tasavallan suurlähetystö, ja Suomi on siinä mukana. Joissakin artikkeleissa esiintyvä luku 67 on virallisten usein kysyttyjen kysymysten mukaan niiden viisumivapaiden maiden ja alueiden määrä, joita K-ETA koskee, eikä vapautettujen maiden määrä. Oppaaseen kopioitu luettelo voi vanhentua kenenkään huomaamatta: lopullinen tarkistus on virallisen hakemuksen ponnahdusikkuna.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "Vapautus ei tarkoita, ettei mitään tarvitse valmistella" },
      {
        p: "Myös ilman K-ETA:ta tarvitset matkaa varten voimassa olevan passin, jatko- tai paluulipun sekä osoitteen Koreassa saapumiskorttia varten. Joitakin matkustajia pyydetään lisäksi täyttämään maahantuloilmoitus.",
      },
      {
        note: "K-ETA ei koske viisumilla matkustavia (työ, opiskelu, pidempi oleskelu). Se on olemassa vain viisumivapaata maahantuloa varten.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "passi-ja-tiedot",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "K-ETA on sidottu passiin",
    description:
      "K-ETA on sidottu siihen passiin, jolla hakemus tehtiin. Uusi passi päättää sen voimassaolon ennenaikaisesti, ja virheelliset tiedot pysäyttävät sinut lähtöselvityksessä.",
    related: ["saapuminen-koreaan", "saapumiskortti-ja-e-portit", "yleiset-virheet"],
    blocks: [
      {
        p: `K-ETA on voimassa ${F.validYears} vuotta, mutta siihen liittyy ehto, joka jää monelta huomaamatta: se on sidottu siihen passiin, jolla hakemus tehtiin. Jos passi vaihtuu, lupaa ei voi enää käyttää, vaikka ${F.validYears} vuotta ei olisi vielä kulunut.`,
      },
      { h2: "Milloin tarvitaan uusi hakemus" },
      {
        ul: [
          "Passi on uusittu tai vaihdettu",
          "Passi on myönnetty uudelleen katoamisen tai vahingoittumisen vuoksi",
          "Matkustat toisen kansalaisuuden passilla",
        ],
      },
      { h2: "Täytä tiedot täsmälleen passiin painetussa muodossa" },
      {
        ul: [
          "Nimi koneluettavan vyöhykkeen mukaisesti, ei siinä muodossa kuin tavallisesti kirjoitat sen",
          "Passin numero merkki merkiltä – 0 ja O, 1 ja I",
          "Passiin merkitty kansalaisuus, ei asuinmaa",
          "Vaatimukset täyttävä valokuva",
        ],
      },
      { h2: "Vain yksi virallinen kanava" },
      {
        p: `Hakemus tehdään ainoastaan ${F.officialHost}-sivustolla. Maksu on ${F.fee}. Sivustot, jotka perivät enemmän, ovat kolmansia osapuolia, jotka lisäävät hintaan oman palkkionsa – ja passinumeron luovuttaminen muualle on riski, jota sinun ei tarvitse ottaa.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Tarkista ennen jokaista hakemusta, onko kansalaisuutesi tällä hetkellä vapautettu: Suomen passia koskeva vapautus on voimassa ${EXEMPT_UNTIL} asti. Vapautuksen aikana tehty hakemus on vapaaehtoinen: maksu peritään eikä sitä palauteta, ja virallisen ilmoituksen mukainen etu on, ettei saapumiskorttia tarvitse täyttää.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-vapautettu-mita-tehda",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    title: `Vapautettu K-ETA:sta ${EXEMPT_UNTIL} asti: mitä se tarkoittaa`,
    description:
      "Monet kansalaisuudet, myös Suomen, eivät tällä hetkellä tarvitse K-ETA:ta. Hakemus on vapaaehtoinen ja maksullinen. Nämä asiat ovat silti voimassa.",
    related: ["saapuminen-koreaan", "saapumiskortti-ja-e-portit", "keta-vapautus-2027"],
    blocks: [
      {
        p: `Suuri joukko maita on väliaikaisesti vapautettu K-ETA-vaatimuksesta ${EXEMPT_UNTIL} asti, ja Suomi on yksi niistä. Jos kansalaisuutesi on vapautettu, sinun ei tarvitse hakea lupaa. Voit kuitenkin hakea sitä: virallisen ilmoituksen mukaan vapautetut matkustajat, jotka haluavat hyödyntää K-ETA:n etuja – esimerkiksi sen, ettei saapumiskorttia tarvitse täyttää – voivat hakea lupaa; tällöin he maksavat hakemusmaksun.`,
      },
      { h2: "Tarkista ensin, maksa vasta sitten" },
      {
        p: "Vapautuksen jatkamista koskeva virallinen ilmoitus 23. marraskuuta 2026 ei luettele vapautettuja maita ja alueita: jatko koskee niitä, jotka ovat tällä hetkellä vapautettuja, ja vapautetuille matkustajille näytetään ponnahdusikkuna, kun he skannaavat passin henkilötietosivun hakemuksessa. Luettelon on julkaissut Korean tasavallan suurlähetystö, ja Suomi on siinä mukana. Tiedotusvälineet ovat ilmoittaneet vapautettujen maiden määrän eri tavoin. Joissakin artikkeleissa esiintyvä luku 67 on virallisten usein kysyttyjen kysymysten mukaan niiden viisumivapaiden maiden ja alueiden määrä, joita K-ETA koskee – ei vapautettujen maiden määrä. Älä luota artikkelissa mainittuun lukuun, vaan tarkista passisi virallisessa hakemuksessa.",
      },
      { h2: "Jos olet vapautettu ja haet silti" },
      {
        ul: [
          `Maksat ${F.fee} asiasta, jota ei tarvita`,
          "Maksua ei palauteta",
          "Virallisen ilmoituksen mukainen etu: saapumiskorttia ei tarvitse täyttää",
          "Jo myönnetty K-ETA on voimassa voimassaolonsa loppuun asti",
        ],
      },
      { h2: "Nämä ovat voimassa myös vapautuksen aikana" },
      {
        ul: [
          `Oleskelun kesto, jonka kotimaasi viisumivapaussopimus sallii (Suomen passilla ${STAY_FINLAND})`,
          "Karanteenitarkastukseen tehtävä ilmoitus ja siihen liittyvät seuraamukset",
          "Tullittomat määrät",
          "Rajaviranomaisen tarkastus saapuessa",
        ],
      },
      {
        p: "Vapautus säästää siis yhden vaiheen ennen lähtöä. Se ei muuta mitään siitä, mitä tapahtuu laskeutumisen jälkeen.",
      },
      { h2: "Kun vapautus päättyy" },
      {
        p: `Vapautus on tällä hetkellä voimassa ${EXEMPT_UNTIL} asti. Ellei sitä jatketa uudelleen, näiden maiden matkustajat tarvitsevat K-ETA:n jälleen 1. tammikuuta 2028 alkaen. Tarkista virallinen portaali juuri ennen matkaa sen sijaan, että olettaisit tilanteen olevan sama kuin edellisellä matkallasi.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_FAQ },
      {
        note: "Eniten rahaa K-ETA:n yhteydessä menetetään yleensä ei hakemusmaksuun, vaan siihen, että välittäjäsivustolle maksetaan hakemuksesta, jota ei olisi edes tarvittu.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "vapautuksen-paattyminen",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    title: `Mitä tapahtuu, kun vapautus päättyy ${EXEMPT_UNTIL}?`,
    description: `Monet kansalaisuudet, myös Suomen, on vapautettu K-ETA:sta ${EXEMPT_UNTIL} asti. Mitä tämä tarkoittaa tuon päivämäärän tienoille ajoittuvien matkojen kannalta.`,
    related: ["keta-uutiset", "keta-vapautettu-mita-tehda", "keta-vapautus-2027"],
    blocks: [
      {
        p: `Nykyinen vapautus on väliaikainen: 23. marraskuuta 2026 annetulla ilmoituksella sitä jatkettiin vielä yhdellä vuodella, ja ilmoitettu päättymispäivä on ${EXEMPT_UNTIL}. Suomi on vapautettujen maiden joukossa. Jos matkasi ajoittuu lähelle tätä päivämäärää, suunnittele sen varaan, että vaatimus palaa voimaan 1. tammikuuta 2028 alkaen, älä sen varaan, että vapautusta jatketaan jälleen.`,
      },
      { h2: "Mikä päivämäärä ratkaisee" },
      {
        p: "Ratkaisevaa on Koreaan saapumisen päivä – ei varauspäivä eikä Suomesta lähtemisen päivä. Lento, joka laskeutuu vapautuksen päätyttyä, edellyttää lupaa, vaikka se olisi lähtenyt ennen sitä.",
      },
      { h2: "Jos matka ulottuu päättymispäivän yli" },
      {
        ul: [
          `Jos saapumispäivä on lähellä päättymispäivää, hae lupa joka tapauksessa. K-ETA on voimassa ${F.validYears} vuotta, joten tarpeeton hakemus ei ole menetys. Jos saavut hyvissä ajoin ennen päättymispäivää, Suomen passilla lupaa ei tarvita.`,
          "Älä oleta, että lentoyhtiö ilmoittaa sinulle. Tarkistus tehdään lähtöpäivänä – liian myöhään minkään korjaamiseen.",
          "Tarkista virallinen portaali juuri ennen matkaa: jatkoista ja muutoksista ilmoitetaan siellä ensimmäisenä.",
        ],
      },
      {
        note: "Vapautusta on muutettu useita kertoja. Jatkamista koskeva ilmoitus ei luettele maita; Korean tasavallan suurlähetystön julkaisemassa luettelossa Suomi on mukana, mutta ratkaiseva tarkistus on ponnahdusikkuna, joka näkyy, kun passin henkilötietosivu skannataan virallisessa hakemuksessa. Pidä jokaista muualta lukemaasi luetteloa – myös tämän kaltaisia yhteenvetoja – viittauksena viralliseen sivuun, älä sen korvikkeena.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "yleiset-virheet",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Yleiset virheet K-ETA-hakemuksessa – ja mitä viralliset usein kysytyt kysymykset sanovat",
    description:
      "Ei korjauksia lähettämisen jälkeen, uusi passi tarkoittaa uutta K-ETA:ta, muuttuneet matkatiedot on päivitettävä: virheet, joista viralliset K-ETA-sivut varoittavat.",
    related: ["keta-hakeminen", "keta-voimassaolo", "keta-hylatty", "keta-asiakirjat"],
    blocks: [
      {
        p: "Virallinen K-ETA-sivusto ei julkaise luetteloa yleisimmistä virheistä, eikä K-ETA Center kerro hakijoille hylkäyksen tarkkaa syytä, koska perusteet ovat salassa pidettäviä. Sivusto julkaisee kuitenkin kattavat usein kysytyt kysymykset ja joukon ilmoituksia. Jokaisesta alla olevasta kohdasta nämä viralliset sivut varoittavat nimenomaisesti.",
      },
      {
        note: `Suomen passilla K-ETA:ta ei tarvita ${EXEMPT_UNTIL} asti. Tämä sivu on tarkoitettu niille, jotka hakevat lupaa vapaaehtoisesti (esimerkiksi välttääkseen saapumiskortin) tai suunnittelevat matkaa 1. tammikuuta 2028 alkaen, jos vapautusta ei jatketa.`,
      },
      { h2: "1. Oletetaan, että tietoja voi korjata lähettämisen jälkeen" },
      {
        p: "Ennen lähettämistä kaikki tiedot voi korjata. Sen jälkeen se ei ole mahdollista. Virallisten usein kysyttyjen kysymysten mukaan passitietoja (henkilötietoja) ei voi muuttaa lähettämisen jälkeen lopputuloksesta riippumatta; on tehtävä uusi hakemus oikeilla tiedoilla. Jo maksettua maksua ei palauteta lopputuloksesta riippumatta.",
      },
      { h2: "2. Uskotaan, että virheellisin tiedoin myönnetty lupa on pätevä" },
      {
        p: "Jos myönnetyn K-ETA:n tiedot eivät vastaa passia – passin numero, kansalaisuus, syntymäaika jne. – et ehkä pääse Koreaan lähtevään lentokoneeseen tai alukseen, tai sinulta voidaan evätä maahantulo. Virallinen suositus: tarkista ennen maksamista, että kaikki on oikein.",
      },
      { h2: "3. Nimi kirjoitetaan niin kuin sen tavallisesti kirjoittaa" },
      {
        ul: [
          "Nimi on annettava latinalaisin (englantilaisin) kirjaimin; erikoismerkkejä, kuten yhdysmerkkiä (-), ei voi syöttää",
          "Usein kysyttyjen kysymysten mukaan käytetään passin henkilötietosivun alaosassa olevan koneluettavan vyöhykkeen (MRZ) ensimmäistä riviä",
          "Jos passissa ei erotella sukunimeä ja etunimeä, koko nimen voi antaa täsmälleen MRZ:n mukaisesti",
          "Jos passissa on ilmoitettu vain syntymävuosi (esimerkiksi 1999-XX-XX), syötetään 1999-00-00",
        ],
      },
      { h2: "4. Matkustetaan eri passilla" },
      {
        p: "Tarkastuskortissa mainitun passin, passin, jolla saavut Koreaan, ja K-ETA-lupaan merkityn passin on oltava sama. Jos saat uuden passin – nimenmuutoksen, katoamisen tai uusimisen vuoksi – tarvitaan uusi hakemus, vaikka vanhalle passille olisi ollut lupa. Uusi hakemus tarvitaan myös, jos kansalaisuus, nimi, sukupuoli, syntymäaika, passin numero, passin voimassaolon päättymispäivä, tartuntatauteja koskevat tiedot tai rikostaustatiedot muuttuvat. Ammatin vaihtuminen ei edellytä uutta hakemusta.",
      },
      { h2: "5. Matkatietoja ei päivitetä" },
      {
        p: "Jos maahantulon tarkoitus, oleskeluosoite, yhteystiedot, suunniteltu saapumis- tai lähtöpäivä tai matkaseura muuttuu luvan myöntämisen jälkeen, tiedot on virallisten ohjeiden mukaan päivitettävä K-ETA-sivuston [Update Travel Information] -sivulla. Muussa tapauksessa sinulta voidaan evätä maahantulo tai voit kohdata muita haittoja.",
      },
      { h2: "6. Haetaan liian myöhään" },
      {
        ul: [
          "Hakemus, joka tehdään vasta koneeseen nousun jälkeen tai kun olet jo Koreassa, voi johtaa K-ETA:n hylkäämiseen tai maahantulon rajoituksiin",
          "Eräässä K-ETA-ilmoituksessa suositellaan hakemaan 1–2 kuukautta ennen suunniteltua maahantulopäivää",
          `Käsittely kestää tavallisesti enintään ${DECISION}, ja se voi kestää pidempään, jos hakemuksia saapuu paljon`,
          "Hakemukset käsitellään saapumisjärjestyksessä – pikamenettelyä ei ole",
          "Luonnokseksi tallennettu hakemuslomake poistetaan automaattisesti, jos sitä ei avata uudelleen 7 päivän kuluessa",
        ],
      },
      { h2: "7. Haetaan uudelleen useita kertoja hylkäyksen jälkeen" },
      {
        p: "Joka tekee vähintään 3 hakemusta 6 kuukauden aikana, voi tehdä uuden hakemuksen vasta 6 kuukauden kuluttua siitä päivästä, jona ensimmäisen hakemuksen lopputulos ilmoitettiin. Tämä ei koske uutta hakemusta, joka tehdään sen vuoksi, että henkilötiedot – passin numero, nimi, syntymäaika, sukupuoli, kansalaisuus, valokuva jne. – oli annettu virheellisesti. Jos sinun on matkustettava rajoitusaikana, virallinen ilmoitus ohjaa hakemaan viisumia Korean suurlähetystöstä tai konsulaatista.",
      },
      { h2: "8. Vaatimuksia täyttämätön valokuva" },
      {
        ul: [
          "Värikuva, JPG-muodossa, enintään 20 Mt",
          "Ei asusteita, kuten hattua, huivia tai aurinkolaseja",
          "Koko kasvot suoraan edestä, noin 75 % kuvasta, silmät auki ja katse suoraan kameraan",
          "Uskonnollinen asu on sallittu, mutta kasvojen on näyttävä selvästi otsasta leukaan",
        ],
      },
      { h2: "9. Sähköpostiosoite, johon päätös ei ehkä tule perille" },
      {
        p: "Eräässä K-ETA-ilmoituksessa kerrotaan Gmail-käyttäjien sähköpostin vastaanoton viiveistä ja pyydetään käyttämään toista osoitetta. Lisäksi mainitaan, että myös yhdysvaltalaisissa palveluissa, kuten outlook.com ja hotmail.com, voi esiintyä samanlaisia viiveitä.",
      },
      { h2: "10. Maksu, joka ei mene läpi" },
      {
        p: "Jos näyttöön tulee 3DS-virhe (kortinhaltijan tunnistautuminen), usein kysyttyjen kysymysten mukaan on otettava yhteyttä kortin myöntäjään. Maksusivulla todetaan, että maksu voi epäonnistua, jos kortin käyttö ulkomaisiin maksuihin on estetty.",
      },
      { h2: "11. Uskotaan, että asuinmaa ratkaisee kelpoisuuden" },
      {
        p: "Ratkaisevaa on passin henkilötietosivulle merkitty kansalaisuus. Asuinmaalla, lähtöpaikalla, kolmannen maan viisumilla ja rokotustilanteella ei ole merkitystä.",
      },
      { h2: "Kaksi asiaa, jotka eivät ole muotovirheitä" },
      {
        ul: [
          "Väärät tiedot: väärin tiedoin tehty hakemus voidaan hylätä tai lupa peruuttaa milloin tahansa, myös myöntämisen jälkeen, ja voit joutua seuraamusten tai maahantulon rajoitusten kohteeksi",
          "K-ETA:n käyttäminen työntekoon tai opiskeluun: työskentely, opiskelu ja muu ansiotoiminta edellyttävät Korean suurlähetystön tai konsulaatin myöntämää viisumia",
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
      { q: "Voinko korjata K-ETA:ni hakemuksen lähettämisen jälkeen?", a: "Et. Tietoja voi korjata vain ennen lähettämistä. Jos passitiedot ovat virheellisiä, on virallisten usein kysyttyjen kysymysten mukaan tehtävä uusi hakemus oikeilla tiedoilla." },
      { q: "Tarvitsenko uuden K-ETA:n, jos vaihdan työpaikkaa?", a: "Et. Virallisten usein kysyttyjen kysymysten mukaan ammatin vaihtuminen ei edellytä uutta hakemusta. Uusi passi, uusi nimi tai eri kansalaisuus sen sijaan edellyttää." },
      { q: "Miksi K-ETA-hakemukseni hylättiin?", a: "K-ETA Center ei kerro tarkkaa syytä, koska perusteet ovat salassa pidettäviä. Jos haluat matkustaa Koreaan, usein kysytyt kysymykset ohjaavat hakemaan viisumia Korean suurlähetystöstä tai konsulaatista." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "virallinen-keta-sovellus",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Virallinen K-ETA-sovellus: mistä sen voi ladata ja mitä sillä voi tehdä",
    description:
      "Hakemus tehdään ainoastaan k-eta.go.kr-sivustolla tai Korean oikeusministeriön virallisessa K-ETA-sovelluksessa. Mitä sovelluksella voi tehdä – ja mitä se ei muuta.",
    related: ["virallinen-keta-sivusto", "keta-hakeminen", "keta-tila", "yleiset-virheet"],
    blocks: [
      {
        p: "Virallisen K-ETA-sivuston mukaan hakemuksen voi tehdä vain osoitteessa www.k-eta.go.kr tai K-ETA-mobiilisovelluksessa. Sovellus on toinen pääsy samaan järjestelmään, ei erillinen palvelu.",
      },
      {
        note: `Suomen passilla K-ETA:ta ei tarvita ${EXEMPT_UNTIL} asti. Jos kuitenkin aloitat hakemuksen, virallisen ilmoituksen mukaan ponnahdusikkuna kertoo vapautuksesta, kun skannaat passin henkilötietosivun. Vapaaehtoinen hakemus on edelleen mahdollinen; tällöin maksu peritään.`,
      },
      { h2: "Mistä sovelluksen voi ladata" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Hae nimellä ”K-ETA”",
          "Google Playssa kehittäjäksi on merkitty 법무부 (oikeusministeriö), App Storessa julkaisija on Ministry of Justice",
          "Kaupan kuvauksessa sovellus esitellään Korean tasavallan hallituksen virallisena sovelluksena, ja viralliseksi sivustoksi mainitaan www.k-eta.go.kr",
          `Lataus on maksuton. K-ETA-maksu, ${F.fee} henkilöltä, maksetaan hakemuksen yhteydessä`,
        ],
      },
      {
        note: "Tarkista julkaisijan nimi ennen asentamista. Virallisen sovelluksen julkaisee Korean oikeusministeriö.",
      },
      { h2: "Mitä sovellus helpottaa" },
      {
        p: "Sivustolla kasvokuva ja kuva passin henkilötietosivusta on ladattava erikseen JPG-muodossa, kooltaan alle 20 Mt. Virallisten usein kysyttyjen kysymysten mukaan sovellus mukauttaa tiedoston mitat ja koon automaattisesti.",
      },
      { h2: "Mitä muuta sovelluksella voi tehdä" },
      {
        ul: [
          "Nähdä päätöksen kohdassa [K-ETA Application Results]",
          "Muuttaa matkatietoja kohdassa [Update Travel Information] välilehdellä [Application Results]",
          "Tarkistaa hakemuksen tilan – usein kysyttyjen kysymysten mukaan sivustolla tai sovelluksessa",
        ],
      },
      { h2: "Jos jokin ei toimi" },
      {
        ul: [
          "Maksuvirhe tietokoneen selaimessa: eräässä virallisessa ilmoituksessa suositellaan yrittämään uudelleen K-ETA-sovelluksella tai mobiilisivustolla mobiililaitteessa",
          "Virhe sovelluksessa: virallisen ilmoituksen mukaan K-ETA-sovellus on poistettava ja asennettava uudelleen",
          "3DS-virhe (kortinhaltijan tunnistautuminen): usein kysyttyjen kysymysten mukaan on otettava yhteyttä kortin myöntäjään",
        ],
      },
      { h2: "Mitä sovellus ei muuta" },
      {
        ul: [
          `Hakemusmaksu on ${F.fee} henkilöltä (${USD_APPROX}); verkkomaksusta voidaan periä lisämaksu, tavallisesti noin 3 %. Viralliset sivut eivät ilmoita sovellukselle eri hintaa`,
          `Käsittely kestää tavallisesti enintään ${DECISION}, eikä mihinkään hakemukseen ole pikamenettelyä`,
          `Myönnetty K-ETA on voimassa ${F.validYears} vuotta – riippumatta siitä, missä kanavassa hakemus tehtiin`,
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
      { q: "Onko K-ETA-sovellus maksuton?", a: `Lataus on maksuton. K-ETA:n hakemusmaksu, ${F.fee} henkilöltä, maksetaan hakemusta tehtäessä.` },
      { q: "Onko sovelluksella nopeampaa kuin sivustolla?", a: "Virallisilla sivuilla ei mainita tästä mitään. Hakemukset käsitellään saapumisjärjestyksessä, eikä pikamenettelyä ole." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "virallinen-keta-sivusto",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Virallinen K-ETA-sivusto – ja miten sen tunnistaa",
    description: `Hae ainoastaan osoitteessa www.k-eta.go.kr tai virallisessa K-ETA-sovelluksessa. Korea ei ole valtuuttanut yhtään välittäjää. Maksu: ${F.fee} henkilöltä.`,
    related: ["virallinen-keta-sovellus", "keta-hinta", "keta-hakeminen", "saapumiskortti-ja-e-portit"],
    blocks: [
      {
        p: "Hakemukselle on kaksi virallista kanavaa: sivusto www.k-eta.go.kr ja K-ETA-mobiilisovellus. Virallinen sivusto varoittaa samannäköisistä välittäjistä ja tietojenkalastelusivustoista, jotka perivät korkeita maksuja K-ETA-hakemuksen tai pikakäsittelyn varjolla.",
      },
      { h2: "Valtuutettuja välittäjiä ei ole" },
      {
        p: "Erään K-ETA-ilmoituksen mukaan Korean tasavallan hallitus ei ole antanut K-ETA-hakemuspalvelua minkään välittäjän hoidettavaksi, ja korkeampaa maksua periviä epävirallisia sivustoja on havaittu. Korea Immigration Service toisti varoituksen elokuussa 2025: yhtään välittäjää ei ole valtuutettu, ja hakemukset on tehtävä virallisella sivustolla tai K-ETA-sovelluksessa.",
      },
      { h2: "Mitä virallinen sivusto veloittaa" },
      {
        ul: [
          `${F.fee} henkilöltä (${USD_APPROX})`,
          "Verkkomaksusta voidaan periä lisämaksu – tavallisesti noin 3 %",
          "Kun maksu on suoritettu, sitä ei palauteta lopputuloksesta riippumatta",
          "Hyväksytyt kortit: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay ja Alipay+",
          "Hakemuksista, jotka on tehty 3. heinäkuuta 2023 kello 9.00 (Korean aikaa) jälkeen, kuitti lähetetään automaattisesti hakijan sähköpostiosoitteeseen",
        ],
      },
      { h2: "Kuinka kauan käsittely kestää" },
      {
        p: `Virallisen sivuston mukaan käsittely kestää tavallisesti enintään ${DECISION}, ja se voi kestää pidempään, jos hakemuksia saapuu odottamattoman paljon. Hakemukset käsitellään saapumisjärjestyksessä; pikamenettelyä ei ole.`,
      },
      { h2: "Kuka sivustoa ylläpitää ja miten siihen saa yhteyden" },
      {
        ul: [
          "Sivustoa ylläpitää Korean tasavallan oikeusministeriön Korea Electronic Travel Authorization (K-ETA) Center",
          "K-ETA Center ei pääsääntöisesti palvele puhelimitse eikä asiointikäynneillä. Kysymykset lähetetään [Ask Us] -toiminnon kautta korean, englannin, thain tai venäjän kielellä",
          "Hakulomake ja tärkeimmät ilmoitukset ovat saatavilla 10 kielellä, mutta hakemuksen kenttiin voi kirjoittaa vain englanniksi",
          "Sivustolla rekisteröitymätön käyttäjä voi sisällyttää yhteen hakemukseen enintään 9 muuta henkilöä, rekisteröitynyt enintään 1 000",
        ],
      },
      { h2: "e-Arrival cardilla on oma virallinen sivustonsa" },
      {
        p: "Korea Immigration Service varoittaa vääristä e-Arrival card -sivustoista. Ainoa virallinen sivusto on www.e-arrivalcard.go.kr; mikään sivusto, joka pyytää tähän tarkoitukseen maksutietoja, ei ole virallinen palvelu. Suomen passilla matkustavalle tämä on tällä hetkellä tärkein osoite: niin kauan kuin olet vapautettu K-ETA:sta etkä ole hakenut sitä, täytät saapumiskortin – verkossa tällä sivustolla tai paperilla.",
      },
      {
        note: `Tämä opas on riippumaton eikä ole virallinen sivusto. Emme ota vastaan hakemuksia emmekä maksuja. Hae ainoastaan ${F.officialHost}-sivustolla tai K-ETA-sovelluksessa.`,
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
      { q: "Onko olemassa virallisesti valtuutettua K-ETA-välittäjää?", a: "Ei ole. Korean hallitus ilmoittaa, ettei se ole valtuuttanut yhtään välittäjää K-ETA-hakemuksia varten." },
      { q: "Voinko soittaa K-ETA Centeriin?", a: "K-ETA Center ei pääsääntöisesti palvele puhelimitse eikä asiointikäynneillä. Käytä virallisen sivuston [Ask Us] -toimintoa." },
    ],
  },

  /* ── news ── */
  {
    slug: "keta-uutiset",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPT,
    title: `K-ETA-uutiset: vapautusta jatkettu ${EXEMPT_UNTIL} asti ja aiemmat muutokset`,
    description: `23. marraskuuta 2026 väliaikaista K-ETA-vapautusta jatkettiin ${EXEMPT_UNTIL} asti. Viralliset muutokset vuodesta 2021 alkaen.`,
    related: ["keta-vapautus-2027", "keta-kysymykset", "saapumiskortti-ja-e-portit"],
    blocks: [
      {
        p: "Tälle sivulle on koottu K-ETA:a koskevat muutokset, jotka on julkaistu Korean hallituksen virallisilla sivustoilla, kukin virallisella sivulla ilmoitetulla päivämäärällä. Päivitämme sivua, kun tarkistamme nämä sivut; viimeisimmän tarkistuksen päivämäärä on ilmoitettu sivun yläosassa.",
      },
      { h2: `23. marraskuuta 2026 – vapautusta jatkettu ${EXEMPT_UNTIL} asti` },
      {
        ul: [
          `Väliaikaista vapautusta on jatkettu vielä yhdellä vuodella. Jatkokausi kestää 1. tammikuuta 2027 – ${EXEMPT_UNTIL} (Korean aikaa)`,
          "Jatko koskee maita ja alueita, jotka ovat tällä hetkellä vapautettuja. Ilmoitus ei luettele niitä; vapautetuille matkustajille näytetään ponnahdusikkuna, kun he skannaavat passin henkilötietosivun hakemuksessa",
          "Vapautetut matkustajat, jotka haluavat hyödyntää K-ETA:n etuja, kuten sitä, ettei saapumiskorttia tarvitse täyttää, voivat silti hakea lupaa; tällöin he maksavat hakemusmaksun",
          "Jo myönnettyä K-ETA:ta voi käyttää sen voimassaolon loppuun asti. Maksettua maksua ei palauteta",
        ],
      },
      {
        note: `Suomen passilla matkustavalle tämä tarkoittaa: ${EXEMPT_UNTIL} asti K-ETA:ta ei tarvita. Suomi on Korean tasavallan suurlähetystön julkaisemassa vapautettujen maiden luettelossa.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23. joulukuuta 2025 – vapautusta jatkettu koko vuodeksi 2026" },
      {
        ul: [
          "Oikeusministeriö oli matkailun tukemiseksi jatkanut väliaikaista vapautusta yhdellä vuodella, 1. tammikuuta 2026 alkaen saman vuoden loppuun (Korean aikaa)",
          "Myöskään tuo ilmoitus ei luetellut vapautettuja maita, vaan viittasi hakemuksen ponnahdusikkunaan",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `${EXEMPT_UNTIL} jälkeen` },
      {
        p: "Ellei vapautusta jatketa uudelleen, K-ETA:n odotetaan olevan pakollinen myös Suomen passille 1. tammikuuta 2028 alkaen. Uudesta jatkosta ei ollut ilmoitettu viimeisimmän tarkistuksemme aikaan. Jos matkustat 1. tammikuuta 2028 tai sen jälkeen, tarkista K-ETA-ilmoitukset juuri ennen lähtöä.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Aiemmat muutokset" },
      {
        ul: [
          "1. syyskuuta 2021 – K-ETA otetaan käyttöön",
          "1. syyskuuta 2022 – niiden 112 maan matkustajien, joita K-ETA tuolloin koski, on hankittava se ennen nousemista ulkomailta Jejuun lähtevään lentokoneeseen tai alukseen",
          "9. tammikuuta 2023 – diplomaatti- ja virkapassin haltijat vapautetaan K-ETA:sta",
          `3. heinäkuuta 2023 – vapautetaan viisumivapaat matkustajat, jotka ovat ${F.ketaChildMaxAge}-vuotiaita tai nuorempia ja ${F.ketaSeniorMinAge}-vuotiaita tai vanhempia, ja voimassaoloaika pidennetään 2 vuodesta ${F.validYears} vuoteen. Tuona päivänä kello 9.00 (Korean aikaa) alkaen tehdyistä hakemuksista kuitti lähetetään automaattisesti sähköpostitse`,
          "18. maaliskuuta 2024 – lisätään maahantulon tarkoitus ”Tour (Incentive Travel)” vähintään 10 hengen yrityksen kustantamille matkoille ja kokouksille",
          "31. elokuuta 2025 – Korea Immigration Service avaa Incheonin lentoasemalle ulkomaisille liikematkustajille tarkoitetun erillisen maahantulotiskin, joka on käytössä joulukuuhun asti",
          "2026 (ilmoitus 11. maaliskuuta 2026) – K-ETA Center tiedottaa Gmail-käyttäjien sähköpostin vastaanoton viiveistä ja pyytää käyttämään toista osoitetta",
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
        note: "Väliaikaisen vapautuksen alkamispäivää ja ennen vuotta 2025 tehtyjen jatkojen päivämääriä ei ilmoiteta. Vanhemmat ilmoitukset eivät ole enää saatavilla k-eta.go.kr-sivustolla, emmekä ole voineet vahvistaa näitä päivämääriä millään virallisella sivulla.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "viisumi-c3-lyhytaikainen",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Korean lyhytaikaisen oleskelun viisumi (C-3): milloin tarvitset viisumin K-ETA:n sijaan",
    description:
      "Hylätty K-ETA, hakemusrajoitus, työ tai opiskelu: näissä tapauksissa tie kulkee viisumin kautta. Lyhytaikaisen oleskelun C-3-viisumin luokat lyhyesti.",
    related: ["keta-hylatty", "oleskelun-kesto-korea", "yleiset-virheet"],
    blocks: [
      {
        p: "K-ETA on tarkoitettu vain matkustajille, jotka saavat saapua Koreaan ilman viisumia. Useissa tilanteissa viralliset K-ETA-sivut ohjaavat sen sijaan viisumiin, jota haetaan Korean suurlähetystön tai konsulaatin kautta.",
      },
      { h2: "Milloin tarvitaan sen sijaan viisumi" },
      {
        ul: [
          "K-ETA on hylätty – usein kysyttyjen kysymysten mukaan haet tällöin viisumia lähimmästä Korean suurlähetystöstä tai konsulaatista",
          "Sinuun sovelletaan hakemusrajoitusta (vähintään 3 hakemusta 6 kuukauden aikana), ja sinun on matkustettava tuona aikana",
          "Suunnittelet työskentelyä, opiskelua tai muuta ansiotoimintaa",
          "Kansalaisuuttasi ei ole vapautettu viisumivaatimuksesta – K-ETA-kelpoisuus riippuu passin henkilötietosivulle merkitystä kansalaisuudesta. Suomen passin osalta näin ei ole",
        ],
      },
      { h2: "Jos sinulla on jo viisumi" },
      {
        p: "Voimassa olevan Korean viisumin haltija ei tarvitse K-ETA:ta. Virallisten ohjeiden mukaan voimassa olevalla viisumilla matkustavan oleskeluoikeuden asema ja kesto määräytyvät viisumin mukaan riippumatta siitä, onko hänellä myös K-ETA.",
      },
      { h2: "Lyhytaikaisen oleskelun C-3-viisumin luokat" },
      {
        p: "Korea Visa Portalissa ”Short Term Visit” tarkoittaa enintään 90 päivän oleskelua, ja se jakautuu seuraaviin luokkiin:",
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
        p: "Visa Navigator kuvaa Short-Term General (C-3-1) -luokan sukulaisvierailujen, ystävyysurheilutapahtumien, tapahtumiin ja kokouksiin osallistumisen tai niissä vierailun, kulttuurin ja taiteen, yleissivistävän koulutuksen, kurssien, uskonnollisten seremonioiden, tieteellisen aineiston keräämisen ja vastaavien tarkoitusten luokaksi. Ansiotoiminta ja työskentely eivät ole sallittuja.",
      },
      {
        p: "APEC Business Travel Card -kortin haltijat saavat maahantulon yhteydessä Short-Term Business (C-3-4) -aseman ja voivat oleskella enintään 90 päivää.",
      },
      { h2: "Miten viisumia haetaan" },
      {
        p: "Visa Navigator mainitsee kolme tapaa: hakemus Korean edustustossa ulkomailla, sähköisen viisumin hakemus ja viisumin myöntämisvahvistuksen (Confirmation of Visa Issuance) hakemus. Se, mikä tapa on käytettävissä, mitä asiakirjoja tarvitaan, mitä hakemus maksaa ja kuinka kauan se kestää, riippuu kansalaisuudesta sekä toimivaltaisesta suurlähetystöstä tai konsulaatista. Selvitä asia niiltä tai Visa Navigatorista ennen hakemista.",
      },
      {
        note: "Immigration Contact Centerin numero on +82-1345. Suomen kieli ei ole palvelun kielten joukossa; suosittelemme asioimaan englanniksi.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Tarvitsenko K-ETA:n, jos minulla on Korean viisumi?", a: "Et. Virallisten usein kysyttyjen kysymysten mukaan voimassa olevan Korean viisumin haltija ei tarvitse K-ETA:ta." },
      { q: "Mitä asiakirjoja C-3-viisumiin tarvitaan?", a: "Se riippuu kansalaisuudesta sekä toimivaltaisesta Korean suurlähetystöstä tai konsulaatista. Selvitä asia niiltä tai Korea Visa Portalista." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-hylatty",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA hylätty – mitä nyt?",
    description:
      "Hylkäys ei automaattisesti tarkoita, ettet voi matkustaa, mutta verkkoreitti on suljettu. Mikä seuraava askel todella on.",
    related: ["viisumi-c3-lyhytaikainen", "yleiset-virheet"],
    blocks: [
      {
        p: `Useimpien hakemusten käsittely kestää enintään ${DECISION}. Jos päätös on hylkäävä, et käytännössä voi saapua maahan ilman viisumia, vaan sinun on haettava viisumia.`,
      },
      {
        note: `Suomen passilla olet vapautettu K-ETA:sta ${EXEMPT_UNTIL} asti. Tämä sivu koskee sinua, jos olet hakenut lupaa vapaaehtoisesti tai haet sitä vuodelle 2028 ajoittuvaa matkaa varten.`,
      },
      { h2: "Uudelleen hakeminen auttaa harvoin" },
      {
        p: "Joka lähettää samat tiedot uudelleen, saa yleensä saman lopputuloksen. Jos jokin tieto oli annettu väärin – passin numero, syntymäaika, passista poikkeavasti kirjoitettu nimi – se kannattaa korjata. Muussa tapauksessa tie kulkee viisumihakemuksen kautta Korean ulkomaanedustustossa.",
      },
      { h2: "Älä lähde matkaan kokeillaksesi" },
      {
        p: "Lentoyhtiöt tarkistavat tilan ennen koneeseen nousua. Jos saavut lentoasemalle ja järjestelmässä on hylkäys, sinut käännytetään jo lähtöselvityksessä, ei vasta rajalla.",
      },
      {
        note: "Hylkäys on päätös juuri kyseisestä hakemuksesta, ei pysyvä kielto. Viisumihakemus käsitellään erikseen omien asiakirjojensa perusteella.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "kauttakulku-korean-kautta",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Kauttakulku Korean kautta: tarvitaanko K-ETA?",
    description:
      "Se, tarvitaanko K-ETA välilaskun aikana, riippuu siitä, kuljetko maahantulotarkastuksen läpi. Kauttakulkualueella pysyminen ja maahan saapuminen ovat kaksi eri asiaa.",
    related: ["saapuminen-koreaan", "nesteet-ja-varavirtalahteet", "lentoasemat-korea"],
    blocks: [
      {
        p: "Välilasku Incheonissa on yksi yleisimmistä syistä tähän kysymykseen, ja vastaus riippuu yhdestä asiasta: poistutko kansainväliseltä kauttakulkualueelta?",
      },
      { h2: "Jos pysyt kauttakulkualueella" },
      {
        p: "Joka pysyy kansainvälisellä kauttakulkualueella ja jatkaa matkaa jatkolennolla, ei saavu Koreaan. Siksi maahantulolupaa ei tarvita, koska maahantuloa ei tapahdu.",
      },
      { h2: "Jos poistut lentoasemalta" },
      {
        p: "Joka kulkee maahantulotarkastuksen läpi – noutaakseen ruumaan lähtöselvitetyt matkatavarat, yöpyäkseen lentoaseman ulkopuolella tai käydäkseen kaupungilla kahden lennon välillä – saapuu maahan. Silloin ratkaisevaa on K-ETA tai voimassa oleva vapautus, aivan kuten lomamatkallakin.",
      },
      { h2: "Pitkillä välilaskuilla asia mutkistuu" },
      {
        ul: [
          "Matkatavarat, joita ei ole lähtöselvitetty määränpäähän asti, pakottavat sinut saapumaan maahan",
          "Välilasku, johon sisältyy yöpyminen lentoaseman ulkopuolisessa hotellissa, on maahantulo",
          "Terminaalin vaihto, joka edellyttää uutta kulkua maahantulotarkastuksen läpi, on maahantulo",
        ],
      },
      {
        note: `Selvitä asia ennen varaamista, ei kauttakulkutiskillä. Suomen passilla K-ETA:ta ei tarvita maahantuloon ${EXEMPT_UNTIL} asti. Myöhempiä matkoja varten: jos on mahdollista, että poistut lentoasemalta, hae lupa hyvissä ajoin ja pidä se valmiina – se on voimassa ${F.validYears} vuotta, joten se ei mene hukkaan.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "rajatarkastus-saapuessa",
    enSlug: "border-questions",
    added: ADDED,
    title: "Mitä tapahtuu Koreaan saapuessa",
    description:
      "Maahantulotarkastus, karanteeni ja tulli ovat kolme erillistä tarkastusta. Kun tiedät, mitä kukin kysyy, pääset läpi kymmenessä minuutissa tunnin sijaan.",
    related: ["saapuminen-koreaan", "saapumiskortti-ja-e-portit", "laakkeet-matkalla"],
    blocks: [
      {
        p: "Saapuvat matkustajat kulkevat kolmen tarkastuksen läpi, joista vastaa kolme eri viranomaista. Ne kysyvät eri asioita, ja lomakkeet ovat erilliset.",
      },
      { h2: "1. Maahantulotarkastus" },
      {
        ul: [
          "Kuinka kauan ja missä oleskelet",
          "Onko sinulla jatko- tai paluulippu",
          "Vierailun tarkoitus",
          "Sormenjäljet ja kasvokuva useimmilta saapuvilta matkustajilta",
        ],
      },
      {
        p: "Täällä vahvistetaan, kuinka kauan saat oleskella. Voimassa oleva K-ETA – tai voimassa oleva vapautus, kuten tällä hetkellä Suomen passilla – vie sinut tälle tiskille asti; se ei ratkaise lopputulosta.",
      },
      { h2: "2. Karanteeni" },
      {
        p: `Korea tarkastaa saapuvilta matkustajilta eläin- ja kasviperäiset tuotteet. Kyse ei ole muodollisuudesta: ${QUARANTINE_LAW} mukaan ilmoittamatta jättämisestä voi seurata seuraamus, jonka enimmäismäärä on ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Tulli" },
      {
        p: `Kaikki matkustajat tekevät ilmoituksen henkilökohtaisista tavaroistaan. Tullittoman rajan ${F.customsGoodsAllowance} ylittävät tavarat on ilmoitettava.`,
      },
      { h2: "Mitä kannattaa pitää valmiina ennen laskeutumista" },
      {
        ul: [
          "Koreassa olevan majoituksesi täydellinen osoite",
          "Jatkolennon tiedot",
          "Rehellinen vastaus kysymykseen matkatavaroissa olevista elintarvikkeista ja kasveista",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Jos et ole varma, onko jokin ilmoitettava, ilmoita se. Ilmoittamalla tavaran, joka osoittautuu sallituksi, et joudu seuraamuksiin.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "karanteeni-elintarvikkeet",
    enSlug: "quarantine",
    added: ADDED,
    title: "Karanteeni Koreassa: liha, kasvit ja ilmoittamatta jättämisen seuraamus",
    description: `Joka jättää ilmoittamatta eläin- tai kasviperäiset tuotteet Koreaan saapuessaan, voi joutua seuraamukseen, jonka enimmäismäärä on ${QUARANTINE_MAX_FINE}.`,
    related: ["saapuminen-koreaan", "laakkeet-matkalla", "tullittomat-maarat-korea"],
    blocks: [
      {
        p: "Korea on tiukentanut rajakaranteenia huomattavasti afrikkalaisen sikaruton ja muiden eläintautien vuoksi. Matkatavaroissa kuljetetut lihatuotteet ovat yksi tapa, jolla nämä taudit leviävät, ja sääntöjä sovelletaan saapumisen yhteydessä.",
      },
      { h2: "Seuraamus" },
      {
        p: `Joka jättää karanteenitarkastukseen kuuluvan ilmoituksen tekemättä, voi ${QUARANTINE_LAW} mukaan saada seuraamuksen, jonka enimmäismäärä on ${QUARANTINE_MAX_FINE}. Seuraamus koskee ilmoittamatta jättämistä, ei ainoastaan tuotteita, jotka osoittautuvat kielletyiksi.`,
      },
      { h2: "Mitä on ilmoitettava" },
      {
        ul: [
          "Kaikenlainen liha ja lihatuotteet – myös suolatut, kuivatut tai säilötyt",
          "Maitotuotteet ja munat",
          "Tuoreet hedelmät, vihannekset, siemenet ja pähkinät",
          "Kasvit, maa-aines ja esineet, joissa on maata",
          "Elävät eläimet ja kaikki, mitä on käytetty eläinten kanssa",
        ],
      },
      { h2: "Mitä matkustajat pitävät vaarattomana – vaikka se ei ole" },
      {
        ul: [
          "Lähtölentoasemalta ostetut leikkeleet tai kuivattu liha",
          "Perheen pakkaama kotiruoka",
          "Pikanuudelipakkauksissa oleva kuivattu liha",
          "Lennolta mukaan otetut hedelmät",
        ],
      },
      { h2: "Sääntö, joka pitää sinut turvassa" },
      {
        p: "Ilmoittaminen ei maksa mitään. Jos tuote on sallittu, saat pitää sen; jos ei ole, se otetaan talteen ja asia on sillä selvä. Seuraamus koskee ilmoittamatta jättämistä – vaikeneminen ei siis ole koskaan paras vaihtoehto.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "tullittomat-maarat-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Tullittomat määrät Koreaan saavuttaessa",
    description: `Yleinen tulliton raja on ${F.customsGoodsAllowance}, ja alkoholille, tupakalle ja hajusteille on omat rajansa. Alle ${F.customsAgeMin}-vuotiailla ei ole tullittomia määriä alkoholille ja tupakalle.`,
    related: ["saapuminen-koreaan", "raha-ja-juomarahat", "verojen-palautus-korea", "tupakointi-sahkosavukkeet-alkoholi"],
    blocks: [
      {
        p: "Tulli ja karanteeni ovat eri asioita. Karanteenitarkastus selvittää, aiheuttaako tuote terveysriskin; tulli selvittää, onko tuotteesta maksettava tullia. Molemmat ilmoitetaan saapumisen yhteydessä, eikä toisen tarkastuksen läpäiseminen tarkoita, että toinen olisi hoidettu.",
      },
      { h2: "Tullittomat määrät" },
      {
        ul: [
          `Tavarat yleensä: verollisten tavaroiden arvo yhteensä ${F.customsGoodsAllowance}`,
          `Alkoholi: yhteensä enintään ${F.customsAlcoholLitres} litraa ja ${F.customsAlcoholValue}, laskettuna erikseen yleisestä rajasta`,
          `Tupakka: ${F.customsCigarettes} savuketta`,
          `Hajusteet: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Ikäraja" },
      {
        p: `Alle ${F.customsAgeMin}-vuotiaat matkustajat – syntymävuoden eikä syntymäpäivän mukaan laskettuna – eivät ole oikeutettuja alkoholin ja tupakan tullittomiin määriin. Tässä perheet erehtyvät, kun he olettavat voivansa käyttää myös teini-ikäisen tullittoman määrän.`,
      },
      { h2: "Jos raja ylittyy" },
      {
        p: "Ilmoita se. Tulli ja verot lasketaan ylittävältä osalta. Tullittoman rajan ylittävien tavaroiden ilmoittamatta jättäminen on tullista riippumaton erillinen ongelma – ja kalliimpi.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Myös Koreaan suuntautuvan matkan aikana tehdyt verovapaat ostokset lasketaan tullittomaan määrään. Se, että ostos tehdään lentoaseman turvatarkastetulla alueella, ei vapauta niitä.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "maasta-lahto-ja-paluu",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Koreasta lähteminen ja paluu – samalla K-ETA:lla",
    description: `K-ETA on voimassa ${F.validYears} vuotta useisiin maahantuloihin; sitä ei tarvitse hakea uudelleen jokaista matkaa varten. Oleskelun kesto vahvistetaan kuitenkin jokaisella maahantulokerralla uudelleen.`,
    related: ["saapuminen-koreaan", "verojen-palautus-korea", "nesteet-ja-varavirtalahteet"],
    blocks: [
      {
        p: `K-ETA on voimassa ${F.validYears} vuotta ja useisiin maahantuloihin. Lyhyet matkat Koreasta ulos ja takaisin eivät siis edellytä uutta hakemusta. Jokainen maahantulo arvioidaan kuitenkin erikseen, ja rajaviranomainen vahvistaa joka kerta uudelleen, kuinka kauan saat oleskella.`,
      },
      {
        note: `Suomen passilla K-ETA:ta ei ylipäätään tarvita tällaisiin matkoihin ${EXEMPT_UNTIL} asti. Tarkista tilanteesi ennen kuin maksat mitään.`,
      },
      { h2: "Mikä ei nollaudu" },
      {
        ul: [
          "Itse viisumivapaus – 30 päivän järjestelystä ei tule pysyvää oleskelua toistuvilla maahantuloilla",
          "K-ETA:n voimassaolo – se päättyy joka tapauksessa alkuperäisenä päivänä",
          "Tiedot siitä, miten olet tähän mennessä käyttänyt sitä",
        ],
      },
      { h2: "Toistuvat vierailut huomataan" },
      {
        p: "Useimpien maiden tavoin Korea pitää viisumivapaata maahantuloa vierailutarkoituksessa tapahtuvana maahantulona. Joka poistuu maasta muutamaksi päiväksi ja palaa aina, kun oleskeluaika on päättymässä, näkyy järjestelmässä, ja rajaviranomainen voi evätä maahantulon voimassa olevasta K-ETA:sta huolimatta.",
      },
      { h2: "Mitä kannattaa pitää valmiina paluun yhteydessä" },
      {
        ul: [
          "Jatko- tai paluulippu",
          "Koreassa olevan majoituksesi osoite",
          "Jotain, mikä osoittaa, että palaat kotiin: työ, opinnot, perhe",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "matkustuslupien-vertailu",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Mikä matkustuslupa tarvitaan? NZeTA, eVisitor, K-ETA, ESTA ja muut vertailussa",
    description:
      "Samankaltaiset nimet, hyvin erilaiset säännöt. Mikä järjestelmä koskee mitäkin kohdetta, mitä se maksaa ja mihin virheisiin sekaannus johtaa.",
    related: ["keta-hinta", "oleskelun-kesto-korea", "virallinen-keta-sivusto"],
    blocks: [
      {
        p: "Sähköiset matkustusluvat näyttävät keskenään vaihdettavilta. Ne eivät ole. Jokaisella maalla on oma järjestelmänsä, oma luettelonsa kelpoisista maista, oma hintansa ja oma näkemyksensä siitä, mikä asiakirja on – jotkin ovat viisumeja, toiset nimenomaisesti eivät.",
      },
      {
        p: `Tämä sivu selventää, mikä on mitäkin. Etelä-Koreaan sovelletaan K-ETA:ta, jonka hinta on ${F.fee}.`,
      },
      {
        note: "Yksi sääntö pätee kaikkialla: hakemus tehdään kyseisen hallituksen sivustolla, eikä mikään välittäjä voi nopeuttaa päätöstä. Sivustot, jotka perivät moninkertaisen hinnan viralliseen maksuun verrattuna, täyttävät puolestasi saman lomakkeen.",
      },
      { h2: "Etelä-Korea – K-ETA" },
      {
        p: `Hinta on ${F.fee}, ja lupa on voimassa ${F.validYears} vuotta. Monet kansalaisuudet on vapautettu väliaikaisesti ${EXEMPT_UNTIL} asti – tällä hetkellä muun muassa Suomi. Tarkista siksi ennen hakemista, tarvitaanko lupaa todella. Oleskelun kesto määräytyy kansalaisuuttasi koskevan viisumivapaussopimuksen mukaan, ei K-ETA:n – tavallisesti ${STAY_RANGE}; Suomen passilla ${STAY_FINLAND}.`,
      },
      { h2: "Uusi-Seelanti – NZeTA" },
      {
        p: "Ennakkolupa viisumivapaille passeille, ei viisumi. Hinta koostuu kahdesta osasta: hakemusmaksusta ja erillisestä luonnonsuojelu- ja matkailumaksusta. Siksi kokonaissummat vaihtelevat lähteestä riippuen.",
      },
      { h2: "Australia – eVisitor tai ETA" },
      {
        p: "Australia käyttää passista riippuen kahta järjestelmää. eVisitor (subclass 651) on viisumi ja maksuton. ETA (subclass 601) on maksullinen vaihtoehto, jota haetaan virallisessa sovelluksessa.",
      },
      { h2: "Yhdistynyt kuningaskunta – ETA" },
      {
        p: "Koskee enintään 6 kuukauden vierailuja Yhdistyneeseen kuningaskuntaan, Jerseylle, Guernseylle ja Mansaarelle. GOV.UK ilmoittaa hinnaksi 20 £. Hakemus tehdään virallisen palvelun kautta.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Yhdysvallat – ESTA, ja Kanada – eTA" },
      {
        p: "Molemmilla on samankaltaiset järjestelmät viisumivapaille matkustajille. Emme ilmoita niiden maksuja tässä, koska sivua kirjoitettaessa emme pystyneet vahvistamaan ajantasaisia summia virallisista lähteistä – vanhentunut hinta on huonompi kuin ei hintaa lainkaan. Tarkista ne suoraan virallisilta sivustoilta, ja vain niiltä.",
      },
      {
        ul: [
          "Yhdysvallat: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Virheet, jotka todella maksavat rahaa" },
      {
        ul: [
          "Oletetaan, että yksi lupa kattaa usean maan matkan. Jokainen kohde on arvioitava erikseen, myös välilasku, jonka aikana poistut lentoasemalta.",
          "Oletetaan, että kyse on viisumista. Jotkin ovat viisumeja, toiset eivät – ja ero ratkaisee, mitä saat paikan päällä tehdä.",
          "Oletetaan, että hinta on ainoa ratkaiseva tekijä. Useat järjestelmät perivät lisämaksun tai eri summia hakukanavasta riippuen.",
          "Haetaan maksullisen välittäjän kautta siinä uskossa, että se on nopeampaa. Lomake ja päätös ovat samat.",
        ],
      },
      { h2: "Tarkista passisi, älä yhteenvetoa" },
      {
        p: "Kelpoisten maiden luettelot muuttuvat, ja kahden passin haltija saa usein kaksi eri vastausta. Jokainen mainituista järjestelmistä tarjoaa virallisen tarkistuksen. Käytä sitä sen passin osalta, jolla todella matkustat.",
      },
    ],
  },
];
