import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Suomi – käytännön sivut saapumisen jälkeen (käännös data/pages-practical.ts -tiedostosta mallin de-practical.ts mukaan, 2026-12-19).
 * Lukijat: Suomen passin haltijat. Puhuttelu: sinä / passiivi (kuten Suomen viranomaisten matkustussivuilla).
 * Suomi on vapautettu K-ETA:sta EXEMPT_UNTIL asti (K-ETA-tiedote 2026-11-23) → saapumiskortti tarvitaan;
 * Suomi on 42 e-gate-maan luettelossa.
 * ⚠️ Luvut vain F:n kautta. Älä muuta faktoja – vain kieltä.
 * ⚠️ Ei väitteitä suomalaisesta ajokortista, Suomen ja Korean sairaanhoitosopimuksista tai ulkoministeriön matkustustiedotteista.
 * ⚠️ 1345 ja 1330: suomi ei ole palvelukielten joukossa → suositellaan englantia.
 * Faktat ja lähteet: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Lokalisoidut kirjoitusasut. ⚠️ Arvot vastaavat FACTS-arvoja (älä lisää muita tietoja). */
const EXEMPT_UNTIL = "31.12.2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16.3.2026"; // = F.egateSince
const POWERBANK_SINCE = "20.4.2026"; // = F.powerBankSince
const LIQUID_BAG = "1 litra"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12.10.2026";
/** Sivu lisätty 2026-11-15 (lentoasemat-korea), tarkistettu virallisista lähteistä samana päivänä */
const CHECKED_NEW = "15.11.2026";
/** Sivu, jossa mainitaan vapautuksen päättymispäivä, tarkistettu 2026-12-19 */
const CHECKED_EXEMPT = "19.12.2026";
const ADDED = "2026-12-19";

export const fiPractical: PracticalPack = {
  ui: { faq: "Usein kysyttyä", source: "Lähde", related: "Lisää aiheita" },
  articles: [
    {
      slug: "saapuminen-koreaan",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Saapuminen Koreaan: käytännön opas K-ETA:n haltijoille ja vapautetuille matkustajille",
      description:
        "K-ETA ratkaisee vain sen, pääsetkö koneeseen. Mitä sen jälkeen tapahtuu – saapumiskortti, e-gatet, raha, verojen palautus, liikkuminen, terveys, hätätilanteet – tarkistettuna virallisista lähteistä.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["saapumiskortti-ja-e-portit", "keta-vapautus-2027", "oleskelun-kesto-korea"],
      blocks: [
        {
          p: `K-ETA – tai tilapäinen vapautus, joka on voimassa ${EXEMPT_UNTIL} asti monien maiden kansalaisille, myös Suomen – ratkaisee vain yhden asian: saatko nousta Koreaan lähtevään lentokoneeseen ilman viisumia. Suomen passilla et siis tarvitse K-ETA:ta kyseiseen päivään mennessä; ellei vapautusta jatketa uudelleen, K-ETA:n odotetaan tulevan pakolliseksi 1.1.2028 alkaen. K-ETA tai vapautus ei kerro mitään siitä, mitä lentoasemalla tapahtuu, mitä saat tuoda mukanasi, miten maksat, miten liikut tai mitä teet, jos jokin menee vikaan. Niistä nämä sivut kertovat. Jokainen sivu on tarkistettu vastuussa olevalta korealaiselta viranomaiselta ja viittaa siihen.`,
        },
        { h2: "Rajalla" },
        { links: ["saapumiskortti-ja-e-portit", "rajatarkastus-saapuessa", "karanteeni-elintarvikkeet", "tullittomat-maarat-korea", "keta-vapautus-2027", "laakkeet-matkalla", "matkustaminen-lasten-kanssa", "passi-ja-tiedot"] },
        { h2: "Raha" },
        { links: ["raha-ja-juomarahat", "verojen-palautus-korea"] },
        { h2: "Liikkuminen ja yhteydet" },
        { links: ["lentoasemat-korea", "joukkoliikenne-t-money", "autolla-ajo-koreassa", "puhelin-ja-sim-kortti", "pistorasiat-ja-jannite", "pyhapaivat-korea"] },
        { h2: "Terveys ja turvallisuus" },
        { links: ["terveydenhoito-korea", "hatanumerot-korea", "tupakointi-sahkosavukkeet-alkoholi"] },
        { h2: "Kotimatka" },
        { links: ["nesteet-ja-varavirtalahteet", "maasta-lahto-ja-paluu", "oleskelun-kesto-korea"] },
        {
          note: "Aihe, josta emme ole kirjoittaneet omaa sivua: passin voimassaolo. Korean lain mukaan passin on oltava voimassa; emme ole löytäneet virallista vaatimusta passin jäljellä olevasta vähimmäisvoimassaoloajasta viisumivapaasti saapuville. Lentoyhtiöillä ja kauttakulkumailla voi olla omia sääntöjään, joten tarkista asia niiltä.",
        },
      ],
    },
    {
      slug: "lentoasemat-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Korean tärkeimmät kansainväliset lentoasemat: Incheon, Gimpo, Gimhae ja Jeju",
      description:
        "Tarkista Incheonin terminaali sähköisestä lipustasi, varaa maahantuloon 1–2 tuntia ennen jatkoyhteyksien varaamista ja käytä vain virallisia taksiasemia.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["saapuminen-koreaan", "saapumiskortti-ja-e-portit", "kauttakulku-korean-kautta", "joukkoliikenne-t-money"],
      blocks: [
        {
          p: "Useimmat kansainväliset matkustajat saapuvat Incheon International Airportille, jota ylläpitää Incheon International Airport Corporation. Gimpoa, Gimhaeta (Busan) ja Jejua ylläpitää Korea Airports Corporation.",
        },
        { h2: "Incheon: kaksi terminaalia" },
        {
          ul: [
            "Terminaali 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminaali 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Terminaaliin 2 on merkitty muun muassa Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan ja Delta Air Lines",
            "Terminaaliin 1 on merkitty muun muassa Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines ja muut ulkomaiset lentoyhtiöt",
            "Neuvonta: 1577-2600 (klo 7–22, joka päivä ympäri vuoden)",
          ],
        },
        {
          note: "Incheonin lentoaseman mukaan todellinen terminaali voi poiketa yhteistunnuslentojen ja muiden lentoyhtiöiden välisten sopimusten vuoksi. Tarkista terminaali sähköisestä lipustasi.",
        },
        { h2: "Saapuminen Incheoniin" },
        {
          ul: [
            "Concourse-rakennukseen (satelliittirakennus) saapuvat siirtyvät terminaaliin sukkulajunalla (liikennöi ympäri vuorokauden)",
            "Sen jälkeen on vuorossa rajatarkastus. Incheonin lentoaseman mukaan saapumiskortin täyttävät vain rekisteröimättömät ulkomaalaiset; K-ETA-opas toteaa, ettei K-ETA:n haltijan tarvitse jättää sitä. Jos matkustat Suomen passilla ilman K-ETA:ta, täytä siis saapumiskortti",
            "Rajatarkastuksen jälkeen mennään liukuportaita alas pohjakerrokseen matkatavaroiden luovutukseen",
          ],
        },
        { h2: "Incheonista kaupunkiin" },
        {
          ul: [
            "Incheonin lentoasema suosittelee varaamaan laskeutumisen jälkeen 1–2 tuntia maahantulomuodollisuuksiin, kun varaat joukkoliikenneyhteyksiä",
            "Airport Railroadin (AREX) asemat sijaitsevat kummankin terminaalin Transportation Centerissä kerroksessa B1. Linjakartan mukaan matka Terminaalista 1 Gimpon lentoasemalle kestää noin 44 minuuttia; Gimpossa voi vaihtaa metrolinjoille 5 ja 9, Gimpo Goldline -linjalle ja Seohae Line -linjalle",
            "AREX yhdistää myös terminaalit toisiinsa: noin 6 minuuttia, 1 050 wonia – matka on maksullinen",
            "Bussiliput ostetaan Terminaalissa 1 sisätiloissa uloskäyntien 4 ja 9 kohdalta ja ulkona uloskäyntien 4, 6, 7, 8, 11 ja 13 kohdalta",
            "Taksi: Incheonin lentoasema varoittaa, että taksina esiintyvien call van -ajoneuvojen laiton asiakashankinta ja ylihinnoittelu ovat yleisiä, ja suosittelee virallisia taksiasemia",
            "Matkatavaroiden kuljetus (T-Luggage): palvelupiste lähtöselvitystiskien B vastapäätä Terminaalin 1 kerroksessa 3 ja lähtöselvitystiskien H vastapäätä Terminaalin 2 kerroksessa 3",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Soul)" },
        {
          p: "Gimpo International Airport sijaitsee osoitteessa 112 Haneul-gil, Gangseo-gu, Soul, ja sillä on erilliset terminaalit kotimaan- ja ulkomaanlennoille. Gimpo Airport -asema yhdistää Airport Railroadin metrolinjoihin 5 ja 9, Gimpo Goldline -linjaan ja Seohae Line -linjaan.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Gimhae International Airport sijaitsee Busanin Gangseo-gussa. Uusi kansainvälinen terminaali avattiin lokakuussa 2007, ja sitä laajennettiin heinäkuussa 2017. Limusiinibussi Seomyeoniin ja Bujeoniin lähtee sekä kansainvälisestä että kotimaan terminaalista pohjakerroksen pysäkiltä 3.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport sijaitsee osoitteessa 2 Gonghang-ro, Jeju-si, Jeju-do. Limusiinibussi 600 pysähtyy uloskäynnin 5 edessä",
            `1.9.2022 alkaen K-ETA:n piiriin kuuluvien maiden matkustajilla on oltava K-ETA ennen kuin he nousevat ulkomailta Jejulle lähtevään lentokoneeseen tai alukseen, ellei heitä koske jokin vapautus – samoin kuin muualla Koreassa. Suomen passeja koskee tällä hetkellä tällainen vapautus ${EXEMPT_UNTIL} asti`,
            "Lisäksi Jejulla on oma viisumivapaus matkailua ja kauttakulkua varten suoralla kansainvälisellä lennolla tai laivalla, ja oleskelu on 30 päivää ja rajattu saarelle. Osa kansalaisuuksista on suljettu sen ulkopuolelle; luettelo julkaistaan Korea Visa Portal -sivustolla",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "E-gatejen käyttöön rekisteröityminen saapumispäivänä – mikä on mahdollista myös Suomen passilla matkustaville – kuvataan saapumiskorttia ja e-gateja käsittelevällä sivulla.",
        },
      ],
      faq: [
        { q: "Mihin Incheonin terminaaliin saavun?", a: "Se riippuu lentoyhtiöstä ja voi yhteistunnuslennoilla poiketa. Incheonin lentoaseman mukaan terminaali kannattaa tarkistaa sähköisestä lipusta." },
        { q: "Miten pääsen Incheonissa Terminaalista 1 Terminaaliin 2?", a: "Airport Railroadilla. Incheonin lentoasema ilmoittaa matka-ajaksi noin 6 minuuttia ja hinnaksi 1 050 wonia; matka on maksullinen." },
      ],
    },
    {
      slug: "saapumiskortti-ja-e-portit",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Saapumiskortti ja e-gatet Koreassa: kuka täyttää mitä, kuka pääsee nopeammin läpi",
      description: `Ilman K-ETA:ta täytät saapumiskortin (verkossa ${F.earrivalDaysBefore} päivää etukäteen). ${EGATE_SINCE} alkaen ${F.egateMinAge} vuotta täyttäneet matkustajat ${F.egateCountries} maasta voivat käyttää e-gateja.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "matkustaminen-lasten-kanssa", "keta-vapautus-2027"],
      blocks: [
        {
          p: "Kaksi asiaa ratkaisee, miten Koreaan saapuminen sujuu, eikä kumpikaan niistä ole itse K-ETA: onko sinun jätettävä saapumiskortti ja voitko käyttää automaattisia portteja virkailijoiden tiskien sijaan.",
        },
        { h2: "Kenen on jätettävä saapumiskortti" },
        {
          p: "Periaatteessa jokainen ulkomaan kansalainen jättää saapumiskortin Koreaan saapuessaan. Matkailijoiden kannalta tärkein poikkeus on voimassa oleva K-ETA: sen haltijan, joka saapuu viisumivapaasti, ei tarvitse täyttää korttia. Kaikkien muiden on täytettävä se – myös niiden, jotka eivät tarvitse K-ETA:ta. Suomen passilla matkustavalle tämä tarkoittaa tällä hetkellä: täytä saapumiskortti.",
        },
        {
          ul: [
            `K-ETA:sta tilapäisesti vapautettujen maiden kansalaiset (${EXEMPT_UNTIL} asti, mukaan lukien Suomi) – kortti vaaditaan`,
            `Enintään ${F.ketaChildMaxAge}-vuotiaat lapset ja ${F.ketaSeniorMinAge} vuotta täyttäneet aikuiset, jotka on vapautettu K-ETA:sta iän perusteella – kortti vaaditaan`,
            "Viisumin haltijat – kortti vaaditaan (myös jos heillä on K-ETA mutta he saapuvat viisumilla)",
            "Voimassa olevan K-ETA:n haltijat, jotka saapuvat viisumivapaasti – ei korttia",
          ],
        },
        {
          note: "Tämä on ainoa käytännön hyöty K-ETA:n hakemisesta vapautuksesta huolimatta: Korean viranomaisten mukaan vapautetut matkustajat voivat silti hakea K-ETA:ta, maksaa maksun ja välttää näin saapumiskortin. Kannattaako se, on jokaisen oma päätös – itse kortti on maksuton ja täytetään muutamassa minuutissa.",
        },
        { h2: "e-Arrival card (sähköinen saapumiskortti)" },
        {
          ul: [
            `Täytetään osoitteessa e-arrivalcard.go.kr aikaisintaan ${F.earrivalDaysBefore} päivää ennen saapumista Korean aikaa laskettuna, saapumispäivä mukaan lukien (saapuminen 31. päivänä: jättäminen 29., 30. tai 31. päivänä)`,
            "Se on maksuton. Virallinen sivusto toimii selaimessa tietokoneella ja mobiililaitteella; sovellusta ei ole",
            "Se on yhtä pätevä kuin paperikortti, joka on edelleen saatavilla sitä haluaville",
            `Se lakkaa olemasta voimassa ${F.earrivalValidHours} tunnin kuluttua jättämisestä ja rajatarkastuksessa: jokaista maahantuloa varten täytetään uusi`,
            "Sen voi täyttää myös laskeutumisen jälkeen, kunhan et ole vielä rajatarkastuksen tiskillä",
            "Se on eri järjestelmä kuin K-ETA. Sivustot, jotka tarjoavat molempia maksua vastaan, eivät ole virallisia",
          ],
        },
        { source: { label: "Korean oikeusministeriö — e-Arrival card -opas", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Korean oikeusministeriö — kenen on täytettävä e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Sormenjäljet ja valokuva" },
        {
          p: `${F.biometricsMinAge} vuotta täyttäneiltä ulkomaan kansalaisilta otetaan maahantulon yhteydessä molempien etusormien jäljet ja kasvokuva. Alle ${F.biometricsMinAge}-vuotiaat lapset on vapautettu tästä.`,
        },
        { source: { label: "Korea Immigration Service — ulkomaan kansalaisten sormenjälkitarkastus", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "Saapumisen e-gatet matkailijoille" },
        {
          p: `${EGATE_SINCE} alkaen ${F.egateMinAge} vuotta täyttäneet matkailijat, jotka saapuvat viisumivapaasti ${F.egateCountries} maasta tai alueelta, voivat rekisteröityä saapuessaan ja käyttää sen jälkeen automaattisia maahantuloportteja. Suomi on yksi niistä: luettelossa ovat EU- ja Schengen-maat sekä muun muassa Yhdistynyt kuningaskunta, Kanada, Japani, Taiwan, Hongkong, Macao, Singapore, Arabiemiirikunnat, Meksiko, Australia ja Uusi-Seelanti. Yhdysvallat ei ole luettelossa.`,
        },
        {
          ul: [
            "Rekisteröintitiskit sijaitsevat Incheonin (Terminaalit 1 ja 2) ja Jejun lentoasemien saapumisaulassa",
            "Menettely: passi skannataan, sormenjäljet rekisteröidään, kasvot rekisteröidään – sen jälkeen kuljet portin läpi",
            "Kun olet kerran rekisteröitynyt, voit käyttää portteja myös myöhemmillä matkoilla, myös muilla lentoasemilla",
          ],
        },
        { h2: "Lähdön e-gatet" },
        {
          p: `Maasta lähtiessä menettely on yksinkertaisempi: ${F.egateMinAge} vuotta täyttäneet lyhytaikaiset matkailijat voivat käyttää lähdön e-gateja ilman ennakkorekisteröintiä.`,
        },
        { source: { label: `Korean oikeusministeriön tiedote 16.3.2026 — saapumisen e-gatet avataan ${F.egateCountries} maalle (koreaksi, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "E-gaten käyttö ei muuta oleskeluoikeuttasi. Oleskelun pituuden ratkaisee edelleen maallesi myönnetty viisumivapaus, eikä pääsy portteihin perustu K-ETA:han.",
        },
      ],
      faq: [
        {
          q: "Tarvitsenko saapumiskortin, vaikka Suomi on vapautettu K-ETA:sta?",
          a: "Kyllä. Tilapäisesti vapautettujen matkustajien sekä iän perusteella vapautettujen lasten ja iäkkäiden on jätettävä saapumiskortti – verkossa (e-Arrival card) tai paperilla. Siitä vapautuvat vain voimassa olevan K-ETA:n haltijat, jotka saapuvat viisumivapaasti.",
        },
        {
          q: "Voivatko Suomen kansalaiset käyttää e-gateja Koreaan saapuessaan?",
          a: `Kyllä. Suomi on yksi niistä ${F.egateCountries} maasta ja alueesta, joiden ${F.egateMinAge} vuotta täyttäneet, viisumivapaasti saapuvat kansalaiset voivat ${EGATE_SINCE} alkaen rekisteröityä saapuessaan Incheoniin tai Jejulle ja käyttää sen jälkeen portteja. Yhdysvallat ei ole luettelossa.`,
        },
        {
          q: "Onko e-Arrival card sama asia kuin K-ETA?",
          a: `Ei. e-Arrival card on maksuton maahantuloilmoitus, joka on voimassa yhden maahantulon ajan; K-ETA on maksullinen matkustuslupa, joka on voimassa enintään ${F.validYears} vuotta. Virallinen sivusto korostaa tätä erikseen.`,
        },
      ],
    },
    {
      slug: "nesteet-ja-varavirtalahteet",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Kotimatka Koreasta: ${LIQUID_ML}:n sääntö ja enintään ${F.powerBankMax} varavirtalähdettä`,
      description: `Käsimatkatavarat: nesteet enintään ${LIQUID_ML}:n pakkauksissa yhdessä ${LIQUID_BAG}n pussissa. ${POWERBANK_SINCE} alkaen enintään ${F.powerBankMax} varavirtalähdettä henkeä kohden, ei latausta lennolla.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "verojen-palautus-korea", "laakkeet-matkalla"],
      blocks: [
        {
          p: "Korean lentoasemien turvatarkastuksen nestesäännöt ovat tutut kansainväliset säännöt. Vuoden 2026 uutuus koskee varavirtalähteitä: Korea soveltaa nyt yhtä tiukimmista säännöistä, ja se on hyväksytty kansainväliseksi standardiksi.",
        },
        { h2: "Nesteet käsimatkatavaroissa (ulkomaanlennot)" },
        {
          ul: [
            `Kukin pakkaus enintään ${LIQUID_ML} – ratkaisevaa on pakkauksen tilavuus, ei siinä jäljellä oleva määrä`,
            `Kaikki pakkaukset yhteen läpinäkyvään, uudelleen suljettavaan muovipussiin, jonka tilavuus on enintään ${LIQUID_BAG} henkeä kohden`,
            "Tähän luetaan myös nestemäiset tai hyytelömäiset elintarvikkeet – myös gochujang ja kimchi",
            "Korean kotimaanlennoilla nesteitä ei rajoiteta",
          ],
        },
        { h2: "Poikkeukset" },
        {
          ul: [
            `Vauvojen ja enintään ${F.babyItemsMaxAge}-vuotiaiden lasten tarvikkeet – maito, vesi, mehu, lastenruoka, kosteuspyyhkeet – lennon aikana tarvittava määrä`,
            `Yli ${LIQUID_ML}:n nestemäiset lääkkeet (esimerkiksi insuliini) korean- tai englanninkielisen lääkärintodistuksen tai reseptin kanssa, koneessa tarvittava määrä; loput ruumaan menevään matkatavaraan`,
            "Tax free -myymälästä ostetut nesteet missä tahansa määrässä, mutta vain myymälän sinetöidyssä pussissa, jota ei saa avata ennen kuin olet noussut määränpääsi lennolle",
          ],
        },
        {
          note: "Välilaskun yhteydessä toisella lentoasemalla noudatetaan sen lentoaseman sääntöjä, ja nesteet voidaan ottaa siellä pois, vaikka ne olisi päästetty läpi Incheonissa. Tarkista asia lentoyhtiöltä ennen kuin ostat tax free -myymälästä jatkolentoa varten.",
        },
        { source: { label: "Incheon International Airport — kielletyt ja rajoitetut esineet (koreaksi)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — usein kysyttyä rajoitetuista esineistä (koreaksi)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Varavirtalähteet ${POWERBANK_SINCE} alkaen` },
        {
          ul: [
            `Enintään ${F.powerBankMax} varavirtalähdettä henkeä kohden, kukin enintään ${F.powerBankWh}`,
            "100–160 Wh:n varavirtalähteet edellyttävät lentoyhtiön hyväksyntää; yli 160 Wh:n varavirtalähteet eivät ole sallittuja",
            "Vain käsimatkatavaroissa – ruumaan menevissä matkatavaroissa varavirtalähteet eivät ole sallittuja",
            "Lennon aikana varavirtalähdettä ei saa ladata eikä sillä saa ladata puhelinta tai muita laitteita",
          ],
        },
        {
          p: "Korea otti säännön käyttöön sen jälkeen, kun Air Busanin koneessa syttyi tammikuussa 2025 varavirtalähteen palo. Kansainvälinen siviili-ilmailujärjestö (ICAO) sisällytti säännön 27.3.2026 vaarallisia aineita koskeviin määräyksiinsä. Jotkin maat soveltavat jo tiukempia sääntöjä, joten tarkista lentoyhtiösi rajat myös kotimatkaa varten.",
        },
        { source: { label: "Korean maa-, infrastruktuuri- ja liikenneministeriö — varavirtalähteitä koskevat säännöt 8.4.2026 (koreaksi)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Joskus kerrotaan, että Korean lentoasemat olisivat lieventäneet nesterajaa uusien skannerien ansiosta. Emme ole löytäneet tälle vahvistusta liikenneministeriön tai Incheonin lentoaseman sivustoilta: niissä mainitaan edelleen ${LIQUID_ML}:n sääntö, ja siihen kannattaa varautua.`,
        },
      ],
      faq: [
        {
          q: "Saanko ottaa kimchiä käsimatkatavaroihin?",
          a: `Vain enintään ${LIQUID_ML}:n pakkauksissa ${LIQUID_BAG}n pussissa – Incheonin lentoasema pitää sitä nestemäisenä elintarvikkeena. Suuremmat määrät on pakattava ruumaan menevään matkatavaraan.`,
        },
        {
          q: "Montako varavirtalähdettä saan ottaa mukaan Koreasta lähtevälle lennolle?",
          a: `${POWERBANK_SINCE} alkaen: enintään ${F.powerBankMax} henkeä kohden, kukin enintään ${F.powerBankWh}, vain käsimatkatavaroissa, eikä niitä saa lennon aikana ladata eikä käyttää.`,
        },
      ],
    },
    {
      slug: "raha-ja-juomarahat",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Raha Koreassa: won, kortit, juomarahat ja yli ${F.cashDeclareOver}:n käteinen`,
      description: `Kortit käyvät lähes kaikkialla, toreilla tarvitaan usein käteistä, eikä juomarahoja ole tapana antaa. Yli ${F.cashDeclareOver}:n käteis- ja shekkivarat on ilmoitettava maahan saavuttaessa.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "verojen-palautus-korea", "joukkoliikenne-t-money"],
      blocks: [
        { p: "Korean valuutta on won (KRW, ₩). Seteleitä on 1 000, 5 000, 10 000 ja 50 000 wonin arvoisina ja kolikoita 10, 50, 100 ja 500 wonin arvoisina." },
        { h2: "Kortit ja käteinen" },
        {
          ul: [
            "Korea Tourism Organizationin mukaan Visa, Mastercard, American Express, JCB ja UnionPay käyvät useimmissa kaupoissa, hotelleissa ja tavarataloissa",
            "Perinteisillä toreilla ja katukojuissa käy usein vain käteinen – pidä siksi käteistä mukana",
            "Ladattavat esimaksetut matkakortit, kuten T-money, toimivat myös maksuvälineenä kortin logolla merkityissä myyntipisteissä",
            "Vaihda rahaa pankissa tai valtuutetussa valuutanvaihtopisteessä; pankit ovat yleensä avoinna arkisin klo 9–16",
          ],
        },
        { source: { label: "Korea Tourism Organization — valuutta ja rahanvaihto", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Juomarahat" },
        {
          p: "Korea Tourism Organization on yksiselitteinen: Koreassa juomaraha ei ole tarpeen eikä sitä odoteta. Lisävesi ja lisukkeiden täyttö ravintolassa ovat maksuttomia.",
        },
        { source: { label: "Korea Tourism Organization — korealainen ruoka", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Mukana yli ${F.cashDeclareOver}` },
        {
          p: `Jos mukanasi olevien ulkomaan valuutan, wonisetelien ja shekkien – myös won-määräisten pankkishekkien – yhteismäärä ylittää ${F.cashDeclareOver}, se on ilmoitettava tullille maahan saavuttaessa. Tulli-ilmoituksessa rastitetaan kohta 3 ja merkitään summa; tulli antaa ilmoitustodistuksen. Todistusta ei voida antaa sen jälkeen, kun olet poistunut maahantuloalueelta, joten ilmoitus on tehtävä saapuessa.`,
        },
        {
          ul: [
            "Kyse on ilmoitusvelvollisuudesta, ei enimmäismäärästä – saat tuoda enemmän, kunhan ilmoitat sen",
            `Ilmoittamatta jättämisestä voi seurata hallinnollinen seuraamusmaksu, enintään ${F.cashAdminFineMax}`,
            `Jos ilmoittamaton summa ylittää ${F.cashCriminalOver}, kyse on rikoksesta (enintään vuoden vankeus tai sakko)`,
            "Maasta lähtiessä matkailija saa viedä ilman uutta ilmoitusta enintään maahan saavuttaessa ilmoitetun summan",
          ],
        },
        { source: { label: "Korea Customs Service — ulkomaan valuutan ilmoittaminen", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Valuuttakauppalaki (Foreign Exchange Transactions Act) (koreaksi)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Annetaanko Koreassa juomarahaa ravintoloissa?", a: "Ei. Korea Tourism Organizationin mukaan juomaraha ei Koreassa ole tarpeen eikä sitä odoteta." },
        {
          q: "Kuinka paljon käteistä saan tuoda Koreaan?",
          a: `Ylärajaa ei ole. Jos ulkomaan valuutan, wonisetelien ja shekkien yhteismäärä ylittää ${F.cashDeclareOver}, summa on kuitenkin ilmoitettava tullille maahan saavuttaessa.`,
        },
      ],
    },
    {
      slug: "verojen-palautus-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Arvonlisäveron palautus Koreassa: ostoksista alkaen ${F.taxRefundMin} – myös suoraan myymälässä`,
      description: `Matkailijat saavat arvonlisäveron takaisin ostoksista, joiden summa on vähintään ${F.taxRefundMin}. Suoraan myymälässä: ostos alle ${F.immediateRefundPerPurchase}, matkaa kohden enintään ${F.immediateRefundTotal}.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "raha-ja-juomarahat", "nesteet-ja-varavirtalahteet"],
      blocks: [
        {
          p: "Koreassa arvonlisävero sisältyy hintoihin. Ulkomaiset matkailijat voivat saada sen takaisin tavaroista, jotka he vievät mukanaan kotiin, edellyttäen että ostokset tehdään sopimukseen kuuluvassa tax free -myymälässä ja että tavarat viedään Koreasta määräajassa.",
        },
        { h2: "Kuka on oikeutettu palautukseen" },
        {
          ul: [
            "Henkilöt, jotka eivät asu Koreassa – Korea Tourism Organization kuvaa heidät ulkomaan kansalaisiksi, jotka oleskelevat Koreassa alle kuusi kuukautta",
            "Koreassa asuvat henkilöt, yritykset sekä Koreaan sijoitettu diplomaatti- ja sotilashenkilöstö eivät ole oikeutettuja palautukseen",
          ],
        },
        { h2: "Säännöt" },
        {
          ul: [
            `Ostoksen summa vähintään ${F.taxRefundMin} (veroineen) tax free -ostoksia tarjoavassa myymälässä`,
            `Tavarat on vietävä Koreasta ${F.taxRefundExportMonths} kuukauden kuluessa ostosta`,
            "Palautuksen ulkopuolelle jäävät tupakkatuotteet, riippuvuutta aiheuttavat lääkkeet sekä tavarat, joihin kohdistuu tuonti- tai vientikielto",
          ],
        },
        { h2: "Palautus suoraan myymälässä" },
        {
          p: `Monet myymälät vähentävät veron suoraan kassalla. Tämä on mahdollista vain, jos kunkin yksittäisen ostoksen summa jää alle rajan ${F.immediateRefundPerPurchase} ja välittömän palautuksen ostokset eivät matkan aikana ylitä yhteensä rajaa ${F.immediateRefundTotal}. Näiden rajojen ylittyessä palautusta on haettava jälkikäteen.`,
        },
        { h2: "Palautus lentoasemalla tai kaupungissa" },
        {
          ul: [
            "Pidä passi, kuitit ja tavarat (avaamattomina ja käyttämättöminä) esillä Koreasta lähtiessä – tulli voi pyytää nähdä ne",
            "Tullin palvelupäätteillä varustetuilla lentoasemilla syötät passitiedot ja kuitit päätteeseen; tullin tiskille menet vain, jos sinut valitaan tarkastukseen",
            `Kaupunkien palautuspisteet ottavat vastaan kuitteja, joiden summa on enintään ${F.downtownRefundCap} kappaleelta; lentoasemilla ja lauttaterminaaleissa rajaa ei ole`,
          ],
        },
        { source: { label: "Korea Customs Service — veronpalautus", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — tax free ja veronpalautus", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Ulkomaisia matkailijoita koskevat arvonlisäveron erityissäännöt – presidentin asetus (koreaksi)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Kysy palautuksen suuruutta myymälästä, älä oppaasta: summa riippuu ostoksesta ja palautuspalvelun tarjoajasta, emmekä ole löytäneet virallista taulukkoa, jonka voisimme esittää.",
        },
      ],
      faq: [
        { q: "Mistä summasta alkaen olen oikeutettu arvonlisäveron palautukseen Koreassa?", a: `Ostoksista, joiden summa on vähintään ${F.taxRefundMin} veroineen, sopimukseen kuuluvassa tax free -myymälässä.` },
        {
          q: "Voinko saada palautuksen suoraan myymälässä?",
          a: `Kyllä, palvelua tarjoavissa myymälöissä – jos ostoksen summa on alle ${F.immediateRefundPerPurchase} ja matkan aikaiset välittömät palautukset eivät ylitä yhteensä rajaa ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "laakkeet-matkalla",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Lääkkeiden vieminen Koreaan: mihin tarvitaan lupa ennen matkaa",
      description: `Tavalliset lääkkeet: enintään ${F.medsBottles} pakkausta tai ${F.medsMonths} kuukauden hoitoa vastaava määrä. ADHD-lääkkeet, kodeiini, unilääkkeet ja muut huumausaineiksi luokitellut aineet vain luvalla.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "terveydenhoito-korea", "nesteet-ja-varavirtalahteet"],
      blocks: [
        {
          p: "Useimmilla matkustajilla on mukanaan muutama pakkaus tavallisia lääkkeitä, eikä heidän tarvitse huolehtia. Pienellä osalla on kuitenkin mukanaan jotakin, mikä Korean lain mukaan on huumausaineeksi luokiteltu – usein kotimaassa aivan tavallinen lääke – ja siihen tarvitaan lupa ennen matkaa, ei ilmoitusta lentoasemalla.",
        },
        { h2: "Tavalliset lääkkeet omaan käyttöön" },
        {
          ul: [
            `Enintään ${F.medsBottles} pakkausta tai enintään ${F.medsMonths} kuukauden hoitoa vastaava määrä määrätyn annostuksen mukaan`,
            `Ne lasketaan mukaan tullittomaan ${F.customsGoodsAllowance}:n rajaan – ne eivät tule sen päälle`,
            "Eräät lääkkeet, joihin tulli katsoo liittyvän väärinkäytön riskin (esimerkiksi tietyt erektiohäiriölääkkeet), on rajattu korealaisen lääkärin määräämiksi",
          ],
        },
        { source: { label: "Incheonin tulli — lääkkeet maahantulossa (koreaksi)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Huumausaineita tai psykotrooppisia aineita sisältävät lääkkeet" },
        {
          p: "Jos lääke sisältää huumausaineen tai psykotrooppisen aineen, sitä kohdellaan Korean laissa sellaisena – vaikka se olisi kotimaassa käsikauppalääke tai lääkärin määräämä. Jos sitä tuo maahan ilman elintarvike- ja lääketurvallisuusministeriön (MFDS) ennakkolupaa, voi joutua syytteeseen.",
        },
        {
          p: "Korean tulli mainitsee muun muassa seuraavat aineet:",
        },
        {
          ul: [
            "Kodeiini, morfiini, oksikodoni, tapentadoli, metadoni",
            "Metyylifenidaatti ja amfetamiinit – yleisiä ADHD-lääkkeitä",
            "Tsolpideemi, alpratsolaami, diatsepaami, loratsepaami, klonatsepaami – unilääkkeitä ja ahdistuslääkkeitä",
            "Dekstrometorfaani – sisältyy joihinkin yskän- ja flunssalääkkeisiin",
          ],
        },
        { h2: "Näin saat luvan" },
        {
          ul: [
            "Lupaa haetaan ennen matkaa verkossa MFDS:ltä portaalin nedrug.mfds.go.kr kautta (hakemus huumausaineiden tuonnista henkilökohtaiseen lääkinnälliseen käyttöön)",
            "Tarvitset kopion matkustusasiakirjoista, asiakirjan, jossa on mainittu lääke, määrä, oleskelun kesto ja tarkoitus, sekä lääkärin diagnoosin (korealaisesta tai ulkomaisesta hoitolaitoksesta) – tai lähtömaan hallituksen myöntämän vientiluvan",
            "Sääntö koskee samalla tavalla korealaisia ja ulkomaan kansalaisia",
          ],
        },
        { source: { label: "Korea Customs Service — huumausaineita sisältävät lääkkeet (koreaksi)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Elintarvike- ja lääketurvallisuusministeriö (MFDS) — huumausaineiden tuonti henkilökohtaiseen lääkinnälliseen käyttöön", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Kannabis ja CBD" },
        {
          p: "Minkä tahansa kannabistuotteen tuominen Koreaan – myös CBD-öljyn ja sähkösavukkeiden patruunoiden – on rikos. Tämä pätee, vaikka tuotteet olisivat kotimaassa laillisia.",
        },
        {
          note: "Emme tiedä, kuinka kauan MFDS:n päätös kestää: viranomainen ei julkaise käsittelyaikoja. Hae mahdollisimman ajoissa ja kysy MFDS:ltä ennen lähtöä, jos olet epävarma, onko jokin aine luokiteltu huumausaineeksi.",
        },
      ],
      faq: [
        {
          q: "Saanko viedä ADHD-lääkkeitä Koreaan?",
          a: "Metyylifenidaatti ja amfetamiinit on luokiteltu Koreassa huumausaineiksi. Ennen matkaa tarvitaan elintarvike- ja lääketurvallisuusministeriön lupa, jota haetaan verkossa lääkärin diagnoosin kanssa.",
        },
        {
          q: "Onko CBD-öljy sallittu Koreassa?",
          a: "Ei. Korean tullin mukaan minkä tahansa kannabistuotteen tuominen maahan on rikos, myös CBD-öljyn ja sähkösavukkeiden patruunoiden.",
        },
      ],
    },
    {
      slug: "tupakointi-sahkosavukkeet-alkoholi",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Tupakointi, sähkösavukkeet ja alkoholi Koreassa: ${F.customsAgeMin} vuotta syntymävuoden mukaan, sakko ${F.smokingFine}`,
      description: `Alkoholia ja tupakkaa saa ostaa siitä vuodesta alkaen, jona täyttää ${F.customsAgeMin}. Tupakoinnista tai sähkösavukkeen käytöstä kielletyssä paikassa seuraa ${F.smokingFine}:n maksu. Veren alkoholiraja: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "autolla-ajo-koreassa", "raha-ja-juomarahat"],
      blocks: [
        { h2: "Ikäraja" },
        {
          p: `Alkoholin ja tupakan myynti alle ${F.customsAgeMin}-vuotiaille on kielletty. Koreassa ikä lasketaan tässä syntymävuoden mukaan: sen vuoden 1. tammikuuta alkaen, jona täyttää ${F.customsAgeMin}, katsotaan tässä suhteessa täysi-ikäiseksi. Myyjien on tarkistettava ikä ja henkilöllisyys, joten pidä passi mukanasi.`,
        },
        { source: { label: "Nuorisonsuojelulaki (Juvenile Protection Act) (koreaksi)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Missä tupakointi on kielletty" },
        {
          p: "Suuri osa julkisista tiloista on lain mukaan savuttomia. Kansanterveyden edistämistä koskeva laki (National Health Promotion Act) säätää kokonaisia rakennuksia savuttomiksi, muun muassa:",
        },
        {
          ul: [
            "Lentoasemien, rautatie- ja linja-autoasemien odotustilat ja laiturit, jalankulkutunnelit ja suuremmat kulkuneuvot",
            "Hotellit ja muut matkailijoiden majoituslaitokset",
            "Tietyn pinta-alan ylittävät ravintolat, kahvilat ja leipomot",
            "Sairaalat, koulut ja yleiset käymälät",
            "Muut kuntien paikallisissa määräyksissä vahvistamat paikat – usein puistot, bussipysäkit ja kadut",
          ],
        },
        {
          p: `Savuttomassa paikassa tupakoiva maksaa ${F.smokingFine}:n maksun (kuntien määrittämillä alueilla enintään tämän summan).`,
        },
        { h2: "Myös sähkösavukkeet" },
        {
          p: "24.4.2026 alkaen Korean laki katsoo tupakaksi myös luonnollista tai synteettistä nikotiinia sisältävät tuotteet. Terveysministeriö vahvistaa, että synteettistä nikotiinia sisältäviä sähkösavukkeita koskee sama kielto kuin savukkeita.",
        },
        { source: { label: "Korean terveys- ja hyvinvointiministeriö — synteettistä nikotiinia sisältävät sähkösavukkeet 23.6.2026 (koreaksi)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Kansanterveyden edistämistä koskeva laki (National Health Promotion Act) (koreaksi)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkoholi julkisilla paikoilla" },
        {
          p: "Valtakunnallista kieltoa alkoholin juomiselle julkisilla paikoilla ei ole. Kunnat voivat paikallisilla määräyksillä perustaa alkoholittomia alueita, joilla sakko voi olla enintään 100 000 wonia, joten kiinnitä huomiota puistojen ja vastaavien paikkojen opasteisiin.",
        },
        { h2: "Alkoholi ja liikenne" },
        {
          p: `Raja on ${BAC}:n veren alkoholipitoisuus, ja se koskee polkupyörää samoin kuin autoa.`,
        },
        { source: { label: "Korean tieliikennelaki (Road Traffic Act) (koreaksi)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Savukkeiden ja alkoholin tuontiin Koreaan sovelletaan tullittomia määriä (${F.customsCigarettes} savuketta; alkoholia enintään ${F.customsAlcoholLitres} litraa ja arvoltaan enintään ${F.customsAlcoholValue}); alle ${F.customsAgeMin}-vuotiailla matkustajilla ei ole tullitonta määrää kummallekaan.`,
        },
      ],
      faq: [
        { q: "Minkä ikäisenä Koreassa saa juoda alkoholia?", a: `${F.customsAgeMin}-vuotiaasta alkaen syntymävuoden mukaan laskettuna: sen vuoden 1. tammikuuta alkaen, jona täyttää ${F.customsAgeMin}, saa ostaa alkoholia ja tupakkaa.` },
        { q: "Saako sähkösavuketta käyttää siellä, missä tupakointi on kielletty?", a: "Ei. Sähkösavukkeet, myös synteettistä nikotiinia sisältävät nesteet, katsotaan tupakaksi, eikä niitä saa käyttää savuttomissa paikoissa." },
      ],
    },
    {
      slug: "matkustaminen-lasten-kanssa",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Lasten kanssa Koreaan: enintään ${F.ketaChildMaxAge}-vuotiaat ilman K-ETA:ta, mutta saapumiskortin kanssa`,
      description: `Lapset, jotka ovat maahantulopäivänä enintään ${F.ketaChildMaxAge}-vuotiaita, eivät tarvitse K-ETA:ta, mutta saapumiskortti tarvitaan. Mitä perheiden on hyvä tietää rajalla ja lennolla.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "saapumiskortti-ja-e-portit", "nesteet-ja-varavirtalahteet", "keta-vapautus-2027"],
      blocks: [
        { h2: "K-ETA: vapautus iän perusteella" },
        {
          p: `3.7.2023 alkaen matkustajat, jotka ovat Koreaan saapumispäivänä ${F.ketaChildMaxAge}-vuotiaita tai nuorempia – tai ${F.ketaSeniorMinAge}-vuotiaita tai vanhempia – on vapautettu K-ETA-vaatimuksesta. Ratkaisevaa on ikä maahantulopäivänä: joka täyttää 18 ennen saapumista, tarvitsee oman K-ETA:n, ellei hänen kansalaisuuttaan koske ${EXEMPT_UNTIL} asti voimassa oleva tilapäinen vapautus, joka tällä hetkellä koskee Suomen passeja.`,
        },
        { source: { label: "K-ETA — tiedote iän perusteella myönnettävästä vapautuksesta (koreaksi)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Saapumiskortti tarvitaan edelleen" },
        {
          p: "Koska vapautetuilla lapsilla ei ole K-ETA:ta, heidän on jätettävä saapumiskortti – verkossa e-Arrival cardin kautta tai paperilla. Alle 14-vuotias ei voi olla päähakija, joten vanhempi täyttää kortin perheen puolesta; yli 9 hengen ryhmäilmoitukset voi tehdä vain tietokoneelta.",
        },
        {
          p: "Virallisen K-ETA-tiedotteen mukaan iän perusteella vapautetut matkustajat voivat silti hakea K-ETA:ta (ja maksaa maksun), jos he haluavat sen edut, esimerkiksi sen, ettei saapumiskorttia tarvitse täyttää.",
        },
        { source: { label: "Korean oikeusministeriö — kenen on täytettävä e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Rajatarkastuksessa" },
        {
          ul: [
            `Alle ${F.biometricsMinAge}-vuotiailta lapsilta ei oteta maahantulossa sormenjälkiä eikä kasvokuvaa`,
            `Saapumisen e-gatet on varattu ${F.egateMinAge} vuotta täyttäneille matkailijoille – perheet jakautuvat usein: aikuiset kulkevat portin kautta, lapset virkailijan tiskille`,
          ],
        },
        { h2: "Kotimatkalla" },
        {
          p: `Enintään ${F.babyItemsMaxAge}-vuotiaiden lasten tarvikkeita – maitoa, vettä, mehua, lastenruokaa, kosteuspyyhkeitä – saa ottaa matkustamoon ${LIQUID_ML}:n rajan ylittävinä määrinä lennon aikana tarvittavan määrän.`,
        },
        {
          note: "Emme ole löytäneet virallista korealaista vaatimusta huoltajan suostumuksesta, kun lapsi matkustaa yksin tai vain toisen vanhemman kanssa. Lentoyhtiöt tai lähtömaan viranomaiset voivat silti vaatia sitä, joten tarkista asia niiltä.",
        },
      ],
      faq: [
        { q: "Tarvitseeko lapseni K-ETA:n Koreaan?", a: `Ei, jos lapsi on maahantulopäivänä ${F.ketaChildMaxAge}-vuotias tai nuorempi. Joka on maahantulopäivänä täyttänyt 18, tarvitsee oman – ellei hänen kansalaisuutensa ole tilapäisesti vapautettu, kuten Suomen passit ${EXEMPT_UNTIL} asti.` },
        { q: "Tarvitseeko lapseni saapumiskortin?", a: "Kyllä. Lapset, joilla ei ole K-ETA:ta, jättävät saapumiskortin; vanhempi voi täyttää sen heidän puolestaan e-Arrival card -sivustolla." },
      ],
    },
    {
      slug: "joukkoliikenne-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Liikkuminen Koreassa: T-money, käteisettömät bussit ja Soulin Climate Card",
      description: "Yksi esimaksettu kortti käy lähes kaikkialla. Monet bussit eivät ota vastaan käteistä, ja 1.10.2026 alkaen Soulin Climate Card on voimassa vain Soulin alueella.",
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "raha-ja-juomarahat", "puhelin-ja-sim-kortti"],
      blocks: [
        {
          p: "Korea on yksi harvoista maista, joissa yhdellä esimaksetulla kortilla pääsee lähes kaikkialle bussilla, metrolla ja taksilla. Matkailijalle käytännöllisintä on hankkia sellainen jo ensimmäisenä päivänä.",
        },
        { h2: "T-money- ja EZL-kortit" },
        {
          ul: [
            "Korea Tourism Organizationin mukaan T-money- ja EZL-kortit toimivat käytännössä kaikessa Korean joukkoliikenteessä: metrossa, kaupunkibusseissa, pika- ja alueliikenteen busseissa, takseissa ja junissa",
            "Niitä myydään lähikaupoissa koko maassa ja Soulin metron (linjat 1–8) neuvontapisteissä; itse kortti maksaa 3 000–5 000 wonia",
            "Niitä ladataan metron lippuautomaateissa tai lähikaupoissa",
            "Kortilla maksava saa alennuksen vaihtaessaan bussin ja metron välillä; käteisellä maksava ei saa",
          ],
        },
        { source: { label: "Korea Tourism Organization — matkakortit", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Monet bussit eivät ota vastaan käteistä" },
        {
          p: "Korean kaupungit siirtyvät käteisettömään bussiliikenteeseen. Soul ilmoittaa 183 käteisetöntä linjaa (tammikuu 2026), kun taas muut Soulin bussit ottavat yhä vastaan käteistä. Korea Tourism Organizationin mukaan kaikki Incheonin, Daegun ja Gwangjun kaupunkibussit ovat käteisettömiä. Myös maksuttomien vaihtojen säännöt vaihtelevat kaupungeittain: Soulissa sallitaan enintään neljä maksutonta vaihtoa, Busanissa kaksi.",
        },
        { source: { label: "Soulin kaupunki — käteisettömät bussilinjat, tammikuu 2026 (koreaksi)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — kaupunkibussit", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Lyhytaikaiset liput Soulin Climate Cardilla" },
        {
          ul: [
            "Rajattoman matkustuksen liput 1, 2, 3, 5 tai 7 päiväksi, hinnat 5 000–20 000 wonia, fyysisellä kortilla, joka maksaa 3 000 wonia",
            "Lippu on voimassa lataushetkestä alkaen – sitä ei voi ladata etukäteen myöhempää päivää varten",
            "1.10.2026 alkaen se on voimassa Soulin sisäisessä metroliikenteessä, Souliin rekisteröidyissä kaupunki- ja lähiöbusseissa (myös yöbusseissa ja kiertolinjoilla) sekä poistuttaessa Incheonin lentoaseman Terminaalien 1 ja 2 asemilla",
            "Soulin ulkopuoliset alueet, jotka olivat aiemmin mukana – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju ja muut – eivät ole enää mukana",
            "17.3.2026 alkaen Soulin metron linjojen 1–8 uudet lippuautomaatit hyväksyvät ulkomaiset Visa- ja Mastercard-kortit lipun ostoon ja lataukseen, keskimäärin 3,7 %:n maksulla",
          ],
        },
        { source: { label: "Soulin kaupunki — Climate Card -lippujen voimassaoloalue 1.10.2026 alkaen (koreaksi)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Soulin kaupunki — ulkomaiset kortit lippuautomaateissa 17.3.2026 alkaen (koreaksi)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Jotkin englanninkieliset sivut, myös viralliset, kuvaavat edelleen Climate Cardin vanhaa voimassaoloaluetta ja kertovat, ettei ulkomaisia kortteja voi käyttää. Ajantasaiset tiedot ovat yllä mainituissa Soulin kaupungin lokakuun 2026 tiedotteissa.",
        },
      ],
      faq: [
        { q: "Toimiiko T-money myös Soulin ulkopuolella?", a: "Kyllä. Korea Tourism Organizationin mukaan T-money- ja EZL-kortit toimivat käytännössä kaikessa maan joukkoliikenteessä, myös takseissa ja junissa." },
        { q: "Voiko Koreassa maksaa bussimatkan käteisellä?", a: "Ei aina. Monet kaupunkibussit ovat käteisettömiä – Soulissa 183 linjaa ja Korea Tourism Organizationin mukaan kaikki Incheonin, Daegun ja Gwangjun kaupunkibussit. Hanki siksi matkakortti etukäteen." },
      ],
    },
    {
      slug: "puhelin-ja-sim-kortti",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM-kortti tai eSIM Koreassa: muista passi",
      description: "Korealaisten matkapuhelinoperaattoreiden on tarkistettava asiakkaan henkilöllisyys – matkailijoilta passista. Mistä esimaksettuja SIM-kortteja ja eSIM-liittymiä saa ja mikä muuttuu vuonna 2026.",
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "joukkoliikenne-t-money", "hatanumerot-korea"],
      blocks: [
        { h2: "Mistä ostaa" },
        {
          ul: [
            "Korealaisten matkapuhelinoperaattoreiden roaming-keskukset suurimmilla kansainvälisillä lentoasemilla – Incheon, Gimpo, Gimhae ja Jeju – myyvät esimaksettuja SIM-kortteja (USIM) ja luovuttavat verkossa tilattuja SIM-kortteja",
            "Incheonin Terminaalissa 1 kaikilla kolmella operaattorilla on saapumiskerroksessa ympäri vuorokauden avoinna olevat roaming-keskukset",
            "Myös suuret lähikauppaketjut myyvät fyysisiä USIM-kortteja, mutta saatavuus vaihtelee myymälöittäin",
            "eSIM ostetaan verkosta ja otetaan käyttöön QR-koodilla – tarkista ensin, että puhelimesi tukee eSIMiä",
          ],
        },
        { source: { label: "Korea Tourism Organization — sähkö ja tietoliikenne", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — tietoliikennepalvelut", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Henkilöllisyyden tarkistus on lakisääteinen" },
        {
          p: "Korean laki velvoittaa matkapuhelinoperaattorit tarkistamaan jokaisen liittymän avaajan henkilöllisyyden – myös jälleenmyyjien ja myymälöiden kautta – ja sallii niiden kieltäytyä sopimuksesta, jos asiakas kieltäytyy. Ulkomaan kansalaisille passi on yksi hyväksytyistä asiakirjoista. Ota se siksi mukaan, kun ostat SIM-korttia.",
        },
        { source: { label: "Telealan lain täytäntöönpanoasetus, 37-7 § (koreaksi)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Mikä on muuttunut vuonna 2026" },
        {
          ul: [
            "Korea tiukentaa matkapuhelinliittymien avaamista petosten torjumiseksi. 6.7.2026 alkaen otetaan vaiheittain käyttöön kasvojentunnistus, kun liittymä avataan korealaisella henkilökortilla tai ajokortilla",
            "Tiede- ja tietoliikenneministeriön mukaan liittymien määrä, jonka ulkomaan kansalainen voi avata passilla, on vähennetty kahdesta yhteen",
            "Kuvatarkistuksen odotetaan laajenevan ulkomaan kansalaisten henkilöasiakirjoihin vuoden 2026 jälkipuoliskolla ja passeihin vuonna 2027",
          ],
        },
        { source: { label: "Korean tiede- ja tietoliikenneministeriö — toimet matkapuhelinliittymien laitonta käyttöä vastaan 30.6.2026 (koreaksi)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Emme ilmoita hintoja emmekä suosittele operaattoreita. Se, vaatiiko tietty pelkän datan eSIM passin, riippuu tuotteesta; lakisääteinen henkilöllisyyden tarkistus koskee sopimuksia korealaisten matkapuhelinoperaattoreiden kanssa.",
        },
      ],
      faq: [
        { q: "Tarvitsenko passin SIM-kortin ostamiseen Koreassa?", a: "Kyllä. Korean laki velvoittaa matkapuhelinoperaattorit tarkistamaan asiakkaiden henkilöllisyyden, ja ulkomaan kansalaisille passi on hyväksytty asiakirja." },
        { q: "Voinko ostaa SIM-kortin Incheonin lentoasemalta?", a: "Kyllä. Operaattoreiden roaming-keskukset Incheonissa myyvät esimaksettuja SIM-kortteja; Terminaalissa 1 kaikilla kolmella operaattorilla on saapumiskerroksessa ympäri vuorokauden avoinna olevat keskukset." },
      ],
    },
    {
      slug: "pistorasiat-ja-jannite",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Pistorasiat ja jännite Koreassa: 220 V, 60 Hz, kaksi pyöreää piikkiä",
      description: "Korean pistorasiat: kaksi pyöreää piikkiä, 220 volttia, 60 hertsiä. Suomalaiset pistotulpat sopivat yleensä ilman adapteria – tämä kannattaa tarkistaa laturista.",
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "puhelin-ja-sim-kortti"],
      blocks: [
        {
          p: "Korean vakiojännite on 220 volttia ja 60 hertsiä, ja kotien pistorasioissa on kaksi pyöreää reikää. Gangneungin kaupungin matkailusivu ilmoittaa nämä pistorasiat tyypeiksi C ja F – samat tyypit kuin suuressa osassa Manner-Eurooppaa, esimerkiksi Saksassa, Ranskassa, Itävallassa, Espanjassa ja Kreikassa.",
        },
        { h2: "Mitä se tarkoittaa laitteillesi" },
        {
          ul: [
            "Manner-Euroopan pistotulpat, siis myös suomalaiset, sopivat yleensä ilman adapteria",
            "Litteäpiikkiset pistotulpat – kuten Yhdistyneessä kuningaskunnassa, Yhdysvalloissa, Manner-Kiinassa, Taiwanissa ja monissa muissa maissa – vaativat adapterin",
            "Katso laturisi tyyppikilpeä: jos siinä lukee INPUT 100–240V, se toimii 220 V:n jännitteellä. Jos siinä lukee vain 110 V tai 120 V, sitä ei ole tarkoitettu Korean jännitteelle",
            "Hotellit lainaavat tai myyvät joskus adaptereita; niitä saa myös lentoasemilta, suuremmista myymälöistä ja lähikaupoista",
          ],
        },
        { source: { label: "Korea Tourism Organization — sähkö ja tietoliikenne", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Sähkölain soveltamismääräykset, liite 3 – vakiojännite ja taajuus (koreaksi, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Millaiset pistorasiat Koreassa on?", a: "Pistorasiat kaksipiikkisille pyöreäpiikkisille pistotulpille (tyypit C ja F) – kuten useimmissa Manner-Euroopan maissa, myös Suomessa. Jännite on 220 V ja taajuus 60 Hz." },
        { q: "Tarvitsenko Koreassa adapterin suomalaisille pistotulpille?", a: "Yleensä et – Manner-Euroopan pistotulpat sopivat useimmiten ilman adapteria. Tarkista kuitenkin INPUT-merkintä laturin tyyppikilvestä: 100–240 V tarkoittaa, että se toimii 220 V:n jännitteellä." },
      ],
    },
    {
      slug: "pyhapaivat-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Korean yleiset vapaapäivät: loppuvuosi 2026 ja vuosi 2027",
      description: "Korean viralliset vapaapäivät vuoden 2026 lopulle ja koko vuodelle 2027, mukaan lukien Seollal, Chuseok ja korvaavat vapaapäivät – sekä kaksi vuonna 2026 käyttöön otettua vapaapäivää.",
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "joukkoliikenne-t-money", "oleskelun-kesto-korea"],
      blocks: [
        {
          p: "Korean yleisistä vapaapäivistä säädetään laissa, ja kuukalenteria noudattavat vapaapäivät osuvat joka vuosi eri päiville. Hallitus julkaisee kunkin vuoden virallisen kalenterin virallisessa lehdessä. Kaksi vuodesta 2026 voimaan tullutta muutosta on tärkeitä: työn päivästä (1. toukokuuta) on tullut vapaapäivä, samoin kaikista kansallisista juhlapäivistä – näin myös perustuslain päivä (17. heinäkuuta) on jälleen vapaapäivä.",
        },
        { h2: "Loppuvuosi 2026" },
        { ul: ["Perjantai 25. joulukuuta — joulupäivä"] },
        { h2: "2027 (virallinen kalenteri)" },
        {
          ul: [
            "1. tammikuuta (pe) — uudenvuodenpäivä",
            "6.–8. helmikuuta (la–ma) — Seollal (kuukalenterin uusivuosi), korvaava vapaapäivä 9. helmikuuta (ti)",
            "1. maaliskuuta (ma) — itsenäisyysliikkeen päivä",
            "1. toukokuuta (la) — työn päivä, korvaava vapaapäivä 3. toukokuuta (ma)",
            "5. toukokuuta (ke) — lasten päivä",
            "13. toukokuuta (to) — Buddhan syntymäpäivä",
            "6. kesäkuuta (su) — kaatuneiden muistopäivä (ei korvaavaa vapaapäivää)",
            "17. heinäkuuta (la) — perustuslain päivä, korvaava vapaapäivä 19. heinäkuuta (ma)",
            "15. elokuuta (su) — vapautuksen päivä, korvaava vapaapäivä 16. elokuuta (ma)",
            "14.–16. syyskuuta (ti–to) — Chuseok",
            "3. lokakuuta (su) — kansakunnan perustamisen päivä, korvaava vapaapäivä 4. lokakuuta (ma)",
            "9. lokakuuta (la) — hangulin päivä, korvaava vapaapäivä 11. lokakuuta (ma)",
            "25. joulukuuta (la) — joulupäivä, korvaava vapaapäivä 27. joulukuuta (ma)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — virallinen kalenteri 2027, virallisen lehden kuulutus 2026-0078 (koreaksi)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Asetus julkisten viranomaisten vapaapäivistä (koreaksi)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Mitä odottaa Seollalin ja Chuseokin aikaan" },
        {
          p: "Kuukalenterin kaksi suurta juhlaa kestävät kumpikin kolme päivää, ja moni matkustaa silloin kotiseudulleen. Jos matkasi osuu tälle ajalle, varaa kuljetukset ja majoitus hyvissä ajoin. Laki määrää julkisten viranomaisten vapaapäivät ja jättää yksityisten yritysten työpäivät työlainsäädännön varaan: se, onko tietty kauppa tai ravintola auki, riippuu siis yrityksestä itsestään. Tarkista asia mieluiten etukäteen.",
        },
        {
          note: "Hallitus voi hallituksen päätöksellä lisätä tilapäisiä vapaapäiviä, joskus lyhyellä varoitusajalla. Jos sellainen julkistetaan vuodelle 2027, päivitämme tämän sivun.",
        },
      ],
      faq: [
        { q: "Milloin Chuseok on vuonna 2027?", a: "14.–16.9.2027 (tiistaista torstaihin) virallisessa lehdessä julkaistun virallisen kalenterin mukaan." },
        { q: "Milloin Seollal (kuukalenterin uusivuosi) on vuonna 2027?", a: "6.–8.2.2027, ja korvaava vapaapäivä on tiistaina 9. helmikuuta, koska yksi päivistä osuu sunnuntaille." },
      ],
    },
    {
      slug: "autolla-ajo-koreassa",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Autolla ajaminen Koreassa: kansainvälisellä ajokortilla, vuoden ajan",
      description: `Kansallinen ajokortti ei yksin riitä: matkailijat ajavat kansainvälisellä ajokortilla vuoden ajan maahantulosta. Oikeanpuoleinen liikenne, veren alkoholiraja ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "tupakointi-sahkosavukkeet-alkoholi", "hatanumerot-korea"],
      blocks: [
        {
          p: "Monia yllättävä sääntö: Koreassa et saa ajaa autoa pelkällä kansallisella ajokortillasi. Korean liikenneturvallisuusviranomainen (Road Traffic Authority) sanoo tämän nimenomaisesti.",
        },
        { h2: "Mitä vaaditaan" },
        {
          ul: [
            "Vuoden 1949 Geneven tieliikennesopimuksen tai vuoden 1968 Wienin tieliikennesopimuksen mukaisesti myönnetty kansainvälinen ajokortti (IDP), tai",
            "IDP tai ajokortti, joka tunnustetaan Korean ja myöntäjämaan välisen kahdenvälisen sopimuksen perusteella",
            "Se on voimassa vuoden Koreaan saapumispäivästä ja vain siinä mainituissa ajoneuvoluokissa",
            "Sillä voi vuokrata auton, mutta sillä ei saa kuljettaa ammattiajoneuvoa, kuten taksia tai vuokrattua kuorma-autoa",
          ],
        },
        {
          note: "Kotimaasi viranomaisilla voi olla tarkempia tietoja ajokorttisi tunnustamisesta. Tutustu myös oman ulkoministeriösi matkustustiedotteisiin ja tarkista asia autovuokraamosta tai Road Traffic Authoritylta ennen lähtöä.",
        },
        { source: { label: "Korean tieliikennelaki, 96 § (koreaksi)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — ulkomaiset ajokortit (koreaksi)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Auton vuokraaminen" },
        {
          p: "Korea Tourism Organizationin mukaan autovuokraamot vaativat IDP:n, passin ja kuljettajan nimissä olevan luottokortin, ja kuljettajien on oltava yli 21-vuotiaita. Jotkin haluavat nähdä myös kansallisen ajokortin, joten pidä se mukanasi. Kyse on vuokraamojen ehdoista, ei lakisääteisistä vaatimuksista; tarkista ne vuokraamosta, josta varaat.",
        },
        { source: { label: "Korea Tourism Organization — autolla ajaminen Koreassa", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Liikennesäännöt" },
        {
          ul: [
            "Liikenne on oikeanpuoleista",
            "Kaikkien ajoneuvossa olevien on käytettävä turvavyötä kaikilla istumapaikoilla; pienet lapset tarvitsevat turvaistuimen",
            `Veren alkoholiraja on ${BAC}, ja se koskee myös polkupyöräilyä. Poliisin pyynnöstä puhalluskokeeseen on osallistuttava`,
            "Moottoripyörän kuljettajan ja matkustajan on käytettävä kypärää",
            "Etäisyydet ilmoitetaan kilometreinä, nopeudet km/h",
          ],
        },
      ],
      faq: [
        { q: "Saanko ajaa autoa Koreassa kansallisella ajokortillani?", a: "En pelkällä sillä. Road Traffic Authorityn mukaan ulkomailla myönnetty ajokortti ei yksinään riitä. Matkailijat tarvitsevat Geneven tai Wienin sopimuksen mukaisen kansainvälisen ajokortin tai kahdenvälisen sopimuksen perusteella tunnustetun ajokortin." },
        { q: "Kuinka kauan kansainvälinen ajokortti on voimassa Koreassa?", a: "Vuoden Koreaan saapumispäivästä (Korean tieliikennelaki, 96 §)." },
      ],
    },
    {
      slug: "terveydenhoito-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Terveydenhoito Koreassa: maksat itse – siksi tarvitset vakuutuksen",
      description: "Matkailijat eivät kuulu Korean kansalliseen sairausvakuutukseen. Sairaalat, joissa on tulkkeja, oikeat puhelinnumerot ja miksi matkavakuutus on tärkeä.",
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "hatanumerot-korea", "laakkeet-matkalla"],
      blocks: [
        { h2: "Ei julkista turvaa matkailijoille" },
        {
          p: "Korean kansallinen sairausvakuutus (National Health Insurance) kattaa ulkomaan kansalaiset vasta, kun he ovat rekisteröityneet maassa asuviksi (ulkomaalaisrekisteröinti) ja oleskelleet Koreassa tietyn ajan, tai jos he työskentelevät korealaiselle työnantajalle. Viisumivapaasti tai K-ETA:lla saapuva ei ole vakuutettu ja maksaa hoitonsa itse.",
        },
        {
          p: "Emme ole löytäneet sopimusta, joka antaisi matkailijoille maksutonta tai tuettua hoitoa Koreassa. Matkavakuutusta, joka kattaa myös kotiinkuljetuksen, suositellaan siksi painokkaasti. Omaa maatasi koskevat suositukset löydät oman ulkoministeriösi matkustustiedotteista.",
        },
        { source: { label: "Kansallinen sairausvakuutuslaki, 109 § (koreaksi)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Sairaalat, joissa on tulkkeja" },
        {
          p: "Monissa suurissa korealaisissa sairaaloissa on International Health Care Center, jonka henkilökunta puhuu englantia ja muita kieliä ja auttaa ajanvarauksessa ja hoidossa. Korea Tourism Organization julkaisee luettelon, jossa ovat muun muassa Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital ja Seoul St. Mary's. Ne ovat avoinna arkisin virka-aikaan – öisin ja viikonloppuisin käänny päivystyksen puoleen.",
        },
        { source: { label: "Korea Tourism Organization — hätätilanteet ja kansainväliset klinikat", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Mihin numeroon soittaa" },
        {
          ul: [
            "119 — ambulanssi (ja pelastuspalvelu)",
            "1339 — Korean tartuntatautiviranomainen (KDCA), joka palvelee ympäri vuorokauden sairauksia koskevissa kysymyksissä ja epäillyn tartuntataudin yhteydessä. Se ei ole ambulanssinumero. Ulkomaan kansalaiset saavat apua kolmenvälisellä puhelulla numeron 1330 tai 1345 kautta",
            "1330 — Korea Travel Helpline, tulkkaus ja matkailuneuvonta (+82-2-1330 ulkomailta)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — puhelinpalvelu 1339 (koreaksi)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Mukana tuotavat lääkkeet ovat erillinen kysymys: eräisiin tavallisiin reseptilääkkeisiin tarvitaan lupa ennen matkaa. Katso lääkkeiden mukaan ottamista käsittelevä sivu.",
        },
      ],
      faq: [
        { q: "Onko hoito Koreassa matkailijoille maksutonta?", a: "Ei. Lyhytaikaiset matkailijat eivät kuulu Korean kansalliseen sairausvakuutukseen ja maksavat hoitonsa itse; matkavakuutusta suositellaan siksi painokkaasti." },
        { q: "Onko 1339 hätänumero?", a: "Ei ambulanssia varten. 1339 on tartuntatautiviranomaisen linja sairauksia koskeviin kysymyksiin ja epäiltyihin tartuntoihin. Ambulanssin saat numerosta 119." },
      ],
    },
    {
      slug: "hatanumerot-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Hätänumerot Koreassa: 112, 119 ja apua englanniksi",
      description: "112 poliisille, 119 pelastuspalvelulle ja ambulanssille. Mitkä linjat tarjoavat tulkkausta (suomea ei ole), Emergency Ready -sovellus ja puhelimen hälytykset.",
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-koreaan", "terveydenhoito-korea", "puhelin-ja-sim-kortti"],
      blocks: [
        { h2: "Numerot" },
        {
          ul: [
            "112 — poliisi",
            "119 — pelastuspalvelu ja ambulanssi",
            "1339 — tartuntatauteja koskevat kysymykset (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: matkailuneuvonta, tulkkaus ja valitukset puhelimitse tai chatissa (+82-2-1330 ulkomailta)",
            "1345 — Korean oikeusministeriön Immigration Contact Center (+82-2-1345 ulkomailta)",
          ],
        },
        { source: { label: "Korea Tourism Organization — hätätilanteet", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Apua omalla kielelläsi" },
        {
          ul: [
            "1345: korea, kiina ja englanti klo 9–22; vietnam, thai, japani, mongolia, indonesia/malaiji, ranska, bengali, urdu, venäjä, nepali, khmer, burma, saksa, espanja, filipino, arabia ja sinhala klo 9–18. Suomi ei ole kielten joukossa: suosittelemme englantia. Puhelut ovat maksullisia",
            "112: maaliskuusta 2024 lähtien poliisin linja on tarjonnut englannin- ja kiinankielistä tulkkausta ympäri vuorokauden kolmenvälisenä puheluna",
            "1330: Korea Tourism Organization ilmoittaa kieliksi englannin, japanin, kiinan, venäjän, vietnamin, thain, malaijin ja indonesian – ei suomea",
            "119 ottaa vastaan ilmoituksia myös tekstiviestillä, kuvan tai videon kanssa – hyödyllistä, kun puhuminen on vaikeaa",
          ],
        },
        { source: { label: "Korean Culture and Information Service — ympärivuorokautinen tulkkaus numerossa 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (koreaksi)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Emergency Ready -sovellus ja puhelimen hälytykset" },
        {
          p: "Korean hallituksen Emergency Ready -sovellus näyttää katastrofihälytykset, väestönsuojat, lähimmät päivystykset ja poliisiasemat sekä ensiapuohjeet. Korea Tourism Organizationin mukaan se on saatavilla 22 kielellä, muun muassa englanniksi, kiinaksi, saksaksi ja ranskaksi. Tästä riippumatta kiireellisimmät tekstiviestinä kaikkiin alueen puhelimiin lähetettävät hätätiedotteet ilmoittavat helmikuusta 2024 lähtien katastrofin tyypin ja maanjäristyksen voimakkuuden myös englanniksi, ei vain koreaksi.",
        },
        { source: { label: "Korea Tourism Organization — hyödyllisiä sovelluksia ja palveluja", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Korean sisä- ja turvallisuusministeriö — englanti hätätiedotteissa 28.2.2024 (koreaksi)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Väestönsuojeluharjoitukset" },
        {
          p: "Koreassa järjestetään säännöllisesti väestönsuojeluharjoituksia: sireenit soivat, liikenne pysähtyy ja ihmiset ohjataan väestönsuojiin, usein metroasemille tai maanalaisiin pysäköintihalleihin. Matkustajille annetut suositukset löydät oman ulkoministeriösi matkustustiedotteista.",
        },
        {
          note: "Hukkasitko jotakin? Poliisi ylläpitää löytötavaraportaalia lost112.go.kr koreaksi, englanniksi, japaniksi ja kiinaksi.",
        },
      ],
      faq: [
        { q: "Mikä on hätänumero Koreassa?", a: "112 poliisille, 119 pelastuspalvelulle ja ambulanssille." },
        { q: "Onko Koreassa suomenkielistä neuvontapuhelinta?", a: "Ei. Immigration Contact Center 1345 tai Korea Travel Helpline 1330 eivät tarjoa palvelua suomeksi; suosittelemme englantia. Poliisin linja 112 tarjoaa tulkkausta ympäri vuorokauden englanniksi ja kiinaksi." },
      ],
    },
  ],
};
