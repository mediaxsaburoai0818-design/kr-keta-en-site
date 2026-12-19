import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31 de dezembro de 2027"; // = F.exemptionUntilExtended
const DECISION = "72 horas"; // = F.decisionTypical
const USD_APPROX = "cerca de 7–8 dólares norte-americanos"; // = F.feeUsdApprox
const STAY_RANGE = "entre 30 e 90 dias"; // = F.stayRange
const STAY_PT = "90 dias seguidos, sem exceder 90 dias num período de 180 dias"; // = F.stayByCountry.portugal
const CHECKED = "19 de dezembro de 2026";

const SRC_EXTENSION = {
  label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
  url: F.exemptionExtensionNoticeUrl,
};
const SRC_LIST = {
  label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
  url: F.exemptionListUrl,
};
const SRC_STAY = {
  label: "K-ETA — Eligible countries and allowed period of stay",
  url: F.stayByCountryUrl,
};

/**
 * ポルトガル語（/pt/・欧州ポルトガル語）。読者＝ポルトガルのパスポート保持者。
 *
 * ⚠️ ポルトガルは K-ETA 一時免除の22か国・地域に**入っていない**（在ベルギー韓国大使館の一覧・2026-12-19確認）。
 *    読者にとっての事実は「ポルトガル旅券なら搭乗前に K-ETA が必要」（17歳以下・65歳以上〔入国日基準〕、査証所持者を除く）。
 *    独・伊版の「いまは不要」を書き写さない。2027-12-31 の免除延長は読者には関係しない一般情報として扱う。
 * ⚠️ ブラジルも免除対象外（1行のみ）。滞在日数は F.stayByCountry に無いので書かない。
 * ⚠️ 滞在日数は F.stayByCountry.portugal（連続90日・180日中90日以内）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文体は非人称中心の欧州ポルトガル語。
 */
export const pt: LangContent = {
  code: "pt",
  htmlLang: "pt-PT",
  label: "Português",
  audience: "Portugal",
  meta: {
    title: "Com passaporte português precisa de K-ETA antes do embarque — taxa, prazos e exceções",
    description: `Com passaporte português é necessária uma K-ETA antes do embarque para a Coreia do Sul: Portugal não consta da lista de países isentos. Taxa oficial ${F.fee}, validade de ${F.validYears} anos, pedido apenas em ${F.officialHost}.`,
  },
  header: {
    site: "Guia K-ETA",
    tagline: "Coreia do Sul · Autorização eletrónica de viagem (K-ETA)",
    official: "Site oficial",
  },
  hero: {
    eyebrow: "Coreia do Sul · Autorização eletrónica de viagem · K-ETA",
    h1Before: "Com passaporte português ",
    h1Highlight: "precisa de K-ETA",
    h1After: " antes do embarque",
    lead: `A Coreia do Sul suspendeu temporariamente a K-ETA para alguns países e regiões até ${EXEMPT_UNTIL}, mas Portugal não consta dessa lista. Com passaporte português, a K-ETA deve ser obtida antes do embarque, salvo se, na data de entrada, tiver ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais, ou se viajar com visto. Taxa oficial: ${F.fee}; validade: ${F.validYears} anos.`,
    ctaPrimary: "Pedir no site oficial",
    ctaSecondary: "Preciso mesmo de K-ETA?",
    disclaimer: "Guia independente · sem ligação ao Governo sul-coreano · Atualizado em",
    imageAlt: "Telhado curvo de um palácio coreano com o horizonte de Seul ao fundo",
  },
  stats: [
    { v: "Obrigatória", l: "antes do embarque", s: "para passaportes portugueses" },
    { v: F.fee, l: "Taxa oficial", s: USD_APPROX },
    { v: `${F.validYears} anos`, l: "Validade", s: "entradas múltiplas" },
    { v: DECISION, l: "Decisão", s: `pedir com pelo menos ${DECISION} de antecedência` },
  ],
  whatIs: {
    h2: "Preciso de K-ETA com passaporte português? Sim ou não?",
    p1: `Sim. A Coreia do Sul suspendeu a obrigação de K-ETA para alguns países e regiões, no âmbito de medidas de promoção do turismo, e essa suspensão foi prorrogada mais de uma vez; pelo aviso oficial de 23 de novembro de 2026, vigora até ${EXEMPT_UNTIL}. Portugal, porém, não consta da lista de países isentos publicada pela embaixada da República da Coreia. Com passaporte português, é necessária uma K-ETA aprovada antes do embarque.`,
    p2: `Não precisa de K-ETA quem, na data de entrada, tenha ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais, nem quem viaje com visto. O pedido é feito apenas em ${F.officialHost} ou na aplicação oficial. A verificação definitiva é o aviso que surge no pedido oficial ao digitalizar a página de dados do passaporte: os passaportes isentos são aí assinalados. O mesmo se aplica aos passaportes brasileiros: o Brasil também não consta da lista de países isentos.`,
  },
  features: [
    {
      h: "Exceções: idade e visto",
      p: `A K-ETA não é exigida a quem, na data de entrada, tenha ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais, nem a quem entre com visto. Nestes casos preenche-se o cartão de chegada (também disponível em formato eletrónico).`,
    },
    {
      h: "A K-ETA não determina a duração da estadia",
      p: `Apenas permite o embarque. A duração da estadia depende do regime de isenção de visto aplicável à nacionalidade (em geral ${STAY_RANGE}; para passaportes portugueses, ${STAY_PT}); a decisão sobre a entrada cabe às autoridades de fronteira.`,
    },
    {
      h: "Só os canais oficiais são autênticos",
      p: `O pedido faz-se exclusivamente em ${F.officialHost} e na aplicação oficial. A taxa oficial é de ${F.fee}. Os sites que cobram valores sensivelmente mais elevados são intermediários.`,
    },
  ],
  eligibility: {
    h2: "O que fazer agora",
    lead: `A resposta depende do passaporte, da idade na data de entrada e do tipo de entrada. A embaixada da República da Coreia publicou a lista dos países e regiões isentos até ${EXEMPT_UNTIL}; Portugal não consta dessa lista. A confirmação definitiva é o aviso que surge no pedido oficial (site ou aplicação) ao digitalizar o passaporte.`,
    th: ["A sua situação", "Precisa de K-ETA?", "O que fazer", "Custo"],
    rows: [
      [
        "Passaporte português, entrada sem visto",
        "Sim",
        `Pedir em ${F.officialHost} ou na aplicação oficial, pelo menos ${DECISION} antes da partida`,
        F.fee,
      ],
      [
        `Passaporte português, ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais na data de entrada`,
        "Não",
        "Preencher o cartão de chegada (também em formato eletrónico); o pedido voluntário é possível",
        "0 sem pedido",
      ],
      [
        "Passaporte brasileiro, entrada sem visto",
        "Sim",
        `Pedir em ${F.officialHost}; o Brasil também não consta da lista de países isentos`,
        F.fee,
      ],
      [
        `Passaporte de um país isento (por exemplo, Espanha), entrada até ${EXEMPT_UNTIL}`,
        "Não",
        "Pode viajar; o pedido voluntário é possível",
        "0 sem pedido",
      ],
      ["Passaporte sem isenção de visto, ou viagem com visto", "Não aplicável", "É necessário um visto, não uma K-ETA", "conforme o visto"],
    ],
    note: `A lista dos 22 países e regiões isentos foi publicada pela embaixada da República da Coreia e não inclui Portugal. O número 67, frequentemente citado, corresponde, segundo as perguntas frequentes oficiais, aos países e regiões isentos de visto aos quais se aplica a K-ETA, e não aos países isentos dela. O aviso oficial de prorrogação não enumera os países: quem está isento recebe um aviso ao digitalizar a página de dados do passaporte no pedido em ${F.officialHost}. Verificado em ${CHECKED}.`,
  },
  steps: {
    h2: "O procedimento",
    items: [
      {
        h: "Confirmar se o pedido é necessário",
        p: `Com passaporte português, é necessário, salvo as exceções de idade e de visto. Ao iniciar o pedido em ${F.officialHost} ou na aplicação oficial e digitalizar a página de dados do passaporte, um aviso indica se o passaporte está isento.`,
      },
      {
        h: "Utilizar o site oficial ou a aplicação oficial",
        p: `Só ${F.officialHost} e a aplicação oficial são canais autênticos. A taxa oficial é de ${F.fee}; os preços mais elevados incluem uma comissão pelo preenchimento do formulário.`,
      },
      {
        h: "Carregar a fotografia e pagar",
        p: "Introduzir os dados do passaporte, uma fotografia do rosto e as informações da viagem e pagar com cartão. Todos os campos devem corresponder exatamente ao passaporte.",
      },
      {
        h: "Partir só depois de receber a decisão",
        p: `A análise demora, em regra, até ${DECISION}, sem garantia. Não deixe o pedido para o dia da partida; além disso, a autorização não garante a entrada.`,
      },
    ],
    cta: `Ir para ${F.officialHost}`,
  },
  rules: {
    h2: "O que é permitido e o que não é",
    allowedH: "Permitido",
    allowed: [
      "Turismo e visitas a familiares e amigos",
      "Compromissos profissionais curtos, como reuniões e conferências",
      "Entradas múltiplas durante o período de validade",
      "Dispensa do cartão de chegada para quem tem K-ETA",
    ],
    deniedH: "Não permitido",
    denied: [
      "Exercer atividade remunerada na Coreia do Sul",
      "Permanecer para além do período permitido pelo regime de isenção de visto",
      "Utilizar a K-ETA em vez de um visto (sem isenção de visto, o visto continua a ser necessário)",
      "Fazer o pedido em sites não oficiais por parecer mais rápido",
    ],
  },
  border: {
    h2: "À chegada",
    p: "Viaja-se com o mesmo passaporte utilizado no pedido: a autorização está associada eletronicamente a esse documento e não é necessário imprimir nada. A duração da estadia depende do regime de isenção de visto; a decisão cabe às autoridades de fronteira e uma K-ETA aprovada não garante a entrada. Quem tem K-ETA não precisa de preencher o cartão de chegada; quem não a tem (por exemplo, por exceção de idade ou por viajar com visto) preenche-o, também em formato eletrónico.",
  },
  faq: {
    h2: "Perguntas frequentes",
    items: [
      {
        q: "Com passaporte português preciso de K-ETA?",
        a: `Sim. Com passaporte português é necessária uma K-ETA antes do embarque, salvo se, na data de entrada, tiver ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais, ou se viajar com visto. Portugal não consta da lista de países isentos publicada pela embaixada da República da Coreia; a verificação definitiva é o aviso que surge ao digitalizar o passaporte no pedido oficial em ${F.officialHost}.`,
      },
      {
        q: `A isenção prorrogada até ${EXEMPT_UNTIL} não abrange Portugal?`,
        a: "Não. A prorrogação aplica-se apenas aos países e regiões que já estavam isentos, e Portugal não é um deles. Uma eventual alteração só deve ser tida em conta quando constar de um aviso oficial.",
      },
      {
        q: "Com que antecedência devo fazer o pedido?",
        a: `Logo que a viagem esteja decidida e, no mínimo, ${DECISION} antes da partida. A decisão chega em regra dentro desse prazo, sem garantia, e não existe procedimento acelerado.`,
      },
      {
        q: "Quanto custa a K-ETA?",
        a: `A taxa oficial é de ${F.fee} (${USD_APPROX}), paga com cartão no pedido. Preços sensivelmente mais elevados provêm de intermediários.`,
      },
      {
        q: "Durante quanto tempo é válida?",
        a: `${F.validYears} anos a contar da emissão, ou até ao fim da validade do passaporte, se esta ocorrer antes. Durante esse período são permitidas entradas múltiplas.`,
      },
      {
        q: "Quanto tempo posso ficar?",
        a: `Não é a K-ETA que o determina, mas o regime de isenção de visto aplicável à nacionalidade (em geral ${STAY_RANGE}; para passaportes portugueses, o site oficial indica ${STAY_PT}). A duração efetiva é decidida pelas autoridades de fronteira.`,
      },
      {
        q: "A K-ETA é um visto?",
        a: "Não. É uma autorização prévia para quem já pode entrar sem visto. Sem isenção de visto, é necessário um visto.",
      },
    ],
  },
  cta: {
    h2: "Faça o pedido no site oficial",
    p: `Só ${F.officialHost} e a aplicação oficial são canais autênticos. Este guia é independente e não recebe pedidos.`,
    button: `Abrir ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Guia independente. Sem qualquer ligação ao Governo sul-coreano, às autoridades de imigração ou a ${F.officialHost}. Não recebemos pedidos: o pedido deve ser feito exclusivamente através dos canais oficiais.`,
  },
  ui: {
    updated: "Atualizado em",
    backToTop: "Voltar ao início",
    languages: "Idioma",
    articles: "Outros temas",
    readMore: "Ler mais",
    updatedLabel: "19 de dezembro de 2026",
  },
  pages: [
    {
      slug: "custo-keta",
      title: "Quanto custa a K-ETA — e onde se paga?",
      description:
        "A taxa oficial, quem a tem de pagar com passaporte português e por que razão alguns sites cobram valores muito superiores.",
      blocks: [
        { h2: "Antes da taxa: o pedido é obrigatório?" },
        {
          p: `Com passaporte português, sim: Portugal não consta da lista de países isentos, pelo que a K-ETA e a respetiva taxa são obrigatórias, salvo para quem, na data de entrada, tenha ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais, ou viaje com visto. Convém esclarecer primeiro este ponto e só depois a questão da taxa.`,
        },
        { h2: "A taxa oficial" },
        {
          p: `A taxa é de ${F.fee} (${USD_APPROX}). É o montante pago às autoridades coreanas. Não existem outros custos obrigatórios.`,
        },
        { h2: "Porque surgem preços mais elevados na internet" },
        {
          p: `Os sites que cobram valores sensivelmente superiores a ${F.fee} são, em regra, intermediários que cobram pelo preenchimento do formulário. Isso não torna a análise mais rápida nem a aprovação mais provável.`,
        },
        {
          ul: [
            `Site oficial: ${F.officialHost}`,
            "Oficialmente, não existe procedimento acelerado pago",
            "A taxa é paga uma única vez por cada K-ETA emitida e não é reembolsável",
          ],
        },
        {
          note: "O erro mais caro não é escolher o fornecedor errado, mas pagar a um intermediário ou viajar sem K-ETA quando ela é obrigatória. Primeiro confirma-se, depois paga-se no site oficial.",
        },
      ],
    },
    {
      slug: "documentos-keta",
      title: "O que é necessário para o pedido de K-ETA",
      description: "Os dados efetivamente pedidos e os requisitos da fotografia.",
      blocks: [
        { h2: "O que é necessário" },
        {
          ul: [
            "Um passaporte válido (introduzem-se o número e a data de validade)",
            "Uma fotografia digital do rosto (carregada no pedido)",
            "Um endereço de correio eletrónico acessível",
            "O alojamento na Coreia (nome e morada)",
            "Um meio de pagamento (cartão de crédito)",
          ],
        },
        { h2: "Os requisitos da fotografia" },
        {
          p: "A fotografia deve ser recente, de frente e com fundo uniforme. Segundo as perguntas frequentes oficiais: a cores, em formato JPG, com o máximo de 20 MB, sem chapéu, lenço ou óculos de sol, rosto de frente (cerca de 75 % da imagem), olhos abertos e dirigidos para a câmara. A opção mais segura é uma parede branca com luz uniforme.",
        },
        { h2: "Se o alojamento ainda não estiver definido" },
        {
          p: "Indique o alojamento previsto. Uma alteração posterior não invalida uma K-ETA já emitida. O importante é não deixar o campo vazio nem introduzir uma morada inventada.",
        },
        {
          note: "Escreva o nome exatamente como consta do passaporte. Se houver diferenças, a companhia aérea pode não encontrar a autorização no check-in.",
        },
      ],
    },
    {
      slug: "prazo-keta",
      title: "Quanto tempo demora a K-ETA?",
      description:
        "O que significa na prática «em regra, no prazo de 72 horas», o que atrasa a análise e porque não existe opção acelerada.",
      blocks: [
        { h2: "A indicação oficial" },
        {
          p: `Oficialmente, a decisão chega em regra no prazo de ${DECISION}. Trata-se de uma indicação, não de um compromisso. Em períodos de maior procura pode demorar mais.`,
        },
        { h2: "O que atrasa a análise" },
        {
          ul: [
            "Dados que não correspondem ao passaporte",
            "Uma fotografia não conforme que tem de ser carregada de novo",
            "Uma recusa de entrada anterior ou uma permanência além do prazo permitido",
            "Picos de pedidos antes de períodos de férias",
          ],
        },
        { h2: "Não existe procedimento acelerado pago" },
        {
          p: "As autoridades não oferecem uma análise acelerada. Quem a anuncia acelera, quando muito, o seu próprio preenchimento do formulário, mas não altera a ordem de análise.",
        },
        {
          note: `Não faça o pedido na véspera. Com passaporte português, o momento certo é logo que a viagem esteja decidida e, no mínimo, ${DECISION} antes da partida.`,
        },
      ],
    },
    {
      slug: "validade-keta",
      title: "Validade da K-ETA e o que acontece com um novo passaporte",
      description:
        "Durante quanto tempo se pode utilizar uma K-ETA emitida, porque um novo passaporte a faz caducar e em que difere da duração da estadia.",
      blocks: [
        { h2: "Período de validade" },
        {
          p: `Uma K-ETA pode ser utilizada durante ${F.validYears} anos a contar da emissão e permite entradas múltiplas nesse período. Se o passaporte caducar antes, a K-ETA caduca com ele.`,
        },
        { h2: "Novo passaporte, nova K-ETA" },
        {
          p: "A autorização está associada ao número do passaporte. Após uma renovação, perda ou nova emissão, a K-ETA anterior deixa de poder ser utilizada e é necessário um novo pedido com o novo passaporte. É um ponto que passa facilmente despercebido.",
        },
        { h2: "Validade não significa duração da estadia" },
        {
          p: `As duas coisas confundem-se com frequência. Os ${F.validYears} anos indicam durante quanto tempo a autorização pode ser utilizada, e não quanto tempo se pode ficar em cada entrada. Isso depende do regime de isenção de visto e é, em geral, ${STAY_RANGE}.`,
        },
        {
          note: "O número de dias efetivamente concedido é decidido pelas autoridades de fronteira à chegada.",
        },
      ],
    },
    {
      slug: "estado-keta",
      title: "Consultar o estado da K-ETA — se o e-mail não chegar",
      description:
        "Como verificar o estado do pedido e onde nunca se deve introduzir o número do passaporte.",
      blocks: [
        { h2: "A decisão chega por e-mail" },
        {
          p: "Concluída a análise, é enviada uma notificação. A K-ETA está associada eletronicamente ao passaporte e não é necessário imprimi-la. Uma captura de ecrã pode, ainda assim, ser útil.",
        },
        { h2: "Se o e-mail não chegar" },
        {
          ul: [
            "Verificar primeiro as pastas de spam e de promoções",
            "Confirmar que o endereço introduzido não tem erros de escrita",
            `Consultar o estado com o número do pedido em ${F.officialHost}`,
          ],
        },
        { h2: "O número do passaporte só se introduz no site oficial" },
        {
          p: `O único local onde se deve introduzir o número do passaporte é ${F.officialHost}. Os terceiros que oferecem uma «consulta de estado» paga são desnecessários e ficam com os dados do seu passaporte.`,
        },
        {
          note: "No check-in, a companhia aérea verifica o estado diretamente no sistema coreano. Não ter uma cópia impressa não traz, portanto, qualquer desvantagem.",
        },
      ],
    },
    {
      slug: "perguntas-keta",
      title: "K-ETA: perguntas frequentes",
      description: "Respostas breves às perguntas mais comuns de quem viaja com passaporte português.",
      checked: CHECKED,
      blocks: [
        { h2: "Preciso ou não de K-ETA?" },
        {
          p: `Com passaporte português, sim, antes do embarque. A Coreia do Sul prorrogou até ${EXEMPT_UNTIL} a isenção temporária para os países e regiões que já estavam isentos (aviso de 23 de novembro de 2026; a isenção já tinha sido prorrogada antes), mas Portugal não consta da lista de países isentos publicada pela embaixada da República da Coreia. Não precisa de K-ETA quem, na data de entrada, tenha ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais, nem quem viaje com visto. A confirmação definitiva é o aviso que surge ao digitalizar o passaporte no pedido oficial.`,
        },
        { source: SRC_EXTENSION },
        { source: SRC_LIST },
        { h2: "E com passaporte brasileiro?" },
        {
          p: "Também é necessária. O Brasil não consta da lista de países isentos; aplicam-se as mesmas exceções de idade e de visto.",
        },
        { h2: "A K-ETA é um visto?" },
        {
          p: "Não. É uma autorização eletrónica prévia. Mesmo com a autorização, a decisão sobre a entrada cabe às autoridades de fronteira.",
        },
        { h2: "Quanto tempo posso ficar?" },
        {
          p: `É determinado pelo regime de isenção de visto, em geral ${STAY_RANGE}; para passaportes portugueses, o site oficial indica ${STAY_PT}. A K-ETA, por si só, não fixa esse período.`,
        },
        { source: SRC_STAY },
        { h2: "É necessária em caso de escala?" },
        {
          p: "Se não entrar no país nem sair da zona de trânsito, em regra não. Quem sai do aeroporto efetua uma entrada e, por isso, aplicam-se as condições de entrada.",
        },
        { h2: "Posso trabalhar?" },
        {
          p: "Não. São permitidos turismo, visitas e compromissos profissionais curtos, mas não uma atividade remunerada.",
        },
      ],
    },
    {
      slug: "sobre-nos",
      title: "Sobre nós e informações sobre o site",
      description: "Quem gere este guia independente sobre a K-ETA sul-coreana.",
      blocks: [
        { h2: "Entidade responsável" },
        {
          p: "Este é um guia independente sobre a autorização eletrónica de viagem da Coreia do Sul (K-ETA). Não somos uma entidade pública e não temos qualquer ligação ao Governo sul-coreano nem às autoridades de imigração. Entidade responsável: MediaX Co., Ltd. (Japão). Contacto: webmaster@mediax.biz",
        },
        { h2: "O que não fazemos" },
        {
          ul: [
            "Não recebemos pedidos.",
            "Não cobramos taxas de pedido.",
            "Não prestamos aconselhamento jurídico nem em matéria de imigração.",
          ],
        },
        { h2: "Sobre a exatidão das informações" },
        {
          p: "Todas as informações baseiam-se nas publicações oficiais à data indicada. As regras mudam; prevalece sempre o site oficial. As comunicações de erros são bem-vindas e serão corrigidas.",
        },
      ],
    },
    {
      slug: "privacidade",
      title: "Política de privacidade",
      description: "Que dados este site trata, para que fins e que direitos lhe assistem.",
      blocks: [
        { h2: "Resumo" },
        {
          p: "Este site é composto por páginas informativas estáticas. Não tem registo, não vende nada nem recolhe dados de passaporte. Os dados pessoais são tratados apenas na medida tecnicamente necessária.",
        },
        { h2: "Registos do servidor" },
        {
          p: "O site é disponibilizado através do Cloudflare Pages. Durante a consulta são registados o endereço IP, a data e a hora, o endereço pedido e os dados do navegador, para garantir o funcionamento estável e a defesa contra ataques.",
        },
        { h2: "Cookies e estatísticas" },
        {
          p: "Não utilizamos cookies publicitários nem scripts de rastreio de terceiros. Se, no futuro, for introduzida uma medição de visitas, será primeiro descrita nesta secção.",
        },
        { h2: "Ligações externas" },
        {
          p: "As páginas remetem para sites oficiais, aos quais se aplicam as respetivas políticas de privacidade.",
        },
        { h2: "Contacto" },
        { p: "Para questões sobre privacidade: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "termos",
      title: "Termos de utilização",
      description: "As condições em que podem ser utilizadas as informações deste site.",
      blocks: [
        { h2: "Finalidade" },
        {
          p: "Os conteúdos destinam-se a informação geral sobre a K-ETA sul-coreana. Não constituem aconselhamento jurídico nem em matéria de imigração e não estabelecem qualquer relação contratual.",
        },
        { h2: "Sem tratamento de pedidos" },
        {
          p: "Não somos um intermediário nem uma entidade pública. Os pedidos são feitos exclusivamente através dos canais oficiais; não recebemos formulários, taxas nem dados de passaporte.",
        },
        { h2: "Responsabilidade" },
        {
          p: "Procuramos manter as informações atualizadas e corretas, mas não podemos garantir que sejam completas e isentas de erros. Só respondemos por danos decorrentes da utilização em caso de dolo ou negligência grave.",
        },
        { h2: "Direitos de autor" },
        {
          p: "Os textos e os elementos gráficos estão protegidos por direitos de autor. Não é permitida a reprodução integral sem autorização; citações breves com indicação da fonte e ligação são expressamente bem-vindas.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "isencao-keta-2027",
      title: `Isenção da K-ETA prorrogada até ${EXEMPT_UNTIL} — porque não abrange os passaportes portugueses`,
      description:
        "De onde vem a isenção, até quando vigora, porque Portugal não está incluído e o que isso significa para quem viaja com passaporte português.",
      checked: CHECKED,
      blocks: [
        {
          p: `A Coreia do Sul suspendeu a obrigação de K-ETA para alguns países e regiões. Pelo aviso oficial de 23 de novembro de 2026, a suspensão foi prorrogada por mais um ano, de 1 de janeiro de 2027 a ${EXEMPT_UNTIL} (hora da Coreia), para os países e regiões que já estavam isentos. Portugal não é um deles: com passaporte português, a K-ETA continua a ser obrigatória antes do embarque.`,
        },
        { source: SRC_EXTENSION },
        { h2: "Porque existe a isenção" },
        {
          p: "Foi introduzida para atrair mais visitantes e, desde então, foi prorrogada mais de uma vez. Trata-se de uma medida temporária: o sistema em si não foi abolido.",
        },
        { h2: "Portugal não consta da lista de países isentos" },
        {
          p: `O aviso de prorrogação aplica-se aos países e regiões atualmente isentos, mas não os enumera. A lista publicada pela embaixada da República da Coreia inclui 22: Alemanha, Austrália, Áustria, Bélgica, Canadá, Dinamarca, Espanha, Estados Unidos (incluindo Guam), Finlândia, França, Hong Kong, Itália, Japão, Macau, Noruega, Nova Zelândia, Países Baixos, Polónia, Reino Unido, Singapura, Suécia e Taiwan. Portugal não figura nela, nem o Brasil. O número 67, frequentemente citado, corresponde aos países e regiões isentos de visto aos quais se aplica a K-ETA, e não aos países isentos dela.`,
        },
        { source: SRC_LIST },
        {
          note: `A verificação definitiva é o aviso que surge em ${F.officialHost} ao digitalizar a página de dados do passaporte: se o passaporte estiver isento, é indicado nesse momento.`,
        },
        { h2: "O que significa para quem viaja com passaporte português" },
        {
          ul: [
            "Entrada sem visto: é necessária uma K-ETA aprovada antes do embarque",
            `Exceções: ${F.ketaChildMaxAge} anos ou menos ou ${F.ketaSeniorMinAge} anos ou mais na data de entrada, ou viagem com visto`,
            `A data de ${EXEMPT_UNTIL} não altera a situação dos passaportes portugueses`,
          ],
        },
        {
          note: `Uma eventual alteração da lista só deve ser tida em conta quando constar de um aviso oficial. Não se baseie em artigos antigos de blogues; verifique ${F.officialHost} pouco antes da partida.`,
        },
        { h2: "Se viajar com passaporte de um país isento" },
        {
          p: `Quem tem passaporte de um país isento pode, ainda assim, fazer o pedido voluntariamente. A vantagem é não ter de preencher o cartão de chegada; a taxa de ${F.fee} é cobrada na mesma e não é reembolsável. As K-ETA já emitidas mantêm-se válidas até ao fim da validade.`,
        },
      ],
    },
    {
      slug: "como-pedir-keta",
      title: "Como pedir a K-ETA: procedimento e erros frequentes",
      description: `Os canais oficiais, a taxa de ${F.fee}, o prazo de análise e os erros que realmente bloqueiam os pedidos.`,
      blocks: [
        {
          p: `Com passaporte português, o pedido é obrigatório e faz-se exclusivamente em ${F.officialHost} ou na aplicação oficial. A taxa oficial é de ${F.fee} (${USD_APPROX}) e a decisão chega, em regra, no prazo de ${DECISION}.`,
        },
        { h2: "O que ter à mão" },
        {
          ul: [
            "Um passaporte válido",
            "Uma fotografia do rosto conforme os requisitos",
            "O alojamento e as datas previstas da viagem",
            "Um cartão de crédito para o pagamento online",
          ],
        },
        { h2: "Os erros frequentes" },
        {
          ul: [
            "O nome está escrito de forma diferente do passaporte",
            "A fotografia não cumpre os requisitos e é rejeitada",
            "Confunde-se um site de intermediários com o oficial e paga-se uma comissão de serviço",
            "O pedido é feito apenas um ou dois dias antes da partida: se houver análise manual, o prazo torna-se apertado",
          ],
        },
        {
          note: `O endereço oficial é ${F.officialHost}. Nos resultados de pesquisa, os anúncios de intermediários surgem muitas vezes mais acima: verifique o endereço antes de introduzir dados pessoais.`,
        },
        { h2: "Depois da aprovação" },
        {
          p: "A autorização está associada eletronicamente ao passaporte e não é necessário imprimi-la. Viaja-se com o mesmo passaporte; depois de uma mudança de passaporte, é necessário um novo pedido.",
        },
      ],
    },
    {
      slug: "duracao-estadia-coreia",
      title: "Quanto tempo se pode ficar na Coreia do Sul — não é a K-ETA que decide",
      description:
        "A duração da estadia depende do regime de isenção de visto, não da K-ETA. Como os dois elementos se relacionam e porque a distinção é importante.",
      blocks: [
        {
          p: "Muitos resumos indicam «com a K-ETA, 90 dias». Assim confundem-se duas coisas. A K-ETA é a autorização prévia para o embarque; a duração da estadia depende do regime de isenção de visto aplicável à nacionalidade.",
        },
        { h2: "A diferença" },
        {
          ul: [
            `Validade da K-ETA: ${F.validYears} anos, entradas múltiplas`,
            `Duração permitida por entrada: conforme o regime de isenção de visto, em geral ${STAY_RANGE}; para passaportes portugueses, o site oficial indica ${STAY_PT}`,
            "Duração efetivamente concedida: decidida pelas autoridades de fronteira à chegada",
          ],
        },
        { source: SRC_STAY },
        { h2: "Porque é preciso distingui-las" },
        {
          p: `Porque os regimes de isenção de visto são definidos e alterados entre Estados. Quem planeia uma viagem longa porque «alguém pôde ficar 90 dias» assume esse risco. Antes de reservar, confirme o que se aplica ao seu passaporte; no caso português, tenha também em conta o limite acumulado indicado pelo site oficial (${STAY_PT}).`,
        },
        {
          note: "Uma K-ETA aprovada não garante a entrada. À chegada podem continuar a ser pedidos o bilhete de regresso, o alojamento e o motivo da viagem.",
        },
      ],
    },
  ],
};
