import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31 december 2027"; // = F.exemptionUntilExtended
const REQUIRED_FROM = "1 januari 2028"; // = dagen efter F.exemptionUntilExtended
const DECISION = "72 timmar"; // = F.decisionTypical
const USD_APPROX = "cirka 7–8 amerikanska dollar"; // = F.feeUsdApprox
const STAY_RANGE = "30 till 90 dagar"; // = F.stayRange
const STAY_SE = "90 dagar"; // = F.stayByCountry.sweden
const CHECKED = "19 december 2026";

/**
 * スウェーデン語（/sv/）。読者＝スウェーデンのパスポート保持者。
 *
 * ⚠️ スウェーデンは K-ETA の一時免除の対象（2027-12-31 まで延長・2026-11-23 公式告知、2026-12-19 確認）。
 *    読者にとっての事実は「いまは要らない。2028年1月1日以降は、再延長がなければ要る見込み」。
 *    「今すぐ申請」と書かない。任意申請は選択肢として触れるだけ。
 * ⚠️ 滞在日数はK-ETAでは決まらない。スウェーデン旅券は F.stayByCountry.sweden（90日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体はスウェーデン政府の渡航情報と同じ「du」の丁寧な案内文。
 */
export const sv: LangContent = {
  code: "sv",
  htmlLang: "sv",
  label: "Svenska",
  audience: "Sverige",
  meta: {
    title: `Med svenskt pass behövs ingen K-ETA till och med ${EXEMPT_UNTIL} – och sedan?`,
    description: `För svenska pass är kravet på K-ETA tillfälligt upphävt till och med ${EXEMPT_UNTIL}. Därefter väntas kravet återinföras om undantaget inte förlängs igen: ${F.fee}, giltighet ${F.validYears} år.`,
  },
  header: {
    site: "K-ETA-guide",
    tagline: "Sydkorea · Elektroniskt resetillstånd (K-ETA)",
    official: "Officiell webbplats",
  },
  hero: {
    eyebrow: "Sydkorea · Elektroniskt resetillstånd · K-ETA",
    h1Before: "Med svenskt pass ",
    h1Highlight: "behövs ingen K-ETA",
    h1After: " just nu",
    lead: `Sydkorea har tillfälligt upphävt kravet på K-ETA för ett antal länder, däribland Sverige. Undantaget har förlängts till och med ${EXEMPT_UNTIL}. Fram till dess kan du resa utan att ansöka. Från och med ${REQUIRED_FROM} väntas kravet gälla igen, om undantaget inte förlängs ytterligare: ${F.fee}, giltighet ${F.validYears} år.`,
    ctaPrimary: "Kontrollera på den officiella webbplatsen",
    ctaSecondary: "Behöver jag det nu?",
    disclaimer: "Oberoende guide · ingen koppling till Sydkoreas regering · Uppdaterad",
    imageAlt: "Svängt tak på ett koreanskt palats med Seouls skyline i bakgrunden",
  },
  stats: [
    { v: "Ingen ansökan", l: `till och med ${EXEMPT_UNTIL}`, s: "gäller svenska pass" },
    { v: F.fee, l: "Avgift därefter", s: USD_APPROX },
    { v: `${F.validYears} år`, l: "Giltighet", s: "flera inresor" },
    { v: DECISION, l: "Besked", s: "ansök i god tid" },
  ],
  whatIs: {
    h2: "Behöver jag en K-ETA nu? Ja eller nej?",
    p1: `Nej. Som en del av sina turistsatsningar har Sydkorea upphävt kravet på K-ETA för flera länder, och undantaget har förlängts mer än en gång. Genom det officiella meddelandet den 23 november 2026 förlängdes det till och med ${EXEMPT_UNTIL}. Fram till dess reser du med svenskt pass utan K-ETA.`,
    p2: `Undantaget är dock tillfälligt. Om det inte förlängs igen gäller kravet på ansökan på nytt från och med ${REQUIRED_FROM}. Sverige finns med på den lista över undantagna länder som Republiken Koreas ambassad har publicerat. Den slutliga kontrollen är ändå den popup-ruta som visas på ${F.officialHost} när du skannar passets personuppgiftssida i den officiella ansökan.`,
  },
  features: [
    {
      h: "Du kan ändå ansöka",
      p: "Även den som är undantagen kan ansöka frivilligt. Den praktiska fördelen är att du med en K-ETA inte behöver fylla i ankomstkortet. Avgiften ska ändå betalas och återbetalas inte, så du får själv avgöra om det är värt det.",
    },
    {
      h: "K-ETA avgör inte hur länge du får stanna",
      p: `Tillståndet gäller endast ombordstigningen. Hur länge du får vistas i landet beror på den viseringsfrihet som gäller för ditt medborgarskap (i regel ${STAY_RANGE}; för svenska pass ${STAY_SE}). Beslutet om inresa fattas av gränskontrollen.`,
    },
    {
      h: "Endast de officiella kanalerna är äkta",
      p: `Ansökan görs enbart på ${F.officialHost} och i den officiella appen. Den statliga avgiften är ${F.fee}. Webbplatser som tar betydligt mer betalt är mellanhänder.`,
    },
  ],
  eligibility: {
    h2: "Vad du bör göra nu",
    lead: "Svaret beror på ditt pass och ditt inresedatum. Undantaget har redan förlängts mer än en gång. Republiken Koreas ambassad har publicerat listan över undantagna länder och Sverige finns med på den. Den slutliga bekräftelsen är popup-rutan som visas när du skannar passet i den officiella ansökan (webbplats eller app).",
    th: ["Din situation", "Behövs K-ETA?", "Vad du bör göra", "Kostnad"],
    rows: [
      [
        `Svenskt pass, inresa senast ${EXEMPT_UNTIL}`,
        "Nej",
        "Du kan resa. Den som vill slippa ankomstkortet kan ansöka frivilligt",
        "0 utan ansökan",
      ],
      [
        `Inresa från och med ${REQUIRED_FROM}`,
        "Troligen ja",
        `Kontrollera strax före avresan på ${F.officialHost} om undantaget har förlängts, och ansök annars i god tid`,
        F.fee,
      ],
      [
        "Viseringsfritt land som inte är undantaget från K-ETA",
        "Ja",
        `Ansökan på ${F.officialHost}`,
        F.fee,
      ],
      ["Pass utan viseringsfrihet", "Ej tillämpligt", "Visering krävs, inte K-ETA", "enligt viseringen"],
    ],
    note: `Listan över de 22 undantagna länderna och regionerna har publicerats av Republiken Koreas ambassad och omfattar Sverige. Siffran 67, som ofta nämns, avser enligt de officiella vanliga frågorna de viseringsfria länder och regioner som omfattas av K-ETA, inte de undantagna. Det officiella förlängningsmeddelandet räknar inte upp länderna: den som är undantagen får en popup-ruta när passets personuppgiftssida skannas i ansökan på ${F.officialHost}. Kontrollerat ${CHECKED}.`,
  },
  steps: {
    h2: "Så går ansökan till när den behövs",
    items: [
      {
        h: "Kontrollera först om du är undantagen",
        p: `Undantaget gäller till och med ${EXEMPT_UNTIL}. När du påbörjar ansökan på ${F.officialHost} eller i den officiella appen och skannar passets personuppgiftssida visar en popup-ruta om du är undantagen.`,
      },
      {
        h: "Använd den officiella webbplatsen eller appen",
        p: `Endast ${F.officialHost} och den officiella appen är äkta kanaler. Den statliga avgiften är ${F.fee}; högre priser innehåller en avgift för att fylla i formuläret åt dig.`,
      },
      {
        h: "Ladda upp foto och betala",
        p: "Ange passuppgifter, ett ansiktsfoto och uppgifter om resan, och betala sedan med kort. Alla uppgifter måste stämma exakt med passet.",
      },
      {
        h: "Res först när du har fått beskedet",
        p: `Handläggningen tar normalt upp till ${DECISION}, utan garanti. Ansök inte samma dag som du reser. Ett beviljat tillstånd garanterar inte heller inresa.`,
      },
    ],
    cta: `Till ${F.officialHost}`,
  },
  rules: {
    h2: "Vad som är tillåtet och inte",
    allowedH: "Tillåtet",
    allowed: [
      "Turism och besök hos familj och vänner",
      "Kortare affärsärenden som möten och konferenser",
      "Flera inresor under giltighetstiden",
      "Frivillig ansökan för att slippa ankomstkortet",
    ],
    deniedH: "Inte tillåtet",
    denied: [
      "Att arbeta mot ersättning i Sydkorea",
      "Att stanna längre än viseringsfriheten tillåter",
      "Att använda K-ETA i stället för visering (utan viseringsfrihet krävs fortfarande visering)",
      "Att ansöka via inofficiella webbplatser i tron att det går snabbare",
    ],
  },
  border: {
    h2: "Vid ankomsten",
    p: "Res med samma pass som du ansökte med: tillståndet är elektroniskt kopplat till det passet och du behöver inte skriva ut något. Hur länge du får stanna beror på viseringsfriheten; beslutet fattas av gränskontrollen och en beviljad K-ETA garanterar inte inresa. Den som har en K-ETA behöver inte fylla i ankomstkortet; den som saknar K-ETA, även undantagna medborgare, fyller i det (även i elektronisk form). Därför ansöker en del resenärer även under undantaget.",
  },
  faq: {
    h2: "Vanliga frågor",
    items: [
      {
        q: "Behöver jag en K-ETA nu med svenskt pass?",
        a: `Nej. Kravet är upphävt för Sverige och andra länder till och med ${EXEMPT_UNTIL}. Fram till dess reser du utan ansökan. Sverige finns med på den lista över undantagna länder som Republiken Koreas ambassad har publicerat; den slutliga kontrollen är popup-rutan som visas när du skannar passet i den officiella ansökan på ${F.officialHost}.`,
      },
      {
        q: `Vad händer efter ${EXEMPT_UNTIL}?`,
        a: `Om undantaget inte förlängs igen gäller kravet på ansökan på nytt från och med ${REQUIRED_FROM}. Undantaget har redan förlängts flera gånger, så utgången är inte säker. Den som reser kring det datumet bör kontrollera saken i god tid.`,
      },
      {
        q: "Varför ansöker vissa trots undantaget?",
        a: "Därför att man med en K-ETA inte behöver fylla i ankomstkortet. Avgiften ska ändå betalas, och det är det enda som behöver vägas in.",
      },
      {
        q: "Vad kostar K-ETA?",
        a: `Den statliga avgiften är ${F.fee} (${USD_APPROX}) och betalas med kort i ansökan. Betydligt högre priser kommer från mellanhänder.`,
      },
      {
        q: "Hur länge gäller den?",
        a: `${F.validYears} år från utfärdandet, eller till passets sista giltighetsdag om den infaller tidigare. Under den tiden är flera inresor tillåtna.`,
      },
      {
        q: "Hur länge får jag stanna?",
        a: `Det avgörs inte av K-ETA utan av den viseringsfrihet som gäller för ditt medborgarskap (i regel ${STAY_RANGE}; för svenska pass anger den officiella webbplatsen ${STAY_SE}). Den faktiska vistelsetiden bestäms av gränskontrollen.`,
      },
      {
        q: "Är K-ETA en visering?",
        a: "Nej. Det är ett förhandstillstånd för den som redan får resa in utan visering. Utan viseringsfrihet krävs visering.",
      },
    ],
  },
  cta: {
    h2: "Kontrollera din situation på den officiella webbplatsen",
    p: `Endast ${F.officialHost} och den officiella appen är äkta kanaler. Den här guiden är oberoende och tar inte emot ansökningar.`,
    button: `Öppna ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Oberoende guide. Ingen koppling till Sydkoreas regering, migrationsmyndigheten eller ${F.officialHost}. Vi tar inte emot ansökningar: ansökan görs enbart via de officiella kanalerna.`,
  },
  ui: {
    updated: "Uppdaterad",
    backToTop: "Till början",
    languages: "Språk",
    articles: "Fler ämnen",
    readMore: "Läs mer",
    updatedLabel: "19 december 2026",
  },
  pages: [
    {
      slug: "keta-kostnad",
      title: "Vad kostar K-ETA – och behöver du betala?",
      description:
        "Den officiella avgiften, om du behöver betala under undantaget och varför vissa webbplatser tar betydligt mer betalt.",
      blocks: [
        { h2: "Före avgiften: behöver du ansöka alls?" },
        {
          p: `Svenska pass är för närvarande undantagna från K-ETA (till och med ${EXEMPT_UNTIL}). I de flesta fall behöver du därför varken ansöka eller betala. Klargör den frågan först och först därefter frågan om avgift.`,
        },
        { h2: "Den officiella avgiften när ansökan behövs" },
        {
          p: `Om ansökan behövs är avgiften ${F.fee} (${USD_APPROX}). Det är det belopp som betalas till den koreanska myndigheten. Det finns inga andra obligatoriska kostnader.`,
        },
        { h2: "Varför högre priser förekommer på nätet" },
        {
          p: `Webbplatser som tar betydligt mer betalt än ${F.fee} är i regel mellanhänder som tar betalt för att fylla i formuläret. Det gör varken handläggningen snabbare eller ett beviljande mer sannolikt.`,
        },
        {
          ul: [
            `Officiell webbplats: ${F.officialHost}`,
            "Det finns ingen officiell avgiftsbelagd snabbhandläggning",
            "Den som är undantagen men ändå ansöker betalar avgiften; enligt det officiella meddelandet är fördelen att ankomstkortet inte behövs",
          ],
        },
        {
          note: "Det dyraste misstaget är inte att välja fel leverantör, utan att betala utan att behöva. Kontrollera först, betala sedan.",
        },
      ],
    },
    {
      slug: "keta-dokument",
      title: "Vad som behövs för att ansöka om K-ETA",
      description: "De uppgifter som faktiskt efterfrågas och kraven på fotot.",
      blocks: [
        { h2: "Vad du behöver" },
        {
          ul: [
            "Ett giltigt pass (passnummer och sista giltighetsdag anges)",
            "Ett digitalt ansiktsfoto (laddas upp i ansökan)",
            "En e-postadress som du har tillgång till",
            "Boende i Korea (namn och adress)",
            "Ett betalningsmedel (kreditkort)",
          ],
        },
        { h2: "Krav på fotot" },
        {
          p: "Fotot ska vara nytaget, taget rakt framifrån och ha en enfärgad bakgrund. Enligt de officiella vanliga frågorna: i färg, i JPG-format, högst 20 MB, utan hatt, halsduk eller solglasögon, ansiktet rakt framifrån (cirka 75 % av bilden), ögonen öppna och riktade mot kameran. Säkrast är en vit vägg och jämnt ljus.",
        },
        { h2: "Om boendet ännu inte är bestämt" },
        {
          p: "Ange det planerade boendet. En senare ändring gör inte en redan utfärdad K-ETA ogiltig. Det viktiga är att inte lämna fältet tomt och inte ange en påhittad adress.",
        },
        {
          note: "Skriv namnet exakt som i passet. Vid avvikelser kan flygbolaget ha svårt att hitta tillståndet vid incheckningen.",
        },
      ],
    },
    {
      slug: "keta-handlaggningstid",
      title: "Hur lång tid tar K-ETA?",
      description:
        "Vad ”normalt inom 72 timmar” betyder i praktiken, vad som fördröjer handläggningen och varför det inte finns något snabbalternativ.",
      blocks: [
        { h2: "Den officiella uppgiften" },
        {
          p: `Enligt de officiella uppgifterna kommer beskedet normalt inom ${DECISION}. Det är en riktlinje, inte ett löfte. Under högsäsong kan det ta längre tid.`,
        },
        { h2: "Vad som fördröjer handläggningen" },
        {
          ul: [
            "Uppgifter som inte stämmer med passet",
            "Ett foto som inte uppfyller kraven och måste laddas upp på nytt",
            "En tidigare avvisning vid gränsen eller en överskriden vistelsetid",
            "Många ansökningar inför helger",
          ],
        },
        { h2: "Det finns ingen avgiftsbelagd snabbhandläggning" },
        {
          p: "Myndigheten erbjuder ingen snabbare handläggning. Den som marknadsför en sådan påskyndar i bästa fall sin egen ifyllnad av formuläret, men ändrar inte handläggningsordningen.",
        },
        {
          note: "Ansök inte dagen före avresan. Rätt tidpunkt är så snart resan är bestämd.",
        },
      ],
    },
    {
      slug: "keta-giltighet",
      title: "K-ETA:s giltighet och vad som gäller vid nytt pass",
      description:
        "Hur länge en utfärdad K-ETA kan användas, varför ett nytt pass gör den ogiltig och hur giltigheten skiljer sig från vistelsetiden.",
      blocks: [
        { h2: "Giltighetstid" },
        {
          p: `En K-ETA kan användas i ${F.validYears} år från utfärdandet och medger flera inresor under den tiden. Om passet går ut tidigare upphör K-ETA samtidigt med passet.`,
        },
        { h2: "Nytt pass, ny K-ETA" },
        {
          p: "Tillståndet är kopplat till passnumret. Efter förnyelse, förlust eller nyutfärdande kan den gamla K-ETA inte längre användas, och en ny ansökan måste göras med det nya passet. Det är lätt att förbise.",
        },
        { h2: "Giltighet är inte detsamma som vistelsetid" },
        {
          p: `De två blandas ofta ihop. De ${F.validYears} åren anger hur länge tillståndet kan användas, inte hur länge du får stanna vid varje inresa. Det avgörs av viseringsfriheten och är i regel ${STAY_RANGE}.`,
        },
        {
          note: "Hur många dagar som faktiskt beviljas avgörs av gränskontrollen vid ankomsten.",
        },
      ],
    },
    {
      slug: "keta-status",
      title: "Kontrollera status för K-ETA – om e-postmeddelandet inte kommer",
      description:
        "Hur du kontrollerar ansökans status och var du under inga omständigheter ska ange ditt passnummer.",
      blocks: [
        { h2: "Beskedet kommer via e-post" },
        {
          p: "När handläggningen är klar skickas ett meddelande. K-ETA är elektroniskt kopplad till passet och behöver inte skrivas ut. En skärmbild kan ändå vara bra att ha.",
        },
        { h2: "Om e-postmeddelandet inte kommer" },
        {
          ul: [
            "Kontrollera först skräppost- och reklammapparna",
            "Kontrollera att den angivna adressen inte innehåller stavfel",
            `Kontrollera status med ansökningsnumret på ${F.officialHost}`,
          ],
        },
        { h2: "Ange passnumret endast på den officiella webbplatsen" },
        {
          p: `Det enda stället där du ska ange ditt passnummer är ${F.officialHost}. Tredje parter som erbjuder en avgiftsbelagd ”statuskontroll” behövs inte, och de får tillgång till dina passuppgifter.`,
        },
        {
          note: "Vid incheckningen kontrollerar flygbolaget statusen direkt i det koreanska systemet. Det är därför ingen nackdel att sakna en utskrift.",
        },
      ],
    },
    {
      slug: "keta-fragor",
      title: "K-ETA: vanliga frågor",
      description: "Korta svar på de vanligaste frågorna från resenärer med svenskt pass.",
      checked: CHECKED,
      blocks: [
        { h2: "Behöver jag det nu eller inte?" },
        {
          p: `Sverige är för närvarande undantaget från K-ETA till och med ${EXEMPT_UNTIL}, efter den förlängning som meddelades den 23 november 2026; undantaget hade redan förlängts tidigare. Sverige finns med på den lista över undantagna länder som Republiken Koreas ambassad har publicerat; den slutliga bekräftelsen är popup-rutan som visas när du skannar passet i den officiella ansökan. Om undantaget inte förlängs igen krävs K-ETA från och med ${REQUIRED_FROM}.`,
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
        { h2: "Vad händer om jag ändå ansöker under undantaget?" },
        {
          p: "Det är frivilligt och medför inga nackdelar. Avgiften ska betalas och återbetalas inte; enligt det officiella meddelandet är fördelen att du inte behöver lämna något ankomstkort. Redan utfärdade K-ETA gäller till sitt utgångsdatum.",
        },
        { h2: "Är K-ETA en visering?" },
        {
          p: "Nej. Det är ett elektroniskt förhandstillstånd. Även med tillstånd är det gränskontrollen som beslutar om inresa.",
        },
        { h2: "Hur länge får jag stanna?" },
        {
          p: `Det bestäms av viseringsfriheten, i regel ${STAY_RANGE}; för svenska pass anger den officiella webbplatsen ${STAY_SE}. K-ETA i sig fastställer inte den tiden.`,
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Behövs den vid mellanlandning?" },
        {
          p: "Om du inte reser in i landet och inte lämnar transitområdet behövs den i regel inte. Den som lämnar flygplatsen reser in i landet, och då gäller inresevillkoren.",
        },
        { h2: "Får jag arbeta?" },
        {
          p: "Nej. Turism, besök och kortare affärsärenden är tillåtna, men inte förvärvsarbete.",
        },
      ],
    },
    {
      slug: "om-oss",
      title: "Om oss och om webbplatsen",
      description: "Vem som driver den här oberoende guiden till Sydkoreas K-ETA.",
      blocks: [
        { h2: "Utgivare" },
        {
          p: "Detta är en oberoende guide till Sydkoreas elektroniska resetillstånd (K-ETA). Vi är ingen myndighet och har ingen koppling till Sydkoreas regering eller migrationsmyndighet. Utgivare: MediaX Co., Ltd. (Japan). Kontakt: webmaster@mediax.biz",
        },
        { h2: "Vad vi inte gör" },
        {
          ul: [
            "Vi tar inte emot ansökningar.",
            "Vi tar inte ut några ansökningsavgifter.",
            "Vi ger ingen juridisk eller migrationsrättslig rådgivning.",
          ],
        },
        { h2: "Om uppgifternas riktighet" },
        {
          p: "All information bygger på officiella publikationer per angivet datum. Reglerna ändras; den officiella webbplatsen gäller alltid. Uppgifter om fel tas tacksamt emot och rättas.",
        },
      ],
    },
    {
      slug: "integritet",
      title: "Integritetspolicy",
      description: "Vilka uppgifter webbplatsen behandlar, varför och vilka rättigheter du har.",
      blocks: [
        { h2: "Översikt" },
        {
          p: "Webbplatsen består av statiska informationssidor. Den har ingen registrering, ingen försäljning och samlar inte in passuppgifter. Personuppgifter behandlas endast i den utsträckning som är tekniskt nödvändig.",
        },
        { h2: "Serverloggar" },
        {
          p: "Webbplatsen levereras via Cloudflare Pages. Vid besök registreras IP-adress, datum och tid, begärd adress och webbläsaruppgifter, för stabil drift och för skydd mot angrepp.",
        },
        { h2: "Kakor och statistik" },
        {
          p: "Vi använder inga reklamkakor och inga spårningsskript från tredje part. Om besöksmätning införs i framtiden beskrivs den först i detta avsnitt.",
        },
        { h2: "Externa länkar" },
        {
          p: "Sidorna länkar till officiella webbplatser, där deras egna integritetspolicyer gäller.",
        },
        { h2: "Kontakt" },
        { p: "Frågor om integritet: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "villkor",
      title: "Användarvillkor",
      description: "De villkor som gäller för användningen av informationen på webbplatsen.",
      blocks: [
        { h2: "Syfte" },
        {
          p: "Innehållet är allmän information om Sydkoreas K-ETA. Det utgör inte juridisk eller migrationsrättslig rådgivning och skapar inget uppdragsförhållande.",
        },
        { h2: "Ingen hantering av ansökningar" },
        {
          p: "Vi är varken mellanhand eller myndighet. Ansökningar görs enbart via de officiella kanalerna; vi tar inte emot formulär, avgifter eller passuppgifter.",
        },
        { h2: "Ansvar" },
        {
          p: "Vi strävar efter att hålla informationen aktuell och korrekt, men kan inte garantera att den är fullständig och felfri. Vi ansvarar för skador till följd av användningen endast vid uppsåt eller grov oaktsamhet.",
        },
        { h2: "Upphovsrätt" },
        {
          p: "Texter och grafik är skyddade av upphovsrätt. Fullständig återgivning utan tillstånd är inte tillåten; korta citat med källangivelse och länk är uttryckligen välkomna.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "keta-undantag-2027",
      title: `Undantaget från K-ETA förlängt till och med ${EXEMPT_UNTIL} – det här behöver svenska resenärer veta`,
      description:
        "Bakgrunden till undantaget, hur länge det gäller och hur du bör göra om resan infaller kring slutdatumet.",
      checked: CHECKED,
      blocks: [
        {
          p: `Sydkorea har upphävt kravet på K-ETA för ett antal länder, däribland Sverige. Genom det officiella meddelandet den 23 november 2026 förlängdes undantaget med ytterligare ett år, från 1 januari 2027 till och med ${EXEMPT_UNTIL} (koreansk tid). Under den perioden kan innehavare av svenskt pass gå ombord utan K-ETA.`,
        },
        {
          source: {
            label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
            url: F.exemptionExtensionNoticeUrl,
          },
        },
        { h2: "Varför undantaget finns" },
        {
          p: "Det infördes för att locka fler besökare och har sedan dess förlängts mer än en gång. Det är alltså en tillfällig åtgärd: själva systemet har inte avskaffats.",
        },
        { h2: "Sverige finns med på listan över undantagna länder" },
        {
          p: "Förlängningsmeddelandet gäller de länder och regioner som för närvarande är undantagna, men räknar inte upp dem. Listan över de 22 undantagna länderna och regionerna har publicerats av Republiken Koreas ambassad och omfattar Sverige. Siffran 67, som ofta nämns, avser de viseringsfria länder och regioner som omfattas av K-ETA, inte de undantagna. Den slutliga kontrollen är fortfarande popup-rutan som visas på k-eta.go.kr när passets personuppgiftssida skannas.",
        },
        {
          source: {
            label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
            url: F.exemptionListUrl,
          },
        },
        { h2: "Var uppmärksam om resan infaller kring slutdatumet" },
        {
          ul: [
            `Inresa senast ${EXEMPT_UNTIL}: K-ETA behövs inte för närvarande`,
            `Inresa från och med ${REQUIRED_FROM}: om undantaget inte förlängs igen krävs ansökan på nytt`,
            "Resa kring slutdatumet: det är regeln som gäller på inresedagen som avgör, inte den som gällde när du bokade",
          ],
        },
        {
          note: `Undantaget och dess slutdatum kan ändras igen. Förlita dig inte på äldre blogginlägg, utan kontrollera på ${F.officialHost} strax före avresan.`,
        },
        { h2: "Om du vill ansöka trots undantaget" },
        {
          p: `Det går bra. Fördelen är att du inte behöver fylla i ankomstkortet vid ankomsten; avgiften på ${F.fee} ska ändå betalas och återbetalas inte. Redan utfärdade K-ETA gäller till sitt utgångsdatum. Det kan löna sig för den som vill slippa ett moment på flygplatsen; i övrigt finns det ingen anledning att ansöka.`,
        },
      ],
    },
    {
      slug: "ansoka-om-keta",
      title: "Så ansöker du om K-ETA: steg för steg och vanliga misstag",
      description: `De officiella kanalerna, avgiften på ${F.fee}, handläggningstiden och de misstag som faktiskt stoppar ansökningar.`,
      blocks: [
        {
          p: `När ansökan behövs görs den enbart på ${F.officialHost} eller i den officiella appen. Den statliga avgiften är ${F.fee} (${USD_APPROX}) och beskedet kommer normalt inom ${DECISION}.`,
        },
        { h2: "Vad du bör ha till hands" },
        {
          ul: [
            "Ett giltigt pass",
            "Ett ansiktsfoto som uppfyller kraven",
            "Boende och ungefärliga resdatum",
            "Ett kreditkort för betalning online",
          ],
        },
        { h2: "Vanliga misstag" },
        {
          ul: [
            "Namnet stavas annorlunda än i passet",
            "Fotot uppfyller inte kraven och avvisas",
            "En mellanhands webbplats tas för den officiella och en serviceavgift betalas",
            "Ansökan görs först en eller två dagar före avresan: vid manuell handläggning blir tiden knapp",
          ],
        },
        {
          note: `Den officiella adressen är ${F.officialHost}. I sökresultaten visas annonser från mellanhänder ofta högre upp: kontrollera adressen innan du anger personuppgifter.`,
        },
        { h2: "Efter beviljandet" },
        {
          p: "Tillståndet är elektroniskt kopplat till passet och behöver inte skrivas ut. Res med samma pass; efter byte av pass krävs en ny ansökan.",
        },
      ],
    },
    {
      slug: "vistelsens-langd-korea",
      title: "Hur länge du får stanna i Sydkorea – det avgörs inte av K-ETA",
      description:
        "Vistelsetiden beror på viseringsfriheten, inte på K-ETA. Så hänger de två ihop och därför är skillnaden viktig.",
      blocks: [
        {
          p: "Många sammanfattningar skriver ”med K-ETA 90 dagar”. Då blandas två saker ihop. K-ETA är förhandstillståndet för ombordstigning; vistelsetiden beror på den viseringsfrihet som gäller för ditt medborgarskap.",
        },
        { h2: "Skillnaden" },
        {
          ul: [
            `K-ETA:s giltighet: ${F.validYears} år, flera inresor`,
            `Tillåten vistelsetid per inresa: enligt viseringsfriheten, i regel ${STAY_RANGE}; för svenska pass anger den officiella webbplatsen ${STAY_SE}`,
            "Faktiskt beviljad vistelsetid: avgörs av gränskontrollen vid ankomsten",
          ],
        },
        {
          source: {
            label: "K-ETA — Eligible countries and allowed period of stay",
            url: F.stayByCountryUrl,
          },
        },
        { h2: "Varför de måste hållas isär" },
        {
          p: "Därför att viseringsfrihet fastställs och ändras mellan enskilda stater. Den som planerar en lång resa för att ”någon fick stanna i 90 dagar” tar en risk. Kontrollera vad som gäller för ditt pass innan du bokar.",
        },
        {
          note: "En beviljad K-ETA garanterar inte inresa. Vid ankomsten kan du ändå få frågor om returbiljett, boende och resans syfte.",
        },
      ],
    },
  ],
};
