import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * 英語ページの横展開（pt 版・2026-12-19）。構成は de-guides.ts / es-guides.ts と同じ。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ポルトガル旅券。一時免除の対象外（在ベルギー韓国大使館の22か国・地域一覧に無い）。
 *    搭乗前にK-ETAが必要（入国日に17歳以下・65歳以上、またはビザ所持者を除く）。「申請不要」に書き換えない。
 *    ブラジル旅券も免除対象外（1行だけ触れる）。
 * ⚠️ 免除の期限は F.exemptionUntilExtended（2027-12-31）。最終確認は申請時のポップアップ。
 */

/** Grafias localizadas. ⚠️ Os valores correspondem a FACTS (não introduzir outros números). */
const EXEMPT_UNTIL = "31 de dezembro de 2027"; // = F.exemptionUntilExtended
const DECISION = "72 horas"; // = F.decisionTypical
const USD_APPROX = "cerca de 7–8 dólares norte-americanos"; // = F.feeUsdApprox
const STAY_RANGE = "30 a 90 dias"; // = F.stayRange
const STAY_PORTUGAL = "90 dias seguidos, sem exceder 90 dias num período de 180 dias"; // = F.stayByCountry.portugal
const QUARANTINE_MAX_FINE = "5 milhões de wons (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `Lei de Prevenção de Doenças Animais Contagiosas (${F.quarantineLaw})`;

/** Verificado nas páginas oficiais a 15-11-2026 (= NEW_CHECKED das páginas em inglês) */
const CHECKED = "15 de novembro de 2026";
/** Páginas que referem a data da isenção prorrogada (verificada a 19-12-2026) */
const CHECKED_EXEMPTION = "19 de dezembro de 2026";
const ADDED = "2026-12-19";

/** Frase-padrão para leitores com passaporte português (não isentos). */
const PT_REQUIRED = `Com passaporte português, a K-ETA é obrigatória antes do embarque, salvo se tiver ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais na data de entrada, ou se viajar com visto.`;

const SRC_PORTAL = { label: "K-ETA official portal", url: "https://www.k-eta.go.kr/portal/apply/index.do" };
const SRC_FAQ = { label: "K-ETA — Frequently asked questions", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=faq2" };
const SRC_FEE = { label: "K-ETA — Fee information", url: "https://www.k-eta.go.kr/portal/guide/viewetafeeinformation.do" };
const SRC_GUIDE = { label: "K-ETA — Application guide", url: "https://www.k-eta.go.kr/portal/guide/viewetaapplication.do" };
const SRC_RESTRICTION = { label: "K-ETA notice — Restriction on the number of applications", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=38748" };
const SRC_GMAIL = { label: "K-ETA notice — Delay in Gmail email reception", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=307497" };
const SRC_QIA = { label: "Animal and Plant Quarantine Agency — Rules for overseas travellers", url: "https://www.qia.go.kr/english/html/Animal_livestock/02AnimalLivestock_003-5.jsp" };
const SRC_EXTENSION = { label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)", url: F.exemptionExtensionNoticeUrl };
const SRC_EXEMPT_LIST = { label: "Embassy of the Republic of Korea in Belgium — Temporary K-ETA exemption (22 countries/regions)", url: F.exemptionListUrl };
const SRC_STAY = { label: "K-ETA — Eligible countries and permitted length of stay", url: F.stayByCountryUrl };

export const ptGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "o-que-e-a-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "O que é a K-ETA? A autorização de viagem da Coreia explicada",
    description:
      "A K-ETA é a autorização eletrónica de viagem da Coreia do Sul para viajantes isentos de visto: o que é, a quem se aplica e porque é obrigatória com passaporte português.",
    related: ["chegada-a-coreia", "preciso-de-keta", "duracao-estadia-coreia"],
    blocks: [
      {
        p: `A K-ETA (Korea Electronic Travel Authorization) é uma autorização em linha que os viajantes isentos de visto obtêm antes de voar para a Coreia do Sul. Custa ${F.fee} (${USD_APPROX}) e é válida durante ${F.validYears} anos.`,
      },
      { h2: "Com passaporte português, é necessária" },
      {
        p: `É neste ponto que muitos guias induzem em erro. A Coreia do Sul suspendeu temporariamente a obrigação da K-ETA para um conjunto de países e regiões até ${EXEMPT_UNTIL}, mas Portugal não está entre eles. ${PT_REQUIRED} O mesmo se aplica aos passaportes brasileiros: o Brasil também não consta da lista de isenção.`,
      },
      {
        note: `A lista dos 22 países e regiões isentos foi publicada pela Embaixada da Coreia na Bélgica, e Portugal não figura nela. A comunicação oficial da prorrogação não enumera os países: os viajantes isentos veem um aviso no ecrã quando digitalizam a página de dados do passaporte no pedido em ${F.officialHost}. Esse aviso é a verificação definitiva.`,
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Não é um visto" },
      {
        p: "A K-ETA não dá direito a entrar no país. Confirma que pode embarcar. A decisão sobre a entrada continua a caber à autoridade de fronteira à chegada, que a pode recusar.",
      },
      { h2: "Não determina quanto tempo pode permanecer" },
      {
        p: `A duração de estadia permitida resulta do regime de isenção de visto entre a Coreia e o seu país, normalmente ${STAY_RANGE}. Segundo a página oficial dos países elegíveis, para passaportes portugueses são ${STAY_PORTUGAL}. Dois viajantes no mesmo voo com a mesma K-ETA podem obter estadias diferentes, e a decisão final cabe ao agente de fronteira.`,
      },
      { source: SRC_STAY },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "preciso-de-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Preciso de K-ETA? Com passaporte português, sim",
    description:
      `Vários países estão isentos da K-ETA até ${EXEMPT_UNTIL}, mas Portugal não. Quem precisa de pedir a K-ETA, quem está dispensado e como verificar o seu passaporte.`,
    related: ["cartao-de-chegada-e-e-gates", "viajar-com-criancas", "isencao-keta-2027"],
    blocks: [
      {
        p: `Antes de mais, convém esclarecer uma questão: o seu passaporte está isento neste momento? A isenção temporária vigora até ${EXEMPT_UNTIL} e depende da nacionalidade, não do local de residência nem da companhia aérea. Não se aplica aos passaportes portugueses. ${PT_REQUIRED}`,
      },
      { h2: "Como proceder" },
      {
        ul: [
          `Faça o pedido apenas no sítio oficial (${F.officialHost}) ou na aplicação K-ETA. Segundo a comunicação oficial, os viajantes isentos veem um aviso no ecrã ao digitalizar a página de dados do passaporte; com passaporte português, esse aviso não deverá aparecer.`,
          "Conta o passaporte com que efetivamente viaja, não uma segunda nacionalidade que possa ter.",
          `Conclua o pedido antes da partida e com, pelo menos, ${DECISION} de antecedência.`,
          `Se tiver ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais na data de entrada, ou se viajar com visto, não precisa de K-ETA; nesse caso preenche o cartão de chegada.`,
        ],
      },
      { h2: "O que diz a lista oficial" },
      {
        p: "A isenção foi prorrogada e alterada mais de uma vez, e diferentes meios de comunicação apresentam números de países diferentes. A Embaixada da Coreia na Bélgica publicou a lista dos 22 países e regiões isentos: Portugal não figura nela, tal como o Brasil. A comunicação oficial da última prorrogação não enumera os países, remetendo para o aviso que surge ao digitalizar o passaporte no pedido oficial. Esse aviso é a verificação definitiva; uma lista copiada para um guia pode ficar desatualizada sem que ninguém dê por isso.",
      },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_EXTENSION },
      { h2: "Além da K-ETA, há mais a preparar" },
      {
        p: "Precisa também de um passaporte válido para a viagem, de um bilhete de continuação ou de regresso e de uma morada na Coreia. A alguns viajantes é pedida, além disso, uma declaração de entrada.",
      },
      {
        note: "Se viajar com visto (trabalho, estudos, estadia de longa duração), a K-ETA não lhe diz respeito. Existe apenas para a entrada sem visto.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "passaporte-e-dados",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "A sua K-ETA está associada a um passaporte",
    description:
      "A K-ETA fica ligada ao passaporte com que foi pedida. Um passaporte novo põe-lhe fim antecipadamente, e dados que não coincidem impedem o embarque no check-in.",
    related: ["chegada-a-coreia", "cartao-de-chegada-e-e-gates", "erros-comuns-keta"],
    blocks: [
      {
        p: `Uma K-ETA é válida durante ${F.validYears} anos, mas com uma condição que muitos ignoram: está associada ao passaporte com que foi pedida. Se esse passaporte for substituído, a autorização deixa de poder ser utilizada, ainda que os ${F.validYears} anos não tenham decorrido.`,
      },
      { h2: "Quando deve fazer novo pedido" },
      {
        ul: [
          "Renovou ou substituiu o passaporte",
          "Foi-lhe emitido um novo passaporte por perda ou dano",
          "Viaja com outra nacionalidade",
        ],
      },
      { h2: "Introduza os dados exatamente como estão impressos" },
      {
        ul: [
          "Os nomes tal como constam da zona de leitura ótica, não como os escreve habitualmente",
          "O número do passaporte carácter a carácter: 0 e O, 1 e I",
          "A nacionalidade que consta do passaporte, não o país de residência",
          "Uma fotografia que cumpra os requisitos",
        ],
      },
      { h2: "Um único canal oficial" },
      {
        p: `O pedido é feito apenas em ${F.officialHost}. A taxa é de ${F.fee}. Os sítios que cobram mais são intermediários com a sua própria margem, e introduzir o número do passaporte noutro local é um risco desnecessário.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Com passaporte português, a K-ETA é obrigatória: Portugal não está entre os países isentos até ${EXEMPT_UNTIL}. Esta página diz-lhe, portanto, diretamente respeito. A taxa paga não é reembolsada, seja qual for o resultado.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-isento-o-que-fazer",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Isenção da K-ETA até ${EXEMPT_UNTIL}: o que significa (e porque não abrange Portugal)`,
    description:
      "Várias nacionalidades não precisam da K-ETA por agora; Portugal não está na lista. Para os isentos, o pedido é voluntário e custa a taxa. O que continua a aplicar-se.",
    related: ["chegada-a-coreia", "cartao-de-chegada-e-e-gates", "isencao-keta-2027"],
    blocks: [
      {
        p: `Numerosos países estão temporariamente isentos da obrigação da K-ETA até ${EXEMPT_UNTIL}. Portugal não figura na lista de países isentos: ${PT_REQUIRED} Esta página tem apenas caráter informativo para quem viaja com passaporte português, por exemplo com companheiros de viagem de um país isento. Quem está isento não tem de fazer o pedido, mas pode fazê-lo: segundo a comunicação oficial, os viajantes isentos que pretendam beneficiar das vantagens de uma autorização K-ETA, como não ter de apresentar o cartão de chegada, podem pedi-la, sendo nesse caso cobrada a taxa.`,
      },
      { h2: "Primeiro verificar, depois pagar" },
      {
        p: "A comunicação oficial da prorrogação não enumera os países e regiões isentos; os viajantes isentos veem um aviso no ecrã ao digitalizar a página de dados do passaporte no pedido. A lista de 22 países e regiões isentos foi publicada num aviso da Embaixada da Coreia na Bélgica, e Portugal não está incluído. Os meios de comunicação têm indicado números diferentes de países isentos. O número 67, que surge em alguns artigos, é, segundo as perguntas frequentes oficiais, o número de países e regiões isentos de visto aos quais a K-ETA se aplica, e não o número de países isentos da K-ETA. Não confie num número lido num artigo: verifique o seu próprio passaporte no pedido oficial.",
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Se está isento e pede a K-ETA na mesma" },
      {
        ul: [
          `Paga ${F.fee} por algo de que não precisa`,
          "Não há reembolso",
          "A vantagem segundo a comunicação oficial: não tem de apresentar o cartão de chegada",
        ],
      },
      { h2: "O que continua a aplicar-se durante a isenção" },
      {
        ul: [
          "A duração de estadia permitida pelo regime de isenção de visto do respetivo país",
          "A declaração de quarentena e as respetivas sanções",
          "A franquia aduaneira",
          "O controlo da autoridade de fronteira à chegada",
        ],
      },
      {
        p: "A isenção poupa, portanto, um passo antes da partida. Não altera nada do que acontece depois da aterragem.",
      },
      { h2: "Quando a isenção terminar" },
      {
        p: `A isenção foi prorrogada mais de uma vez e vigora atualmente até ${EXEMPT_UNTIL}. Se não voltar a ser prorrogada, os viajantes desses países voltarão a precisar da K-ETA a partir de 1 de janeiro de 2028. Para quem viaja com passaporte português, nada muda: a K-ETA já é necessária hoje.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_FAQ },
      {
        note: "Com a K-ETA, a maior perda de dinheiro não vem da taxa, mas de pagar a um sítio intermediário por um pedido que poderia ter feito diretamente no sítio oficial, ou que nem sequer era necessário.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "fim-da-isencao",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `O que acontece quando a isenção terminar a ${EXEMPT_UNTIL}?`,
    description: `Vários países estão isentos da K-ETA até ${EXEMPT_UNTIL}; Portugal não. O que essa data significa e porque não altera nada para os passaportes portugueses.`,
    related: ["novidades-keta", "keta-isento-o-que-fazer", "isencao-keta-2027"],
    blocks: [
      {
        p: `A isenção atual é temporária e a data de fim anunciada é ${EXEMPT_UNTIL}. Portugal não está na lista de países isentos: com passaporte português, a K-ETA já é necessária e esta data não altera nada. Esta página destina-se a quem viaja com cidadãos de países isentos ou pretende compreender o calendário. Para esses viajantes, se a viagem estiver próxima dessa data, convém contar com o regresso da obrigação a partir de 1 de janeiro de 2028, e não com uma nova prorrogação.`,
      },
      { h2: "Que data conta" },
      {
        p: "O que conta é o dia em que chega à Coreia, não o dia da reserva nem o da partida do seu país. Um voo que aterre depois do fim da isenção exige a autorização, ainda que tenha descolado antes.",
      },
      { h2: "Se viajar perto da data-limite" },
      {
        ul: [
          `Se a chegada estiver próxima da data-limite, um viajante de um país isento deve pedir a K-ETA na mesma. É válida durante ${F.validYears} anos, pelo que um pedido desnecessário não se perde. Com passaporte português, o pedido é sempre necessário, seja qual for a data.`,
          "Não conte com um aviso da companhia aérea. A verificação é feita no dia da partida, demasiado tarde para mudar o que quer que seja.",
          "Consulte o portal oficial pouco antes da viagem: as prorrogações e alterações são anunciadas aí em primeiro lugar.",
        ],
      },
      {
        note: "A isenção já foi alterada várias vezes. A Embaixada da Coreia na Bélgica publicou a lista de países isentos, mas a comunicação da última prorrogação não a repete: se um passaporte está isento, indica-o um aviso no ecrã ao digitalizar a página de dados no pedido oficial. Considere as listas que encontrar noutros locais, incluindo resumos como este, como uma remissão para a página oficial e não como um substituto.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "erros-comuns-keta",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Erros frequentes no pedido da K-ETA e o que dizem as perguntas frequentes oficiais",
    description:
      "Sem correções após o envio, passaporte novo exige nova K-ETA, alterações à viagem têm de ser atualizadas: erros contra os quais as páginas oficiais da K-ETA advertem.",
    related: ["como-pedir-keta", "validade-keta", "keta-recusada", "documentos-keta"],
    blocks: [
      {
        p: "O sítio oficial da K-ETA não publica uma lista dos erros mais frequentes, e o K-ETA Center não comunica aos requerentes o motivo exato de uma recusa, porque os critérios são confidenciais. Publica, no entanto, umas perguntas frequentes detalhadas e várias comunicações. As páginas oficiais advertem expressamente contra cada um dos pontos seguintes.",
      },
      {
        note: "Com passaporte português, a K-ETA é obrigatória e esta página diz-lhe diretamente respeito.",
      },
      { h2: "1. Contar com a possibilidade de corrigir os dados após o envio" },
      {
        p: "Antes do envio, pode corrigir todos os dados. Depois, já não. Segundo as perguntas frequentes oficiais, os dados do passaporte (dados pessoais) não podem ser alterados após o envio, independentemente do resultado; nesse caso, deve apresentar um novo pedido com os dados corretos. A taxa já paga não é reembolsada, seja qual for o resultado.",
      },
      { h2: "2. Considerar válida uma autorização com dados errados" },
      {
        p: "Se os dados de uma K-ETA concedida não coincidirem com o passaporte (número do passaporte, nacionalidade, data de nascimento, etc.), poderá não conseguir embarcar no avião ou navio com destino à Coreia, ou a entrada poderá ser recusada. A recomendação oficial é verificar se tudo está correto antes de pagar.",
      },
      { h2: "3. Escrever o nome como o escreve habitualmente" },
      {
        ul: [
          "Os nomes devem ser introduzidos em caracteres latinos (inglês); não é possível introduzir caracteres especiais como o hífen (-)",
          "Segundo as perguntas frequentes, utilize a primeira linha da zona de leitura ótica (MRZ) na parte inferior da página de dados do passaporte",
          "Se o passaporte não separar apelidos e nome próprio, é admitido introduzir o nome completo exatamente como aparece na MRZ",
          "Se o passaporte indicar apenas o ano de nascimento (por exemplo, 1999-XX-XX), introduza 1999-00-00",
        ],
      },
      { h2: "4. Viajar com outro passaporte" },
      {
        p: "O passaporte do cartão de embarque, o passaporte com que entra na Coreia e o passaporte da autorização K-ETA têm de ser o mesmo. Se obtiver um passaporte novo, por mudança de nome, perda ou renovação, tem de fazer novo pedido, ainda que tivesse uma autorização para o passaporte anterior. Também é necessário novo pedido se mudarem a nacionalidade, o nome, o sexo, a data de nascimento, o número do passaporte, a data de validade do passaporte, a situação relativa a doenças infecciosas ou o registo criminal. Uma mudança de profissão, por si só, não exige novo pedido.",
      },
      { h2: "5. Não atualizar os dados da viagem" },
      {
        p: "Se, depois da autorização, mudarem o motivo da entrada, a morada de estadia, os contactos, a data prevista de chegada ou de partida ou os acompanhantes, segundo as instruções oficiais deve atualizá-los na página [Update Travel Information] do sítio da K-ETA. Caso contrário, poderá enfrentar uma recusa de entrada ou outros inconvenientes.",
      },
      { h2: "6. Pedir demasiado tarde" },
      {
        ul: [
          "Pedir depois do embarque ou já na Coreia pode levar à recusa da K-ETA ou a restrições de entrada",
          "Uma comunicação da K-ETA recomenda apresentar o pedido 1 a 2 meses antes da data prevista de entrada",
          `A apreciação demora normalmente até ${DECISION} e pode prolongar-se se houver muitos pedidos`,
          "Os pedidos são tratados por ordem de chegada; não existe tratamento urgente",
          "Um formulário guardado provisoriamente é eliminado automaticamente se não voltar a abri-lo no prazo de 7 dias",
        ],
      },
      { h2: "7. Voltar a pedir repetidamente após uma recusa" },
      {
        p: "Quem apresentar 3 ou mais pedidos num período de 6 meses só poderá voltar a pedir 6 meses após o dia em que foi comunicado o resultado do primeiro pedido. Esta regra não se aplica a um novo pedido apresentado porque os dados pessoais foram mal introduzidos: número do passaporte, nome, data de nascimento, sexo, nacionalidade, fotografia, etc. Se tiver de viajar durante o período de bloqueio, a comunicação oficial remete para um pedido de visto numa embaixada ou consulado da Coreia.",
      },
      { h2: "8. Uma fotografia que não cumpre os requisitos" },
      {
        ul: [
          "A cores, em formato JPG, com 20 MB no máximo",
          "Sem acessórios como chapéu, cachecol ou óculos de sol",
          "Rosto inteiro, de frente, ocupando cerca de 75 % da imagem, olhos abertos e a olhar diretamente para a câmara",
          "É permitido vestuário religioso, mas o rosto tem de estar bem visível da testa ao queixo",
        ],
      },
      { h2: "9. Um endereço de correio eletrónico onde o resultado pode não chegar" },
      {
        p: "Uma comunicação da K-ETA refere atrasos na receção de mensagens para utilizadores do Gmail e pede que se utilize outro endereço. Acrescenta que serviços norte-americanos como outlook.com e hotmail.com podem sofrer os mesmos atrasos.",
      },
      { h2: "10. Um pagamento que não é concluído" },
      {
        p: "Se surgir um erro 3DS (autenticação do titular do cartão), segundo as perguntas frequentes deve contactar a entidade emissora do cartão. A página das taxas indica que o pagamento pode falhar se o cartão tiver os pagamentos no estrangeiro bloqueados.",
      },
      { h2: "11. Supor que o local de residência determina a elegibilidade" },
      {
        p: "O que conta é a nacionalidade que consta da página de dados do passaporte. O local de residência, o local de partida, um visto de um país terceiro e a situação vacinal não têm influência.",
      },
      { h2: "Duas coisas que não são erros de forma" },
      {
        ul: [
          "Dados falsos: um pedido com dados falsos pode ser recusado ou revogado a qualquer momento, mesmo depois da autorização, e pode dar lugar a sanções ou restrições de entrada",
          "Usar a K-ETA para trabalhar ou estudar: o emprego, os estudos e qualquer outra atividade remunerada exigem um visto emitido por uma embaixada ou consulado da Coreia",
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
      { q: "Posso corrigir a minha K-ETA depois de a enviar?", a: "Não. Os dados só podem ser corrigidos antes do envio. Se os dados do passaporte estiverem errados, segundo as perguntas frequentes oficiais deve apresentar um novo pedido com os dados corretos." },
      { q: "Preciso de uma nova K-ETA se mudar de emprego?", a: "Não. Segundo as perguntas frequentes oficiais, uma mudança de profissão não exige novo pedido. Um passaporte novo, um nome novo ou outra nacionalidade, pelo contrário, exigem." },
      { q: "Porque foi recusada a minha K-ETA?", a: "O K-ETA Center não comunica o motivo exato, porque os critérios são confidenciais. Se pretender entrar na Coreia, as perguntas frequentes remetem para um pedido de visto numa embaixada ou consulado da Coreia." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "app-oficial-keta",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "A aplicação oficial K-ETA: onde a obter e o que permite fazer",
    description:
      "O pedido só é feito em k-eta.go.kr ou na aplicação oficial K-ETA do Ministério da Justiça da Coreia. O que a aplicação permite fazer e o que não altera.",
    related: ["site-oficial-keta", "como-pedir-keta", "estado-keta", "erros-comuns-keta"],
    blocks: [
      {
        p: "Segundo o sítio oficial da K-ETA, o pedido só pode ser feito em www.k-eta.go.kr ou na aplicação móvel denominada K-ETA. A aplicação é um segundo acesso ao mesmo sistema, não um serviço distinto.",
      },
      {
        note: `Com passaporte português, a K-ETA é obrigatória e pode pedi-la nesta aplicação. Portugal não está entre os países isentos até ${EXEMPT_UNTIL}.`,
      },
      { h2: "Onde obter a aplicação" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Pesquise «K-ETA»",
          "No Google Play, o programador indicado é 법무부 (o Ministério da Justiça) e, na App Store, o fornecedor é Ministry of Justice",
          "A descrição na loja apresenta-a como aplicação oficial do Governo da República da Coreia e indica www.k-eta.go.kr como sítio oficial",
          `A transferência é gratuita. A taxa da K-ETA de ${F.fee} por pessoa é paga no pedido`,
        ],
      },
      {
        note: "Antes de instalar, verifique o nome do fornecedor. A aplicação oficial é do Ministério da Justiça da Coreia.",
      },
      { h2: "O que a aplicação facilita" },
      {
        p: "No sítio web, a fotografia do rosto e a imagem da página de dados do passaporte têm de ser carregadas, cada uma, em formato JPG com menos de 20 MB. Segundo as perguntas frequentes oficiais, na aplicação as dimensões e o tamanho do ficheiro são ajustados automaticamente.",
      },
      { h2: "O que mais pode fazer na aplicação" },
      {
        ul: [
          "Consultar o resultado em [K-ETA Application Results]",
          "Alterar os dados da viagem em [Update Travel Information], no separador [Application Results]",
          "Consultar o estado do pedido, segundo as perguntas frequentes no sítio web ou na aplicação",
        ],
      },
      { h2: "Se algo não funcionar" },
      {
        ul: [
          "Erros de pagamento no navegador do computador: uma comunicação oficial recomenda tentar com a aplicação K-ETA ou com o sítio móvel num dispositivo móvel",
          "Erros na aplicação: segundo uma comunicação oficial, elimine a aplicação K-ETA e volte a instalá-la",
          "Um erro 3DS (autenticação do titular do cartão): segundo as perguntas frequentes, contacte a entidade emissora do cartão",
        ],
      },
      { h2: "O que a aplicação não altera" },
      {
        ul: [
          `A taxa do pedido é de ${F.fee} por pessoa (${USD_APPROX}); pode acrescer uma comissão pelo pagamento em linha, normalmente de cerca de 3 %. As páginas oficiais não indicam outro preço para a aplicação`,
          `A apreciação demora normalmente até ${DECISION}, e não existe tratamento urgente para nenhum pedido`,
          `Uma K-ETA concedida é válida durante ${F.validYears} anos, seja qual for a via utilizada para a pedir`,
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
      { q: "A aplicação K-ETA é gratuita?", a: `A transferência é gratuita. A taxa do pedido da K-ETA de ${F.fee} por pessoa é cobrada no momento do pedido.` },
      { q: "É mais rápido pela aplicação do que pelo sítio web?", a: "As páginas oficiais nada dizem sobre isso. Os pedidos são tratados por ordem de chegada e não existe tratamento urgente." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "site-oficial-keta",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "O sítio oficial da K-ETA e como o reconhecer",
    description: `Peça a K-ETA apenas em www.k-eta.go.kr ou na aplicação oficial K-ETA. A Coreia não confiou o pedido a intermediários. A taxa: ${F.fee} por pessoa.`,
    related: ["app-oficial-keta", "custo-keta", "como-pedir-keta", "cartao-de-chegada-e-e-gates"],
    blocks: [
      {
        p: "Existem duas vias oficiais para fazer o pedido: o sítio web www.k-eta.go.kr e a aplicação móvel denominada K-ETA. O sítio oficial adverte contra intermediários de aparência semelhante e sítios de phishing que cobram taxas elevadas a pretexto de um pedido de K-ETA ou de um tratamento urgente.",
      },
      { h2: "Não há intermediários autorizados" },
      {
        p: "Segundo uma comunicação da K-ETA, o Governo da República da Coreia não confiou o serviço de pedido da K-ETA a nenhum intermediário, e foram detetados sítios não oficiais que cobram uma taxa de pedido mais elevada. O Serviço de Imigração da Coreia reiterou o aviso em agosto de 2025: nenhum intermediário foi mandatado, e os pedidos devem ser feitos através do sítio oficial ou da aplicação K-ETA.",
      },
      { h2: "O que o sítio oficial cobra" },
      {
        ul: [
          `${F.fee} por pessoa (${USD_APPROX})`,
          "Pode acrescer uma comissão pelo pagamento em linha, normalmente de cerca de 3 %",
          "Uma vez paga, a taxa não é reembolsada, seja qual for o resultado",
          "Cartões aceites: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay e Alipay+",
          "Para os pedidos apresentados depois de 3 de julho de 2023, às 9h00 (hora da Coreia), é enviado automaticamente um recibo para o endereço de correio eletrónico do requerente",
        ],
      },
      { h2: "Quanto tempo demora" },
      {
        p: `Segundo o sítio oficial, a apreciação demora normalmente até ${DECISION} e pode prolongar-se se for recebido um número inesperadamente elevado de pedidos. Os pedidos são tratados por ordem de chegada; não existe tratamento urgente.`,
      },
      { h2: "Quem gere o sítio e como contactar" },
      {
        ul: [
          "O sítio é gerido pelo Korea Electronic Travel Authorization (K-ETA) Center do Ministério da Justiça da República da Coreia",
          "Por regra, o K-ETA Center não presta atendimento telefónico nem presencial. As questões são enviadas através de [Ask Us], em coreano, inglês, tailandês ou russo",
          "O formulário de pedido e as comunicações importantes estão disponíveis em 10 línguas, mas os campos do pedido só aceitam inglês",
          "No sítio web, os utilizadores não registados podem incluir até mais 9 pessoas num pedido, e os registados até 1000",
        ],
      },
      { h2: "O e-Arrival card tem o seu próprio sítio oficial" },
      {
        p: `O Serviço de Imigração da Coreia adverte contra sítios falsos do e-Arrival card. O único sítio oficial para esse efeito é www.e-arrivalcard.go.kr; qualquer sítio que peça dados de pagamento para o efeito não é um serviço oficial. Com passaporte português e uma K-ETA concedida, não é necessário apresentar o cartão de chegada. Devem apresentá-lo, em linha neste sítio ou em papel, os viajantes portugueses que entrem sem K-ETA por terem ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais, ou por viajarem com visto.`,
      },
      {
        note: `Este guia é independente e não é um sítio oficial. Não recebemos pedidos nem pagamentos. Peça a K-ETA apenas em ${F.officialHost} ou na aplicação K-ETA.`,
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
      { q: "Existe algum intermediário da K-ETA oficialmente autorizado?", a: "Não. O Governo da Coreia declara que não confiou a nenhum intermediário o tratamento dos pedidos de K-ETA." },
      { q: "Posso telefonar para o K-ETA Center?", a: "Por regra, o K-ETA Center não presta atendimento telefónico nem presencial. Utilize [Ask Us] no sítio oficial." },
    ],
  },

  /* ── news ── */
  {
    slug: "novidades-keta",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Novidades da K-ETA: isenção prorrogada até ${EXEMPT_UNTIL} e alterações anteriores`,
    description: `A 23 de novembro de 2026 foi anunciada a prorrogação da isenção da K-ETA até ${EXEMPT_UNTIL}; Portugal não está abrangido. Alterações oficiais desde 2021.`,
    related: ["isencao-keta-2027", "perguntas-keta", "cartao-de-chegada-e-e-gates"],
    blocks: [
      {
        p: "Esta página reúne as alterações à K-ETA publicadas em páginas oficiais do Governo da Coreia, cada uma com a data indicada pela página oficial. É atualizada sempre que essas páginas são revistas; a data da última revisão figura acima.",
      },
      { h2: `23 de novembro de 2026: isenção prorrogada até ${EXEMPT_UNTIL}` },
      {
        ul: [
          `A isenção temporária foi prorrogada por mais um ano. O período prorrogado decorre de 1 de janeiro de 2027 a ${EXEMPT_UNTIL} (hora da Coreia)`,
          "A prorrogação aplica-se aos países e regiões atualmente isentos. A comunicação não os enumera; os viajantes isentos veem um aviso no ecrã ao digitalizar a página de dados do passaporte no pedido",
          "Os viajantes isentos podem, ainda assim, pedir a K-ETA e pagar a taxa, por exemplo para não terem de apresentar o cartão de chegada",
          "As K-ETA já concedidas continuam válidas até ao fim da sua validade. As taxas pagas não são reembolsadas",
        ],
      },
      {
        note: `Para os viajantes com passaporte português, esta prorrogação não muda nada: Portugal não está na lista de países isentos, e a K-ETA continua a ser obrigatória.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23 de dezembro de 2025: isenção prorrogada por todo o ano de 2026" },
      {
        ul: [
          "O Ministério da Justiça prorrogou a isenção temporária por mais um ano para promover o turismo; o período prorrogado abrangia todo o ano de 2026 (hora da Coreia)",
          "Os viajantes isentos que pretendessem beneficiar das vantagens de uma autorização K-ETA, como não apresentar o cartão de chegada, podiam pedi-la pagando a taxa",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Depois de ${EXEMPT_UNTIL}` },
      {
        p: "A comunicação de 23 de novembro de 2026 abrange até ao final de 2027 e não indica o que acontecerá depois. Se não houver nova prorrogação, os viajantes dos países isentos voltarão a precisar da K-ETA a partir de 1 de janeiro de 2028. Quem viajar nessa data ou depois deve consultar as comunicações da K-ETA pouco antes da partida.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Alterações anteriores" },
      {
        ul: [
          "1 de setembro de 2021: é introduzida a K-ETA",
          "1 de setembro de 2022: os viajantes dos então 112 países elegíveis para a K-ETA passam a precisar de uma K-ETA antes de embarcar num avião ou navio com destino a Jeju a partir do estrangeiro",
          "9 de janeiro de 2023: os titulares de passaportes diplomáticos e de serviço ficam isentos da K-ETA",
          `3 de julho de 2023: ficam isentos os viajantes sem visto com ${F.ketaChildMaxAge} anos ou menos e com ${F.ketaSeniorMinAge} anos ou mais, e a validade passa de 2 para ${F.validYears} anos. Para os pedidos apresentados a partir das 9h00 (hora da Coreia) desse dia, o recibo é enviado automaticamente por correio eletrónico`,
          "18 de março de 2024: é acrescentado «Tour (Incentive Travel)» como motivo de entrada, para viagens e reuniões de 10 ou mais pessoas pagas por uma empresa",
          "31 de agosto de 2025: o Serviço de Imigração da Coreia abre no aeroporto de Incheon um balcão de entrada próprio para viajantes de negócios estrangeiros, a título temporário até dezembro",
          "2026 (comunicação de 11 de março de 2026): o K-ETA Center informa de atrasos na receção de mensagens para utilizadores do Gmail e pede que se utilize outro endereço",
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
        note: "Não constam aqui a data em que começou a isenção temporária nem as datas das prorrogações anteriores a 2025. As comunicações mais antigas já não estão em k-eta.go.kr e não foi possível confirmar essas datas em nenhuma página oficial.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "visto-c3-curta-duracao",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "O visto de curta duração da Coreia (C-3): quando precisa de um visto em vez da K-ETA",
    description:
      "K-ETA recusada, bloqueio de pedidos, trabalho ou estudos: nesses casos, o caminho passa por um visto. As categorias do visto de curta duração C-3.",
    related: ["keta-recusada", "duracao-estadia-coreia", "erros-comuns-keta"],
    blocks: [
      {
        p: "A K-ETA existe apenas para os viajantes que podem entrar na Coreia sem visto. Em várias situações, as páginas oficiais da K-ETA remetem, em vez disso, para um visto pedido através de uma embaixada ou consulado da Coreia.",
      },
      { h2: "Quando precisa de um visto" },
      {
        ul: [
          "A sua K-ETA foi recusada: segundo as perguntas frequentes, peça então um visto na embaixada ou consulado da Coreia mais próximo",
          "Está sujeito ao bloqueio de pedidos (3 ou mais pedidos em 6 meses) e tem de viajar durante esse período",
          "Tenciona trabalhar, estudar ou exercer outra atividade remunerada",
          "A sua nacionalidade não está isenta de visto: a elegibilidade para a K-ETA depende da nacionalidade que consta da página de dados do passaporte. Não é o caso dos passaportes portugueses, que estão isentos de visto e, por isso, utilizam a K-ETA",
        ],
      },
      { h2: "Se já tem um visto" },
      {
        p: "Quem tem um visto coreano válido não precisa de K-ETA. Segundo as instruções oficiais, com um visto válido o estatuto de estadia e a respetiva duração regem-se por esse visto, independentemente de ter também uma K-ETA.",
      },
      { h2: "As categorias do visto de curta duração C-3" },
      {
        p: "No Korea Visa Portal, «Short Term Visit» consta para estadias de 90 dias ou menos e divide-se nestas categorias:",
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
        p: "O Visa Navigator descreve Short-Term General (C-3-1) como a categoria para visitas a familiares, jogos amigáveis, participação ou presença em eventos e reuniões, cultura e arte, formação geral, cursos, cerimónias religiosas, recolha de material científico e fins semelhantes. A atividade remunerada e o emprego não são permitidos.",
      },
      {
        p: "Os titulares de um APEC Business Travel Card recebem à entrada o estatuto Short-Term Business (C-3-4) e podem permanecer até 90 dias.",
      },
      { h2: "Como pedir" },
      {
        p: "O Visa Navigator indica três vias: o pedido através de uma representação da Coreia no estrangeiro, o pedido de um visto eletrónico e o pedido de uma confirmação de emissão de visto (Confirmation of Visa Issuance). A via disponível, os documentos necessários, a taxa e o prazo de tratamento dependem da nacionalidade e da embaixada ou consulado competente. Informe-se junto destes ou no Visa Navigator antes de apresentar o pedido.",
      },
      {
        note: "O Immigration Contact Center atende pelo +82-1345. O português não está entre as línguas disponíveis; recomenda-se o inglês, disponível das 9h00 às 22h00 (hora da Coreia).",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Preciso de K-ETA se tiver um visto coreano?", a: "Não. Segundo as perguntas frequentes oficiais, os titulares de um visto coreano válido não precisam de K-ETA." },
      { q: "Que documentos são necessários para um visto C-3?", a: "Depende da nacionalidade e da embaixada ou consulado da Coreia competente. Informe-se junto destes ou no Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-recusada",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA recusada: e agora?",
    description:
      "Uma recusa não significa automaticamente que não possa viajar, mas a via em linha fica fechada. Qual é, na prática, o passo seguinte.",
    related: ["visto-c3-curta-duracao", "erros-comuns-keta"],
    blocks: [
      {
        p: `A maioria dos pedidos é decidida no prazo de ${DECISION}. Se o resultado for uma recusa, na prática não pode entrar sem visto e tem de pedir um visto em alternativa.`,
      },
      {
        note: "Com passaporte português, a K-ETA é obrigatória, pelo que uma recusa o afeta diretamente: sem K-ETA nem visto, não poderá embarcar para a Coreia.",
      },
      { h2: "Voltar a pedir raramente ajuda" },
      {
        p: "Quem volta a apresentar os mesmos dados obtém, em regra, o mesmo resultado. Se algo foi mal introduzido, como um número de passaporte, uma data de nascimento ou um nome escrito de forma diferente da do passaporte, vale a pena corrigi-lo. Caso contrário, o caminho é pedir um visto numa representação da Coreia no estrangeiro.",
      },
      { h2: "Não viaje para tentar a sorte" },
      {
        p: "As companhias aéreas verificam a situação antes do embarque. Quem se apresenta no aeroporto com uma recusa no sistema é recusado logo no check-in, e não apenas na fronteira.",
      },
      {
        note: "Uma recusa é uma decisão sobre esse pedido concreto, não um bloqueio permanente. Um pedido de visto é apreciado separadamente e com base nos seus próprios documentos.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "transito-pela-coreia",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Escala na Coreia: precisa de K-ETA?",
    description:
      "A necessidade de K-ETA numa escala depende de passar ou não o controlo de entrada. Permanecer na zona de trânsito e entrar no país são coisas diferentes.",
    related: ["chegada-a-coreia", "liquidos-e-powerbanks", "aeroportos-coreia"],
    blocks: [
      {
        p: "Uma escala em Incheon é um dos motivos mais frequentes desta pergunta, e a resposta depende de um único ponto: sai da zona de trânsito internacional?",
      },
      { h2: "Se permanecer na zona de trânsito" },
      {
        p: "Quem permanece na zona de trânsito internacional e embarca num voo de ligação não entra na Coreia. Também não precisa, portanto, de autorização de entrada, porque não há entrada.",
      },
      { h2: "Se sair do aeroporto" },
      {
        p: "Quem passa o controlo de entrada, para levantar bagagem de porão, pernoitar fora do aeroporto ou visitar a cidade entre dois voos, entra no país. Nesse caso conta a K-ETA (ou uma isenção em vigor, para os países isentos), exatamente como numas férias.",
      },
      { h2: "Com escalas longas, a questão complica-se" },
      {
        ul: [
          "Bagagem que não está despachada até ao destino final obriga a entrar no país",
          "Uma escala com noite num hotel fora do aeroporto é uma entrada",
          "Uma mudança de terminal que obrigue a passar de novo o controlo de entrada é uma entrada",
        ],
      },
      {
        note: `Esclareça isto antes de reservar, e não no balcão de ligações. Com passaporte português, se houver a possibilidade de sair do aeroporto, peça a K-ETA com antecedência e tenha a autorização consigo: é válida durante ${F.validYears} anos e, por isso, não se desperdiça.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "controlo-fronteirico-chegada",
    enSlug: "border-questions",
    added: ADDED,
    title: "O que acontece à chegada à Coreia",
    description:
      "O controlo de entrada, a quarentena e a alfândega são três controlos distintos. Quem sabe o que cada um pergunta passa em dez minutos em vez de uma hora.",
    related: ["chegada-a-coreia", "cartao-de-chegada-e-e-gates", "medicamentos-em-viagem"],
    blocks: [
      {
        p: "Os passageiros que chegam passam por três controlos, a cargo de três autoridades diferentes. Cada um pergunta coisas diferentes e tem os seus próprios formulários.",
      },
      { h2: "1. Controlo de entrada" },
      {
        ul: [
          "Quanto tempo e onde vai ficar",
          "Se tem bilhete de continuação ou de regresso",
          "O motivo da visita",
          "Impressões digitais e uma fotografia do rosto, para a maioria dos viajantes que chegam",
        ],
      },
      {
        p: "É aqui que se fixa a duração de estadia permitida. Uma K-ETA válida, obrigatória com passaporte português, leva-o até este balcão; não decide o resultado.",
      },
      { h2: "2. Quarentena" },
      {
        p: `A Coreia controla os viajantes que chegam para detetar produtos de origem animal e vegetal. Não é uma formalidade: quem não os declara arrisca, nos termos da ${QUARANTINE_LAW}, uma coima de até ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Alfândega" },
      {
        p: `Todos os viajantes apresentam uma declaração sobre os seus bens pessoais. As mercadorias acima da franquia de ${F.customsGoodsAllowance} têm de ser declaradas.`,
      },
      { h2: "O que convém ter preparado antes da aterragem" },
      {
        ul: [
          "A morada completa do alojamento na Coreia",
          "Os dados do voo de continuação",
          "Uma resposta honesta à pergunta sobre alimentos e plantas na bagagem",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Em caso de dúvida sobre se algo deve ser declarado, declare-o. Quem declara algo que afinal é permitido não tem de recear qualquer sanção.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "quarentena-alimentos",
    enSlug: "quarantine",
    added: ADDED,
    title: "Quarentena na Coreia: carne, plantas e a coima por não declarar",
    description: `Quem não declara produtos de origem animal ou vegetal à chegada à Coreia arrisca uma coima de até ${QUARANTINE_MAX_FINE}.`,
    related: ["chegada-a-coreia", "medicamentos-em-viagem", "franquias-aduaneiras-coreia"],
    blocks: [
      {
        p: "A Coreia reforçou consideravelmente a quarentena na fronteira devido à peste suína africana e a outras epizootias. Os produtos de carne na bagagem são uma das vias de propagação destas doenças, e as regras são aplicadas à chegada.",
      },
      { h2: "A sanção" },
      {
        p: `Quem não apresenta a declaração de quarentena pode ser punido, nos termos da ${QUARANTINE_LAW}, com uma coima de até ${QUARANTINE_MAX_FINE}. A coima aplica-se à falta de declaração, e não apenas às mercadorias que se revelem proibidas.`,
      },
      { h2: "O que deve declarar" },
      {
        ul: [
          "Carne e produtos de carne de qualquer tipo, incluindo curados, secos ou em conserva",
          "Laticínios e ovos",
          "Fruta fresca, legumes, sementes e frutos secos",
          "Plantas, terra e objetos com terra agarrada",
          "Animais vivos e tudo o que tenha sido utilizado com animais",
        ],
      },
      { h2: "O que os viajantes consideram inofensivo e não é" },
      {
        ul: [
          "Enchidos ou carne seca comprados no aeroporto de partida",
          "Comida caseira preparada pela família",
          "Carne desidratada nas embalagens de massa instantânea",
          "Fruta do avião",
        ],
      },
      { h2: "A regra que o mantém em segurança" },
      {
        p: "Declarar não custa nada. Se a mercadoria for permitida, fica com ela; se não for, é destruída e o assunto fica resolvido. A coima aplica-se a quem não declara, pelo que o silêncio nunca é a melhor opção.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "franquias-aduaneiras-coreia",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Franquias aduaneiras à entrada na Coreia",
    description: `A franquia geral é de ${F.customsGoodsAllowance}, com limites próprios para álcool, tabaco e perfume. Os menores de ${F.customsAgeMin} anos não têm franquia de álcool nem de tabaco.`,
    related: ["chegada-a-coreia", "dinheiro-e-gorjetas", "reembolso-impostos-coreia", "tabaco-vape-alcool"],
    blocks: [
      {
        p: "A alfândega e a quarentena são coisas distintas. A quarentena pergunta se uma mercadoria representa um risco sanitário; a alfândega, se há direitos a pagar. Ambas são declaradas à chegada, e passar um controlo não significa ter cumprido o outro.",
      },
      { h2: "As franquias" },
      {
        ul: [
          `Mercadorias em geral: um valor total de ${F.customsGoodsAllowance}`,
          `Álcool: até ${F.customsAlcoholLitres} litros no total e ${F.customsAlcoholValue}, calculados à parte da franquia geral`,
          `Tabaco: ${F.customsCigarettes} cigarros`,
          `Perfume: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Limite de idade" },
      {
        p: `Os viajantes com menos de ${F.customsAgeMin} anos, contados pelo ano de nascimento e não pela data de aniversário, não têm franquia de álcool nem de tabaco. É aqui que falham as famílias que contam aproveitar a franquia de um adolescente.`,
      },
      { h2: "Se ultrapassar o limite" },
      {
        p: "Declare. Os direitos e impostos são calculados sobre o excedente. Não declarar as mercadorias acima da franquia é um problema à parte, independente do próprio imposto, e mais caro.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "As compras em lojas francas no trajeto para a Coreia também contam para a franquia. Comprá-las na zona de segurança não as isenta.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "saida-e-reentrada",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Sair da Coreia e voltar com a mesma K-ETA",
    description: `Uma K-ETA é válida durante ${F.validYears} anos para várias entradas; não é preciso pedi-la para cada viagem. O que é fixado de novo em cada entrada é a duração da estadia.`,
    related: ["chegada-a-coreia", "reembolso-impostos-coreia", "liquidos-e-powerbanks"],
    blocks: [
      {
        p: `Uma K-ETA é válida durante ${F.validYears} anos e para várias entradas. As saídas breves da Coreia com regresso não exigem, portanto, novo pedido. Cada entrada é, contudo, apreciada separadamente, e a autoridade de fronteira fixa de cada vez a duração de estadia permitida.`,
      },
      {
        note: `Com passaporte português, precisa da K-ETA também para estas viagens e pode reutilizar a mesma enquanto for válida. Segundo a página oficial dos países elegíveis, a estadia para passaportes portugueses é de ${STAY_PORTUGAL}.`,
      },
      { source: SRC_STAY },
      { h2: "O que não volta a zero" },
      {
        ul: [
          "A própria isenção de visto: um regime de 30 dias não se transforma numa estadia permanente com entradas repetidas",
          "A validade da sua K-ETA: continua a terminar na data original",
          "O registo da forma como a utilizou até agora",
        ],
      },
      { h2: "As visitas repetidas chamam a atenção" },
      {
        p: "Como a maioria dos países, a Coreia trata a entrada sem visto como uma entrada para fins de visita. Quem sai durante alguns dias e regressa sempre que a duração de estadia expira fica registado no sistema, e a autoridade de fronteira pode recusar a entrada mesmo com uma K-ETA válida.",
      },
      { h2: "O que convém ter preparado ao reentrar" },
      {
        ul: [
          "Um bilhete de continuação ou de regresso",
          "A morada do alojamento na Coreia",
          "Algo que demonstre que regressará ao seu país: trabalho, estudos, família",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "autorizacoes-de-viagem-comparadas",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Que autorização de viagem precisa? NZeTA, eVisitor, K-ETA, ESTA e as restantes comparadas",
    description:
      "Nomes parecidos, regras muito diferentes. Que sistema se aplica a cada destino, quanto custa e que erros resultam de os confundir.",
    related: ["custo-keta", "duracao-estadia-coreia", "site-oficial-keta"],
    blocks: [
      {
        p: "Vistas de fora, as autorizações eletrónicas de viagem parecem intermutáveis. Não são. Cada país gere o seu próprio sistema, com a sua própria lista de países elegíveis, o seu próprio preço e a sua própria conceção do que é o documento: algumas são vistos e outras, expressamente, não.",
      },
      {
        p: `Esta página mostra o que é cada uma. Para a Coreia do Sul é a K-ETA, que custa ${F.fee}.`,
      },
      {
        note: "Há uma regra válida em todo o lado: o pedido é feito no sítio web do governo em causa, e nenhum intermediário pode acelerar uma decisão. Os sítios que cobram várias vezes a taxa oficial preenchem por si o mesmo formulário.",
      },
      { h2: "Coreia do Sul: K-ETA" },
      {
        p: `Custa ${F.fee} e é válida durante ${F.validYears} anos. Várias nacionalidades estão temporariamente isentas até ${EXEMPT_UNTIL}, mas Portugal não está entre elas: com passaporte português, a K-ETA é necessária. O tempo que pode permanecer é fixado pelo regime de isenção de visto da sua nacionalidade, e não pela própria K-ETA: normalmente ${STAY_RANGE}.`,
      },
      { h2: "Nova Zelândia: NZeTA" },
      {
        p: "Uma autorização prévia para passaportes isentos de visto, e não um visto. O custo tem duas partes: uma taxa de pedido e uma contribuição separada para a conservação da natureza e o turismo. É por isso que os montantes totais variam consoante a fonte.",
      },
      { h2: "Austrália: eVisitor ou ETA" },
      {
        p: "A Austrália utiliza dois sistemas, consoante o passaporte. O eVisitor (subclass 651) é um visto e é gratuito. A ETA (subclass 601) é a alternativa paga e é pedida na aplicação oficial.",
      },
      { h2: "Reino Unido: ETA" },
      {
        p: "Aplica-se a visitas de até 6 meses ao Reino Unido, Jersey, Guernsey e Ilha de Man. O GOV.UK indica um custo de 20 £. É pedida através do serviço oficial.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Estados Unidos: ESTA, e Canadá: eTA" },
      {
        p: "Ambos gerem sistemas comparáveis para viajantes isentos de visto. Não indicamos aqui as respetivas taxas porque, à data da redação desta página, não foi possível confirmar os montantes em vigor nas fontes oficiais, e um preço desatualizado é pior do que nenhum. Verifique-os diretamente nos sítios oficiais, e apenas aí.",
      },
      {
        ul: [
          "Estados Unidos: esta.cbp.dhs.gov",
          "Canadá: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Os erros que realmente custam dinheiro" },
      {
        ul: [
          "Supor que uma autorização cobre uma viagem por vários países. Cada destino tem de ser considerado separadamente, incluindo uma escala em que saia do aeroporto.",
          "Supor que é um visto. Algumas são, outras não, e a diferença determina o que pode fazer no destino.",
          "Supor que o preço é o preço. Vários sistemas cobram uma contribuição adicional ou um montante diferente consoante a via de pedido.",
          "Pedir através de um intermediário pago na convicção de que será mais rápido. É o mesmo formulário e a mesma decisão.",
        ],
      },
      { h2: "Verifique o seu próprio passaporte, não um resumo" },
      {
        p: "As listas de países elegíveis mudam, e quem tem dois passaportes obtém muitas vezes duas respostas diferentes. Cada um dos sistemas referidos oferece uma forma oficial de verificação. Utilize-a para o passaporte com que efetivamente viaja.",
      },
    ],
  },
];
