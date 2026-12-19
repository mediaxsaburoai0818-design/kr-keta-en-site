import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Português (Portugal) – páginas práticas após a chegada (tradução de data/pages-practical.ts segundo o modelo de de-practical.ts, 2026-12-19).
 * Leitores: titulares de passaporte português. Registo: impessoal / formal (português europeu).
 * ⚠️ Portugal NÃO consta da lista de isenção temporária (22 países/regiões, válida até EXEMPT_UNTIL) → K-ETA obrigatória
 *    (salvo isenção por idade ou entrada com visto). Titulares de K-ETA válida não preenchem o cartão de chegada.
 *    Portugal consta da lista dos 42 países e-gate. Brasil: também sem isenção e fora da lista e-gate (uma linha).
 * ⚠️ Números apenas através de F. Não alterar os factos – só a língua.
 * ⚠️ Nenhuma afirmação sobre carta de condução portuguesa, acordos de saúde Portugal–Coreia ou conselhos do MNE.
 * ⚠️ 1345 e 1330: o português não está entre as línguas → recomendar o inglês.
 * Factos e fontes: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Grafias localizadas. ⚠️ Os valores correspondem a FACTS (não inserir outros dados). */
const EXEMPT_UNTIL = "31 de dezembro de 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 de março de 2026"; // = F.egateSince
const POWERBANK_SINCE = "20 de abril de 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 litro"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12 de outubro de 2026";
/** Página acrescentada em 2026-11-15 (aeroportos-coreia), verificada nas fontes oficiais nessa data */
const CHECKED_NEW = "15 de novembro de 2026";
/** Página que menciona a data de fim da isenção, verificada em 2026-12-19 */
const CHECKED_EXEMPT = "19 de dezembro de 2026";
const ADDED = "2026-12-19";

export const ptPractical: PracticalPack = {
  ui: { faq: "Perguntas frequentes", source: "Fonte", related: "Outros temas" },
  articles: [
    {
      slug: "chegada-a-coreia",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Chegada à Coreia: guia prático para titulares de K-ETA e viajantes isentos",
      description:
        "A K-ETA permite o embarque. O que vem a seguir – cartão de chegada, e-gates, dinheiro, reembolso de impostos, transportes, saúde, emergências – verificado nas fontes oficiais.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["cartao-de-chegada-e-e-gates", "isencao-keta-2027", "duracao-estadia-coreia"],
      blocks: [
        {
          p: `Uma K-ETA – ou a isenção temporária, que até ${EXEMPT_UNTIL} se aplica a várias nacionalidades, mas não à portuguesa – resolve uma única questão: se é possível embarcar num voo para a Coreia sem visto. Com passaporte português, a K-ETA é necessária antes do embarque, salvo para quem tenha 17 anos ou menos ou 65 anos ou mais na data de entrada, ou para quem viaje com visto. O mesmo se aplica ao passaporte brasileiro, que também não consta da lista de isenção. Nem a K-ETA nem a isenção dizem o que acontece no aeroporto, o que se pode levar, como pagar, como circular ou o que fazer se algo correr mal. É disso que tratam estas páginas. Cada uma foi verificada junto da autoridade coreana competente e remete para ela.`,
        },
        { h2: "Na fronteira" },
        { links: ["cartao-de-chegada-e-e-gates", "controlo-fronteirico-chegada", "quarentena-alimentos", "franquias-aduaneiras-coreia", "isencao-keta-2027", "medicamentos-em-viagem", "viajar-com-criancas", "passaporte-e-dados"] },
        { h2: "Dinheiro" },
        { links: ["dinheiro-e-gorjetas", "reembolso-impostos-coreia"] },
        { h2: "Deslocações e comunicações" },
        { links: ["aeroportos-coreia", "transportes-e-t-money", "conduzir-na-coreia", "telemovel-e-cartao-sim", "tomadas-e-voltagem", "feriados-coreia"] },
        { h2: "Saúde e segurança" },
        { links: ["cuidados-de-saude-coreia", "numeros-emergencia-coreia", "tabaco-vape-alcool"] },
        { h2: "Voo de regresso" },
        { links: ["liquidos-e-powerbanks", "saida-e-reentrada", "duracao-estadia-coreia"] },
        {
          note: "Tema para o qual não escrevemos uma página própria: a validade do passaporte. A lei coreana exige um passaporte válido; não encontrámos uma validade remanescente mínima oficial para quem entra sem visto. As companhias aéreas e os países de trânsito podem aplicar regras próprias, pelo que convém informar-se junto deles.",
        },
      ],
    },
    {
      slug: "aeroportos-coreia",
      enSlug: "major-airports",
      added: ADDED,
      title: "Os principais aeroportos internacionais da Coreia: Incheon, Gimpo, Gimhae e Jeju",
      description:
        "Confirmar o terminal de Incheon no bilhete eletrónico, contar com 1–2 horas para as formalidades de entrada antes de reservar ligações e utilizar apenas as praças de táxi oficiais.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["chegada-a-coreia", "cartao-de-chegada-e-e-gates", "transito-pela-coreia", "transportes-e-t-money"],
      blocks: [
        {
          p: "A maioria dos visitantes internacionais chega pelo Incheon International Airport, gerido pela Incheon International Airport Corporation. Gimpo, Gimhae (Busan) e Jeju são geridos pela Korea Airports Corporation.",
        },
        { h2: "Incheon: dois terminais" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Para o Terminal 2 são indicadas, entre outras, a Korean Air, a Asiana Airlines, a Jin Air, a Air Seoul, a Air Busan e a Delta Air Lines",
            "Para o Terminal 1 são indicadas, entre outras, a Jeju Air, a Trinity Airways, a Eastar Jet, a Air Premia, a PARATA AIR, a Aero K Airlines e outras companhias estrangeiras",
            "Informações: 1577-2600 (das 7h às 22h, todo o ano)",
          ],
        },
        {
          note: "Segundo o aeroporto de Incheon, o terminal efetivo pode ser outro devido a voos em código partilhado e a outros acordos entre companhias aéreas. O terminal deve ser confirmado no bilhete eletrónico.",
        },
        { h2: "Chegada a Incheon" },
        {
          ul: [
            "Quem chega ao Concourse (edifício satélite) segue para o terminal no comboio de ligação (em funcionamento 24 horas por dia)",
            "Segue-se o controlo fronteiriço. Segundo as instruções do aeroporto de Incheon, apenas os estrangeiros não registados preenchem o cartão de chegada; o guia da K-ETA precisa que os titulares de uma K-ETA não têm de o apresentar. Com passaporte português e uma K-ETA válida, o cartão de chegada não é, portanto, necessário; quem estiver isento de K-ETA por idade ou entrar com visto preenche-o",
            "Após o controlo fronteiriço, desce-se pela escada rolante até ao rés-do-chão, à recolha de bagagem",
          ],
        },
        { h2: "De Incheon para a cidade" },
        {
          ul: [
            "O aeroporto de Incheon recomenda que se contem 1–2 horas após a aterragem para as formalidades de entrada quando se reservam transportes públicos",
            "As estações do Airport Railroad (AREX) situam-se no Transportation Center, no piso -1 de cada terminal. Segundo o mapa da linha, do Terminal 1 ao aeroporto de Gimpo são cerca de 44 minutos; em Gimpo pode mudar-se para as linhas 5 e 9 do metro, a Gimpo Goldline e a Seohae Line",
            "O AREX liga também os dois terminais: cerca de 6 minutos, 1050 won – o percurso é pago",
            "Os bilhetes de autocarro compram-se no Terminal 1, no interior, junto às saídas 4 e 9, e no exterior, perto das saídas 4, 6, 7, 8, 11 e 13",
            "Táxis: o aeroporto de Incheon alerta para a angariação ilegal de clientes e para tarifas excessivas por parte de carrinhas (call-vans) que se apresentam como táxis, e recomenda a utilização das praças de táxi oficiais",
            "Envio de bagagem (T-Luggage): balcão em frente aos balcões de check-in B, no 3.º piso do Terminal 1, e em frente aos balcões de check-in H, no 3.º piso do Terminal 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seul)" },
        {
          p: "O Gimpo International Airport situa-se no n.º 112 de Haneul-gil, Gangseo-gu, Seul, e tem terminais separados para voos domésticos e internacionais. A estação Gimpo Airport liga o Airport Railroad às linhas 5 e 9 do metro, à Gimpo Goldline e à Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "O Gimhae International Airport situa-se em Gangseo-gu, Busan. Um novo terminal internacional foi inaugurado em outubro de 2007 e ampliado em julho de 2017. O autocarro limousine para Seomyeon e Bujeon parte de ambos os terminais, internacional e doméstico, da paragem 3 no rés-do-chão.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "O Jeju International Airport situa-se no n.º 2 de Gonghang-ro, Jeju-si, Jeju-do. O autocarro limousine 600 para em frente à porta 5",
            `Desde 1 de setembro de 2022, os viajantes de países abrangidos pela K-ETA têm de obter uma K-ETA antes de embarcar num avião ou navio com destino a Jeju a partir do estrangeiro, salvo se beneficiarem de uma isenção, tal como no resto da Coreia. Com passaporte português, a K-ETA é necessária: Portugal não consta da lista de isenção temporária (em vigor até ${EXEMPT_UNTIL} para outras nacionalidades)`,
            "Existe ainda para Jeju uma isenção de visto específica para turismo e trânsito com voo ou navio internacional direto, com uma estadia de 30 dias limitada à ilha. Algumas nacionalidades estão excluídas; a lista é publicada no Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "O registo nos e-gates no dia da chegada – também possível para quem viaja com passaporte português – é explicado na página dedicada ao cartão de chegada e aos e-gates.",
        },
      ],
      faq: [
        { q: "Em que terminal de Incheon se chega?", a: "Depende da companhia aérea e, nos voos em código partilhado, pode variar. Segundo o aeroporto de Incheon, o terminal deve ser confirmado no bilhete eletrónico." },
        { q: "Como se circula entre o Terminal 1 e o Terminal 2 de Incheon?", a: "Com o Airport Railroad. O aeroporto de Incheon indica cerca de 6 minutos e uma tarifa de 1050 won; o percurso é pago." },
      ],
    },
    {
      slug: "cartao-de-chegada-e-e-gates",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Cartão de chegada e e-gates na Coreia: quem preenche o quê, quem passa mais depressa",
      description: `Sem K-ETA preenche-se o cartão de chegada (online desde ${F.earrivalDaysBefore} dias antes). Desde ${EGATE_SINCE}, viajantes a partir dos ${F.egateMinAge} anos de ${F.egateCountries} países, incluindo Portugal, podem usar os e-gates.`,
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "viajar-com-criancas", "isencao-keta-2027"],
      blocks: [
        {
          p: "Dois elementos determinam como decorre a chegada à Coreia, e nenhum deles é a K-ETA em si: se é necessário apresentar um cartão de chegada e se é possível utilizar as portas automáticas em vez dos balcões com agente.",
        },
        { h2: "Quem tem de apresentar o cartão de chegada" },
        {
          p: "Em princípio, todos os estrangeiros apresentam um cartão de chegada ao entrar na Coreia. A principal exceção para os visitantes é uma K-ETA válida: quem a tem e entra sem visto não precisa de o preencher. Todos os outros precisam – incluindo quem não necessita de K-ETA. Para quem viaja com passaporte português, isto significa atualmente: com uma K-ETA válida, não há cartão de chegada; sem K-ETA (por exemplo, por isenção de idade) ou com visto, o cartão é necessário.",
        },
        {
          ul: [
            `Nacionais dos países com isenção temporária da K-ETA (até ${EXEMPT_UNTIL}; Portugal não está entre eles) – cartão necessário`,
            `Menores até aos ${F.ketaChildMaxAge} anos e adultos a partir dos ${F.ketaSeniorMinAge} anos, isentos de K-ETA por idade – cartão necessário`,
            "Titulares de visto – cartão necessário (mesmo que tenham também uma K-ETA, se entrarem com o visto)",
            "Titulares de uma K-ETA válida que entram sem visto, como os viajantes com passaporte português que a obtiveram – sem cartão",
          ],
        },
        {
          note: "As autoridades coreanas indicam que os viajantes isentos de K-ETA – por nacionalidade ou por idade – podem, ainda assim, pedi-la, pagar a taxa e evitar desse modo o cartão de chegada. Se compensa é uma escolha pessoal: o cartão em si é gratuito e preenche-se em poucos minutos.",
        },
        { h2: "O e-Arrival card (cartão de chegada eletrónico)" },
        {
          ul: [
            `Preenche-se em e-arrivalcard.go.kr a partir de ${F.earrivalDaysBefore} dias antes da chegada, contados pela hora coreana e incluindo o dia de chegada (chegada no dia 31: envio no dia 29, 30 ou 31)`,
            "É gratuito. O sítio oficial funciona no navegador, em computador e smartphone; não existe aplicação",
            "Tem o mesmo valor do cartão em papel, que continua disponível para quem o preferir",
            `Caduca ${F.earrivalValidHours} horas após o envio e com o controlo fronteiriço: para cada entrada preenche-se um novo`,
            "Pode ser preenchido também após a aterragem, desde que ainda não se tenha chegado ao balcão do controlo fronteiriço",
            "É um sistema diferente da K-ETA. Os sítios que oferecem ambos mediante pagamento não são oficiais",
          ],
        },
        { source: { label: "Ministério da Justiça coreano — guia do e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Ministério da Justiça coreano — quem tem de preencher o e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Impressões digitais e fotografia" },
        {
          p: `Aos estrangeiros a partir dos ${F.biometricsMinAge} anos são recolhidas à entrada as impressões digitais dos dois indicadores e tirada uma fotografia do rosto. Os menores de ${F.biometricsMinAge} anos estão dispensados.`,
        },
        { source: { label: "Korea Immigration Service — verificação das impressões digitais de estrangeiros", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "E-gates à chegada para visitantes" },
        {
          p: `Desde ${EGATE_SINCE}, os visitantes a partir dos ${F.egateMinAge} anos que entram sem visto, provenientes de ${F.egateCountries} países e regiões, podem registar-se à chegada e utilizar depois as portas automáticas de entrada. Portugal está entre eles: a lista inclui os Estados da UE e do espaço Schengen e ainda, entre outros, o Reino Unido, o Canadá, o Japão, Taiwan, Hong Kong, Macau, Singapura, os Emirados Árabes Unidos, o México, a Austrália e a Nova Zelândia. Os Estados Unidos e o Brasil não constam da lista.`,
        },
        {
          ul: [
            "Os balcões de registo situam-se nas zonas de chegadas dos aeroportos de Incheon (Terminais 1 e 2) e de Jeju",
            "O procedimento: leitura do passaporte, registo das impressões digitais, registo do rosto – e depois a passagem pela porta",
            "Uma vez registado, é possível usar as portas também em viagens posteriores, incluindo noutros aeroportos",
          ],
        },
        { h2: "E-gates à saída" },
        {
          p: `À saída é mais simples: os visitantes de curta duração a partir dos ${F.egateMinAge} anos podem utilizar os e-gates de saída sem registo prévio.`,
        },
        { source: { label: `Comunicado de imprensa do Ministério da Justiça coreano, 16 de março de 2026 — e-gates à chegada abertos a ${F.egateCountries} países (em coreano, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "A utilização de um e-gate não altera a estadia. A duração permitida continua a depender da isenção de visto prevista para o seu país, e não é a K-ETA que dá acesso às portas.",
        },
      ],
      faq: [
        {
          q: "Com passaporte português e K-ETA, é preciso o cartão de chegada?",
          a: "Não. Os titulares de uma K-ETA válida que entram sem visto não preenchem o cartão de chegada. Precisam dele os viajantes sem K-ETA – nacionais de países com isenção temporária, menores e idosos isentos por idade – e os titulares de visto, online (e-Arrival card) ou em papel.",
        },
        {
          q: "Os cidadãos portugueses podem usar os e-gates à chegada à Coreia?",
          a: `Sim. Portugal está entre os ${F.egateCountries} países e regiões cujos nacionais que entram sem visto, a partir dos ${F.egateMinAge} anos, podem desde ${EGATE_SINCE} registar-se à chegada a Incheon ou a Jeju e utilizar depois as portas. Os Estados Unidos e o Brasil não constam da lista.`,
        },
        {
          q: "O e-Arrival card é o mesmo que a K-ETA?",
          a: `Não. O e-Arrival card é uma declaração de entrada gratuita válida para uma única entrada; a K-ETA é uma autorização de viagem paga, válida até ${F.validYears} anos. O sítio oficial esclarece-o expressamente.`,
        },
      ],
    },
    {
      slug: "liquidos-e-powerbanks",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Voo de regresso da Coreia: a regra dos ${LIQUID_ML} e no máximo ${F.powerBankMax} powerbanks`,
      description: `Bagagem de mão: líquidos em recipientes até ${LIQUID_ML} num saco de ${LIQUID_BAG}. Desde ${POWERBANK_SINCE}, no máximo ${F.powerBankMax} powerbanks por pessoa, sem carregamento a bordo.`,
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "reembolso-impostos-coreia", "medicamentos-em-viagem"],
      blocks: [
        {
          p: "As regras sobre líquidos nos controlos de segurança dos aeroportos coreanos são as regras internacionais já conhecidas. A novidade de 2026 diz respeito aos powerbanks: a Coreia aplica agora uma das regras mais rigorosas, que foi adotada como norma internacional.",
        },
        { h2: "Líquidos na bagagem de mão (voos internacionais)" },
        {
          ul: [
            `Cada recipiente no máximo ${LIQUID_ML} – conta a capacidade do recipiente, não a quantidade que resta no interior`,
            `Todos os recipientes num saco de plástico transparente e refechável de, no máximo, ${LIQUID_BAG} por pessoa`,
            "Incluem-se também os alimentos líquidos ou em gel – incluindo gochujang e kimchi",
            "Nos voos domésticos dentro da Coreia não existe limite para líquidos",
          ],
        },
        { h2: "Exceções" },
        {
          ul: [
            `Artigos para bebés e crianças até aos ${F.babyItemsMaxAge} anos – leite, água, sumos, comida de bebé, toalhitas húmidas – na quantidade necessária para o voo`,
            `Medicamentos líquidos acima de ${LIQUID_ML} (por exemplo, insulina) com atestado médico ou receita em coreano ou em inglês, na quantidade necessária a bordo; o restante vai na bagagem de porão`,
            "Líquidos comprados no duty free em qualquer quantidade, mas apenas no saco selado do duty free, não aberto até ao embarque no voo para o destino final",
          ],
        },
        {
          note: "Em caso de escala noutro aeroporto, aplicam-se as regras desse aeroporto, e os líquidos podem aí ser retirados mesmo que Incheon os tenha deixado passar. Antes de fazer compras no duty free para um voo de ligação, convém informar-se junto da companhia aérea.",
        },
        { source: { label: "Incheon International Airport — objetos proibidos e sujeitos a restrições (em coreano)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — perguntas frequentes sobre objetos sujeitos a restrições (em coreano)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Powerbanks desde ${POWERBANK_SINCE}` },
        {
          ul: [
            `No máximo ${F.powerBankMax} powerbanks por pessoa, cada um até ${F.powerBankWh}`,
            "Os powerbanks entre 100 e 160 Wh exigem a aprovação da companhia aérea; acima de 160 Wh não são admitidos",
            "Apenas na bagagem de mão – na bagagem de porão os powerbanks não são admitidos",
            "A bordo, o powerbank não pode ser carregado nem usado para carregar o telemóvel ou outros dispositivos",
          ],
        },
        {
          p: "A Coreia introduziu a regra após o incêndio de um powerbank a bordo de um avião da Air Busan em janeiro de 2025. A Organização da Aviação Civil Internacional (ICAO) incorporou-a a 27 de março de 2026 nas suas normas sobre mercadorias perigosas. Alguns países aplicam já regras mais rigorosas, pelo que convém verificar os limites da sua companhia aérea também para o voo de regresso.",
        },
        { source: { label: "Ministério do Território, Infraestruturas e Transportes coreano — regras sobre powerbanks, 8 de abril de 2026 (em coreano)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Por vezes lê-se que os aeroportos coreanos teriam flexibilizado o limite para líquidos graças a novos scanners. Nos sítios do Ministério dos Transportes e do aeroporto de Incheon não encontrámos confirmação: continua aí indicada a regra dos ${LIQUID_ML}, e é por ela que convém orientar-se.`,
        },
      ],
      faq: [
        {
          q: "Pode levar-se kimchi na bagagem de mão?",
          a: `Apenas em recipientes até ${LIQUID_ML} no saco de ${LIQUID_BAG} – o aeroporto de Incheon considera-o um alimento líquido. Quantidades maiores vão na bagagem de porão.`,
        },
        {
          q: "Quantos powerbanks se podem levar num voo de partida da Coreia?",
          a: `Desde ${POWERBANK_SINCE}: até ${F.powerBankMax} por pessoa, cada um até ${F.powerBankWh}, apenas na bagagem de mão, e durante o voo não podem ser carregados nem utilizados.`,
        },
      ],
    },
    {
      slug: "dinheiro-e-gorjetas",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Dinheiro na Coreia: won, cartões, gorjetas e numerário acima de ${F.cashDeclareOver}`,
      description: `Os cartões são aceites quase em todo o lado, os mercados pedem muitas vezes numerário, a gorjeta não é habitual. Numerário e cheques acima de ${F.cashDeclareOver} têm de ser declarados à entrada.`,
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "reembolso-impostos-coreia", "transportes-e-t-money"],
      blocks: [
        { p: "A moeda da Coreia é o won (KRW, ₩). Existem notas de 1000, 5000, 10 000 e 50 000 won e moedas de 10, 50, 100 e 500 won." },
        { h2: "Cartões e numerário" },
        {
          ul: [
            "Segundo a Korea Tourism Organization, Visa, Mastercard, American Express, JCB e UnionPay são aceites na maioria das lojas, hotéis e grandes armazéns",
            "Nos mercados tradicionais e nas bancas de rua aceita-se muitas vezes apenas numerário, pelo que convém tê-lo consigo",
            "Os cartões de transporte pré-pagos recarregáveis, como o T-money, funcionam também como meio de pagamento nos estabelecimentos aderentes que exibem o logótipo do cartão",
            "O câmbio faz-se num banco ou num cambista autorizado; os bancos abrem, em regra, nos dias úteis das 9h às 16h",
          ],
        },
        { source: { label: "Korea Tourism Organization — moeda e câmbio", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Gorjetas" },
        {
          p: "A Korea Tourism Organization é clara: na Coreia a gorjeta não é necessária nem esperada. A água adicional e a reposição dos acompanhamentos no restaurante são gratuitas.",
        },
        { source: { label: "Korea Tourism Organization — a cozinha coreana", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Mais de ${F.cashDeclareOver} consigo` },
        {
          p: `Se a moeda estrangeira, as notas em won e os cheques – incluindo cheques bancários em won – que leva consigo ultrapassarem, no total, ${F.cashDeclareOver}, é obrigatório declará-lo à alfândega à entrada. Assinala-se o ponto 3 da declaração aduaneira e indica-se o montante; a alfândega emite um comprovativo de declaração. O comprovativo já não pode ser emitido depois de se sair da zona de entrada, pelo que a declaração tem de ser feita à chegada.`,
        },
        {
          ul: [
            "Trata-se de uma obrigação de declaração, não de um limite – pode levar-se mais, desde que seja declarado",
            `Em caso de falta de declaração, arrisca-se uma coima administrativa até ${F.cashAdminFineMax}`,
            `Se o montante não declarado ultrapassar ${F.cashCriminalOver}, trata-se de um crime (até um ano de prisão ou multa)`,
            "À saída, os visitantes podem levar, sem nova declaração, até ao montante declarado à entrada",
          ],
        },
        { source: { label: "Korea Customs Service — declaração de moeda estrangeira", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Lei sobre transações cambiais (Foreign Exchange Transactions Act) (em coreano)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Deixa-se gorjeta nos restaurantes coreanos?", a: "Não. Segundo a Korea Tourism Organization, na Coreia a gorjeta não é necessária nem esperada." },
        {
          q: "Quanto numerário se pode levar para a Coreia?",
          a: `Não existe um limite máximo. No entanto, se a moeda estrangeira, as notas em won e os cheques ultrapassarem, no total, ${F.cashDeclareOver}, o montante tem de ser declarado à alfândega à entrada.`,
        },
      ],
    },
    {
      slug: "reembolso-impostos-coreia",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Reembolso de impostos na Coreia: a partir de ${F.taxRefundMin} – também diretamente na loja`,
      description: `Os visitantes obtêm o reembolso do IVA a partir de ${F.taxRefundMin} por compra. Na própria loja: abaixo de ${F.immediateRefundPerPurchase} por compra, ${F.immediateRefundTotal} por viagem.`,
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "dinheiro-e-gorjetas", "liquidos-e-powerbanks"],
      blocks: [
        {
          p: "Na Coreia, os preços incluem o IVA. Os visitantes estrangeiros podem obter o seu reembolso relativamente às mercadorias que levam consigo no regresso, desde que comprem numa loja tax free aderente e que as mercadorias saiam da Coreia dentro do prazo.",
        },
        { h2: "Quem tem direito" },
        {
          ul: [
            "Os não residentes na Coreia – a Korea Tourism Organization descreve-os como estrangeiros que permanecem na Coreia menos de seis meses",
            "Não têm direito os residentes na Coreia, as empresas e o pessoal diplomático e militar destacado na Coreia",
          ],
        },
        { h2: "As regras" },
        {
          ul: [
            `No mínimo ${F.taxRefundMin} por compra (imposto incluído) numa loja que ofereça compras tax free`,
            `As mercadorias têm de sair da Coreia no prazo de ${F.taxRefundExportMonths} meses a contar da compra`,
            "Excluem-se os produtos do tabaco, os medicamentos que causam dependência e as mercadorias sujeitas a proibição de importação ou exportação",
          ],
        },
        { h2: "Reembolso imediato na loja" },
        {
          p: `Muitas lojas deduzem o imposto diretamente na caixa. Isto só é possível se cada compra for inferior a ${F.immediateRefundPerPurchase} e se as compras com reembolso imediato não ultrapassarem, no total, ${F.immediateRefundTotal} ao longo da viagem. Acima desses limites, o reembolso tem de ser pedido posteriormente.`,
        },
        { h2: "Reembolso no aeroporto ou na cidade" },
        {
          ul: [
            "À saída da Coreia, é necessário ter à mão o passaporte, os recibos e as mercadorias (por abrir e por usar) – a alfândega pode pedir para os ver",
            "Nos aeroportos com quiosques aduaneiros, introduzem-se no quiosque os dados do passaporte e dos recibos; só é preciso dirigir-se ao balcão da alfândega se se for selecionado para controlo",
            `Os balcões de reembolso na cidade aceitam recibos até ${F.downtownRefundCap} cada; nos aeroportos e nos terminais de ferries não existe limite`,
          ],
        },
        { source: { label: "Korea Customs Service — reembolso do imposto", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — duty free e reembolso do imposto", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Regras especiais sobre o IVA para turistas estrangeiros – decreto presidencial (em coreano)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "O montante do reembolso deve ser perguntado na loja, não a um guia: depende da compra e do operador de reembolso, e não encontrámos uma tabela oficial que possamos reproduzir.",
        },
      ],
      faq: [
        { q: "A partir de que montante se tem direito ao reembolso do IVA na Coreia?", a: `A partir de ${F.taxRefundMin} por compra, imposto incluído, numa loja tax free aderente.` },
        {
          q: "É possível obter o reembolso logo na loja?",
          a: `Sim, nas lojas que oferecem este serviço – se a compra for inferior a ${F.immediateRefundPerPurchase} e os reembolsos imediatos da viagem não ultrapassarem, no total, ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "medicamentos-em-viagem",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Levar medicamentos para a Coreia: o que precisa de autorização antes da viagem",
      description: `Medicamentos comuns: até ${F.medsBottles} embalagens ou ${F.medsMonths} meses de tratamento. Medicamentos para a PHDA, codeína, comprimidos para dormir e outras substâncias controladas só com autorização.`,
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "cuidados-de-saude-coreia", "liquidos-e-powerbanks"],
      blocks: [
        {
          p: "A maioria dos viajantes leva algumas embalagens de medicamentos comuns e não tem de se preocupar com nada. Uma minoria leva, porém, algo que para a lei coreana é uma substância controlada – muitas vezes um medicamento perfeitamente comum no seu país – e, nesse caso, é necessária uma autorização antes da viagem, não uma declaração no aeroporto.",
        },
        { h2: "Medicamentos comuns para uso pessoal" },
        {
          ul: [
            `Até ${F.medsBottles} embalagens ou até ${F.medsMonths} meses de tratamento segundo a posologia prescrita`,
            `Contam para a franquia aduaneira de ${F.customsGoodsAllowance} – não se somam a ela`,
            "Alguns medicamentos que a alfândega considera de risco de abuso (por exemplo, certos medicamentos para a disfunção erétil) estão limitados a uma receita de um médico coreano",
          ],
        },
        { source: { label: "Alfândega de Incheon — medicamentos à entrada (em coreano)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Medicamentos com substâncias estupefacientes ou psicotrópicas" },
        {
          p: "Se um medicamento contiver uma substância ativa estupefaciente ou psicotrópica, a lei coreana trata-o como tal – mesmo que no seu país seja de venda livre ou receitado por um médico. Quem o introduzir sem autorização prévia do Ministério da Segurança Alimentar e dos Medicamentos (MFDS) pode ser alvo de processo penal.",
        },
        {
          p: "A alfândega coreana menciona, entre outras, estas substâncias ativas:",
        },
        {
          ul: [
            "Codeína, morfina, oxicodona, tapentadol, metadona",
            "Metilfenidato e anfetaminas – medicamentos comuns para a PHDA",
            "Zolpidem, alprazolam, diazepam, lorazepam, clonazepam – comprimidos para dormir e ansiolíticos",
            "Dextrometorfano – presente em alguns medicamentos para a tosse e a constipação",
          ],
        },
        { h2: "Como obter a autorização" },
        {
          ul: [
            "Deve ser pedida antes da viagem, online junto do MFDS, através do portal nedrug.mfds.go.kr (pedido de importação de estupefacientes para uso terapêutico pessoal)",
            "São necessários uma cópia dos documentos de viagem, um documento com o medicamento, a quantidade, a duração da estadia e a finalidade, e um diagnóstico médico (de uma instituição de saúde coreana ou estrangeira) – ou uma autorização de exportação emitida pelo governo do país de partida",
            "A regra aplica-se da mesma forma a coreanos e estrangeiros",
          ],
        },
        { source: { label: "Korea Customs Service — medicamentos com substâncias estupefacientes (em coreano)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministério da Segurança Alimentar e dos Medicamentos (MFDS) — importação de estupefacientes para uso terapêutico pessoal", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Canábis e CBD" },
        {
          p: "A introdução na Coreia de qualquer produto à base de canábis – incluindo óleo de CBD e cartuchos para cigarros eletrónicos – constitui crime. Isto aplica-se mesmo que esses produtos sejam legais no seu país.",
        },
        {
          note: "Não sabemos quanto tempo o MFDS demora a decidir: não publica prazos de tratamento. Convém apresentar o pedido o mais cedo possível e, em caso de dúvida sobre se uma substância ativa é controlada, informar-se junto do MFDS antes da partida.",
        },
      ],
      faq: [
        {
          q: "Podem levar-se medicamentos para a PHDA para a Coreia?",
          a: "O metilfenidato e as anfetaminas são substâncias controladas na Coreia. Antes da viagem é necessária uma autorização do Ministério da Segurança Alimentar e dos Medicamentos, a pedir online com um diagnóstico médico.",
        },
        {
          q: "O óleo de CBD é permitido na Coreia?",
          a: "Não. Segundo a alfândega coreana, a introdução de qualquer produto à base de canábis, incluindo óleo de CBD e cartuchos para cigarros eletrónicos, constitui crime.",
        },
      ],
    },
    {
      slug: "tabaco-vape-alcool",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Tabaco, cigarros eletrónicos e álcool na Coreia: a partir dos ${F.customsAgeMin} anos pelo ano de nascimento, ${F.smokingFine} de coima`,
      description: `Álcool e tabaco podem ser comprados a partir do ano em que se completam ${F.customsAgeMin} anos. Fumar ou vaporizar onde é proibido custa ${F.smokingFine}. Limite de alcoolemia: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "conduzir-na-coreia", "dinheiro-e-gorjetas"],
      blocks: [
        { h2: "A idade mínima" },
        {
          p: `A venda de álcool e tabaco a menores de ${F.customsAgeMin} anos é proibida. Na Coreia, a idade conta-se pelo ano de nascimento: a partir de 1 de janeiro do ano em que se completam ${F.customsAgeMin} anos, a pessoa é considerada adulta para este efeito. Os vendedores têm de verificar a idade e a identidade, pelo que convém trazer o passaporte consigo.`,
        },
        { source: { label: "Lei de proteção de menores (Juvenile Protection Act) (em coreano)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Onde não se pode fumar" },
        {
          p: "Grande parte dos espaços públicos está, por lei, livre de fumo. A lei de promoção da saúde (National Health Promotion Act) declara edifícios inteiros zonas sem fumo, entre os quais:",
        },
        {
          ul: [
            "Salas de espera e plataformas de aeroportos, estações ferroviárias e terminais rodoviários, passagens subterrâneas e meios de transporte de maior dimensão",
            "Hotéis e outros alojamentos turísticos",
            "Restaurantes, cafés e padarias acima de determinada área",
            "Hospitais, escolas e casas de banho públicas",
            "Outros locais definidos pelos municípios por regulamento – frequentemente parques, paragens de autocarro e ruas",
          ],
        },
        {
          p: `Quem fumar numa zona sem fumo paga uma coima de ${F.smokingFine} (nas zonas definidas pelos municípios, até esse montante).`,
        },
        { h2: "Também os cigarros eletrónicos" },
        {
          p: "Desde 24 de abril de 2026, a lei coreana considera tabaco também os produtos à base de nicotina natural ou sintética. O Ministério da Saúde confirma que os cigarros eletrónicos com nicotina sintética estão sujeitos às mesmas proibições que os cigarros.",
        },
        { source: { label: "Ministério da Saúde e do Bem-Estar coreano — cigarros eletrónicos com nicotina sintética, 23 de junho de 2026 (em coreano)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Lei de promoção da saúde (National Health Promotion Act) (em coreano)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Álcool em público" },
        {
          p: "Não existe uma proibição nacional de consumir álcool em público. Os municípios podem criar, por regulamento, zonas em que o álcool é proibido, com coimas até 100 000 won, pelo que em parques e locais semelhantes convém prestar atenção à sinalização.",
        },
        { h2: "Álcool ao volante" },
        {
          p: `O limite é uma taxa de álcool no sangue de ${BAC} e aplica-se tanto a bicicletas como a automóveis.`,
        },
        { source: { label: "Código da Estrada coreano (Road Traffic Act) (em coreano)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `À introdução de cigarros e álcool na Coreia aplica-se a franquia aduaneira (${F.customsCigarettes} cigarros; álcool até ${F.customsAlcoholLitres} litros e ${F.customsAlcoholValue}); os viajantes com menos de ${F.customsAgeMin} anos não têm franquia para nenhum dos dois.`,
        },
      ],
      faq: [
        { q: "A partir de que idade se pode beber álcool na Coreia?", a: `A partir dos ${F.customsAgeMin} anos, contados pelo ano de nascimento: a partir de 1 de janeiro do ano em que se completam ${F.customsAgeMin} anos, é possível comprar álcool e tabaco.` },
        { q: "Pode vaporizar-se onde é proibido fumar?", a: "Não. Os cigarros eletrónicos, incluindo os líquidos com nicotina sintética, são considerados tabaco e não podem ser usados nas zonas sem fumo." },
      ],
    },
    {
      slug: "viajar-com-criancas",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Viajar para a Coreia com crianças: até aos ${F.ketaChildMaxAge} anos sem K-ETA, mas com cartão de chegada`,
      description: `Os menores que, no dia da entrada, tenham no máximo ${F.ketaChildMaxAge} anos não precisam de K-ETA, mas sim do cartão de chegada. O que se aplica às famílias na fronteira e no voo.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["chegada-a-coreia", "cartao-de-chegada-e-e-gates", "liquidos-e-powerbanks", "isencao-keta-2027"],
      blocks: [
        { h2: "K-ETA: isenção por idade" },
        {
          p: `Desde 3 de julho de 2023, os viajantes que, no dia da entrada na Coreia, tenham ${F.ketaChildMaxAge} anos ou menos – ou ${F.ketaSeniorMinAge} anos ou mais – estão isentos da obrigação de K-ETA. Conta a idade no dia da entrada: quem completa 18 anos antes da chegada precisa da sua própria K-ETA, salvo se a sua nacionalidade beneficiar da isenção temporária até ${EXEMPT_UNTIL}. Não é o caso dos passaportes portugueses: com passaporte português, um jovem de 18 anos precisa da sua própria K-ETA.`,
        },
        { source: { label: "K-ETA — aviso sobre a isenção por idade (em coreano)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "O cartão de chegada continua a ser obrigatório" },
        {
          p: "Como os menores isentos não têm K-ETA, têm de apresentar um cartão de chegada – online, através do e-Arrival card, ou em papel. Isto aplica-se mesmo quando os pais viajam com K-ETA e, por isso, não preenchem o cartão. Os menores de 14 anos não podem ser o requerente principal, pelo que um dos pais preenche o cartão pela criança; os registos de grupo com mais de 9 pessoas só são possíveis a partir de um computador.",
        },
        {
          p: "Segundo o aviso oficial da K-ETA, os viajantes isentos por idade podem, ainda assim, pedir uma K-ETA (e pagar a taxa) se pretenderem beneficiar das suas vantagens, como a dispensa do cartão de chegada.",
        },
        { source: { label: "Ministério da Justiça coreano — quem tem de preencher o e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "No controlo fronteiriço" },
        {
          ul: [
            `Os menores de ${F.biometricsMinAge} anos não fornecem impressões digitais nem fotografia do rosto à entrada`,
            `Os e-gates à chegada destinam-se apenas a visitantes a partir dos ${F.egateMinAge} anos – as famílias separam-se muitas vezes: os adultos pela porta automática, as crianças pelo balcão com agente`,
          ],
        },
        { h2: "No voo de regresso" },
        {
          p: `Os artigos para crianças até aos ${F.babyItemsMaxAge} anos – leite, água, sumos, comida de bebé, toalhitas húmidas – podem ser levados na cabine para além do limite de ${LIQUID_ML}, na quantidade necessária para o voo.`,
        },
        {
          note: "Não encontrámos nenhuma obrigação oficial coreana de apresentar uma autorização parental quando um menor viaja sozinho ou apenas com um dos pais. As companhias aéreas ou as autoridades do país de partida podem, no entanto, exigi-la, pelo que convém informar-se junto delas.",
        },
      ],
      faq: [
        { q: "O meu filho precisa de K-ETA para a Coreia?", a: `Não, se no dia da entrada tiver ${F.ketaChildMaxAge} anos ou menos. Quem tiver 18 anos completos no dia da entrada precisa da sua própria K-ETA – com passaporte português, sim, porque Portugal não consta da lista de isenção temporária (em vigor até ${EXEMPT_UNTIL} para outras nacionalidades).` },
        { q: "O meu filho precisa do cartão de chegada?", a: "Sim. Os menores sem K-ETA apresentam um cartão de chegada, mesmo que os pais tenham K-ETA; um dos pais pode preenchê-lo por eles no sítio do e-Arrival card." },
      ],
    },
    {
      slug: "transportes-e-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Circular na Coreia: T-money, autocarros sem numerário e o Climate Card de Seul",
      description: "Um cartão pré-pago serve quase em todo o lado. Muitos autocarros não aceitam numerário e, desde 1 de outubro de 2026, o Climate Card de Seul só é válido dentro de Seul.",
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "dinheiro-e-gorjetas", "telemovel-e-cartao-sim"],
      blocks: [
        {
          p: "A Coreia é um dos poucos países onde, com um único cartão pré-pago, se pode viajar quase em todo o lado de autocarro, metro e táxi. Para os visitantes, comprar um no primeiro dia é o mais útil.",
        },
        { h2: "Cartões T-money e EZL" },
        {
          ul: [
            "Segundo a Korea Tourism Organization, os cartões T-money e EZL funcionam praticamente em todos os transportes públicos da Coreia: metro, autocarros urbanos, autocarros expressos e interurbanos, táxis e comboios",
            "Compram-se nas lojas de conveniência de todo o país e nos balcões de informação do metro de Seul (linhas 1–8); o cartão em si custa 3000–5000 won",
            "Recarregam-se nas máquinas automáticas do metro ou nas lojas de conveniência",
            "Quem paga com cartão beneficia do desconto na mudança entre autocarro e metro; quem paga em numerário não",
          ],
        },
        { source: { label: "Korea Tourism Organization — cartões de transporte", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Muitos autocarros não aceitam numerário" },
        {
          p: "As cidades coreanas estão a passar para um serviço de autocarros sem numerário. Seul indica 183 linhas sem numerário (janeiro de 2026), enquanto outros autocarros de Seul ainda aceitam numerário. Segundo a Korea Tourism Organization, todos os autocarros urbanos de Incheon, Daegu e Gwangju funcionam sem numerário. Também as regras sobre transbordos gratuitos variam de cidade para cidade: Seul permite até quatro transbordos gratuitos, Busan dois.",
        },
        { source: { label: "Câmara Municipal de Seul — linhas de autocarro sem numerário, janeiro de 2026 (em coreano)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — autocarros urbanos", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Passes de curta duração do Climate Card de Seul" },
        {
          ul: [
            "Passes de viagens ilimitadas de 1, 2, 3, 5 ou 7 dias, com preços de 5000 a 20 000 won, num cartão físico que custa 3000 won",
            "O passe começa a contar a partir do carregamento – não é possível carregá-lo antecipadamente para uma data posterior",
            "Desde 1 de outubro de 2026 é válido no metro dentro de Seul, nos autocarros urbanos e de bairro matriculados em Seul (incluindo noturnos e circulares) e para a saída nos Terminais 1 e 2 do aeroporto de Incheon",
            "As zonas fora de Seul anteriormente incluídas – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju e outras – deixaram de estar abrangidas",
            "Desde 17 de março de 2026, as novas máquinas automáticas das linhas 1–8 do metro de Seul aceitam cartões Visa e Mastercard estrangeiros para a compra e o carregamento do passe, com uma comissão média de 3,7 %",
          ],
        },
        { source: { label: "Câmara Municipal de Seul — âmbito de validade dos passes Climate Card desde 1 de outubro de 2026 (em coreano)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Câmara Municipal de Seul — cartões estrangeiros nas máquinas automáticas desde 17 de março de 2026 (em coreano)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Algumas páginas em inglês, incluindo oficiais, ainda descrevem o antigo âmbito de validade do Climate Card e afirmam que os cartões estrangeiros não podem ser utilizados. As informações atualizadas são as dos comunicados da Câmara Municipal de Seul de outubro de 2026 indicados acima.",
        },
      ],
      faq: [
        { q: "O T-money funciona também fora de Seul?", a: "Sim. Segundo a Korea Tourism Organization, os cartões T-money e EZL funcionam praticamente em todos os transportes públicos do país, incluindo táxis e comboios." },
        { q: "Pode pagar-se o autocarro em numerário na Coreia?", a: "Nem sempre. Muitos autocarros urbanos não aceitam numerário – 183 linhas em Seul e, segundo a Korea Tourism Organization, todos os autocarros urbanos de Incheon, Daegu e Gwangju. Convém obter primeiro um cartão de transporte." },
      ],
    },
    {
      slug: "telemovel-e-cartao-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM ou eSIM na Coreia: não se esqueça do passaporte",
      description: "Os operadores móveis coreanos têm de verificar a identidade – no caso dos visitantes, através do passaporte. Onde encontrar cartões SIM pré-pagos e eSIM e o que muda em 2026.",
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "transportes-e-t-money", "numeros-emergencia-coreia"],
      blocks: [
        { h2: "Onde comprar" },
        {
          ul: [
            "Os centros de roaming dos operadores móveis coreanos nos principais aeroportos internacionais – Incheon, Gimpo, Gimhae e Jeju – vendem cartões SIM pré-pagos (USIM) e entregam os cartões encomendados online",
            "No Terminal 1 de Incheon, os três operadores têm centros de roaming abertos 24 horas por dia no piso das chegadas",
            "As grandes cadeias de lojas de conveniência também vendem USIM físicos, mas a disponibilidade varia de loja para loja",
            "Os eSIM compram-se online e ativam-se através de um código QR – convém verificar previamente se o telemóvel é compatível com eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — eletricidade e comunicações", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — serviços de telecomunicações", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "A verificação da identidade é obrigatória por lei" },
        {
          p: "A lei coreana obriga os operadores móveis a verificar a identidade de quem subscreve um serviço – também através de revendedores e lojas – e permite-lhes recusar o contrato em caso de recusa. Para estrangeiros, o passaporte é um dos documentos admitidos. Deve, portanto, levá-lo consigo ao comprar o cartão SIM.",
        },
        { source: { label: "Decreto de execução da lei das telecomunicações, artigo 37-7 (em coreano)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "O que mudou em 2026" },
        {
          ul: [
            "A Coreia está a tornar mais rigorosa a ativação de serviços móveis para combater a fraude. Desde 6 de julho de 2026 está a ser introduzida gradualmente uma verificação facial nas ativações com bilhete de identidade ou carta de condução coreanos",
            "Segundo o Ministério da Ciência e das TIC, o número de serviços que um estrangeiro pode ativar com um passaporte foi reduzido de dois para um",
            "A verificação por fotografia deverá ser alargada no segundo semestre de 2026 aos documentos de identificação para estrangeiros e, em 2027, aos passaportes",
          ],
        },
        { source: { label: "Ministério da Ciência e das TIC coreano — medidas contra a utilização ilícita de serviços móveis, 30 de junho de 2026 (em coreano)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Não indicamos preços nem recomendamos operadores. Se um determinado eSIM só de dados pede o passaporte depende do produto; a verificação de identidade prevista na lei aplica-se aos contratos com operadores móveis coreanos.",
        },
      ],
      faq: [
        { q: "É preciso o passaporte para comprar um cartão SIM na Coreia?", a: "Sim. A lei coreana obriga os operadores móveis a verificar a identidade dos clientes e, para estrangeiros, o passaporte é um documento admitido." },
        { q: "Pode comprar-se um cartão SIM no aeroporto de Incheon?", a: "Sim. Os centros de roaming dos operadores em Incheon vendem cartões SIM pré-pagos; no Terminal 1, os três operadores têm centros abertos 24 horas por dia no piso das chegadas." },
      ],
    },
    {
      slug: "tomadas-e-voltagem",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Tomadas e voltagem na Coreia: 220 V, 60 Hz, dois pinos redondos",
      description: "As tomadas coreanas: dois pinos redondos, 220 volts, 60 hertz. As fichas europeias de dois pinos redondos entram, em regra, sem adaptador – o que verificar no carregador.",
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "telemovel-e-cartao-sim"],
      blocks: [
        {
          p: "A tensão normalizada na Coreia é de 220 volts a 60 hertz, e as tomadas domésticas têm dois orifícios redondos. Uma página turística da cidade de Gangneung indica estas tomadas como tipo C e F – as mesmas que são comuns em grande parte da Europa continental, por exemplo em Portugal, Espanha, França, Alemanha e Grécia.",
        },
        { h2: "O que isto significa para os seus aparelhos" },
        {
          ul: [
            "As fichas de dois pinos redondos da Europa continental (tipo C e F) entram, em regra, sem adaptador",
            "As fichas de pinos chatos – como no Reino Unido, nos Estados Unidos, na China continental, em Taiwan e em muitos outros países – precisam de adaptador",
            "Convém verificar a etiqueta do carregador: se indicar INPUT 100–240V, funciona a 220 V. Se indicar apenas 110 V ou 120 V, não foi concebido para a tensão coreana",
            "Os hotéis por vezes emprestam ou vendem adaptadores; encontram-se também nos aeroportos, nas lojas maiores e nas lojas de conveniência",
          ],
        },
        { source: { label: "Korea Tourism Organization — eletricidade e comunicações", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Regulamento de execução da lei da eletricidade, anexo 3 – tensão e frequência normalizadas (em coreano, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Que tomadas existem na Coreia?", a: "Tomadas para fichas de dois pinos redondos (tipo C e F) – como na maioria dos países da Europa continental. A tensão é de 220 V a 60 Hz." },
        { q: "É preciso adaptador na Coreia para fichas portuguesas?", a: "Para fichas de dois pinos redondos (tipo C e F), em regra não. Em qualquer caso, deve verificar-se a indicação INPUT na etiqueta do carregador: com 100–240 V funciona a 220 V." },
      ],
    },
    {
      slug: "feriados-coreia",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Feriados na Coreia: o resto de 2026 e o ano de 2027",
      description: "Os feriados oficiais da Coreia para o final de 2026 e todo o ano de 2027, com Seollal, Chuseok e feriados de substituição – e dois feriados introduzidos em 2026.",
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "transportes-e-t-money", "duracao-estadia-coreia"],
      blocks: [
        {
          p: "Os feriados coreanos são fixados por lei, e os do calendário lunar mudam de data todos os anos. O governo publica o calendário oficial de cada ano no Jornal Oficial. Duas alterações de 2026 são importantes: o Dia do Trabalhador (1 de maio) passou a feriado, tal como todas as festas nacionais – pelo que também o Dia da Constituição (17 de julho) voltou a ser feriado.",
        },
        { h2: "Resto de 2026" },
        { ul: ["Sexta-feira, 25 de dezembro — Natal"] },
        { h2: "2027 (calendário oficial)" },
        {
          ul: [
            "1 de janeiro (sex) — Ano Novo",
            "6–8 de fevereiro (sáb–seg) — Seollal (Ano Novo Lunar), com feriado de substituição a 9 de fevereiro (ter)",
            "1 de março (seg) — Dia do Movimento de Independência",
            "1 de maio (sáb) — Dia do Trabalhador, feriado de substituição a 3 de maio (seg)",
            "5 de maio (qua) — Dia da Criança",
            "13 de maio (qui) — Aniversário de Buda",
            "6 de junho (dom) — Dia da Memória (sem feriado de substituição)",
            "17 de julho (sáb) — Dia da Constituição, feriado de substituição a 19 de julho (seg)",
            "15 de agosto (dom) — Dia da Libertação, feriado de substituição a 16 de agosto (seg)",
            "14–16 de setembro (ter–qui) — Chuseok",
            "3 de outubro (dom) — Dia da Fundação Nacional, feriado de substituição a 4 de outubro (seg)",
            "9 de outubro (sáb) — Dia do Hangeul, feriado de substituição a 11 de outubro (seg)",
            "25 de dezembro (sáb) — Natal, feriado de substituição a 27 de dezembro (seg)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — calendário oficial de 2027, aviso no Jornal Oficial 2026-0078 (em coreano)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Regulamento sobre os feriados dos serviços públicos (em coreano)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "O que esperar em torno do Seollal e do Chuseok" },
        {
          p: "As duas grandes festas do calendário lunar duram três dias cada, e muitas pessoas regressam então às suas terras de origem. Se a viagem coincidir com esse período, convém reservar transportes e alojamento com bastante antecedência. A lei fixa os feriados dos serviços públicos e remete os dias de trabalho das empresas privadas para a legislação laboral; a abertura de uma determinada loja ou restaurante depende, por isso, do próprio estabelecimento. Convém informar-se previamente.",
        },
        {
          note: "O governo pode instituir, por decisão do Conselho de Ministros, feriados extraordinários adicionais, por vezes com pouca antecedência. Se for anunciado algum para 2027, atualizaremos esta página.",
        },
      ],
      faq: [
        { q: "Quando é o Chuseok em 2027?", a: "De 14 a 16 de setembro de 2027 (de terça a quinta-feira), segundo o calendário oficial publicado no Jornal Oficial." },
        { q: "Quando é o Seollal (Ano Novo Lunar) em 2027?", a: "De 6 a 8 de fevereiro de 2027, com um feriado de substituição na terça-feira, 9 de fevereiro, porque um dos dias calha a um domingo." },
      ],
    },
    {
      slug: "conduzir-na-coreia",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Conduzir na Coreia: com licença internacional de condução, durante um ano",
      description: `A carta de condução nacional, por si só, não basta: os visitantes conduzem com a licença internacional de condução, durante um ano a contar da entrada. Condução pela direita, limite de alcoolemia ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "tabaco-vape-alcool", "numeros-emergencia-coreia"],
      blocks: [
        {
          p: "A regra que surpreende muitos: na Coreia, a carta de condução nacional, por si só, não permite conduzir. A autoridade coreana de segurança rodoviária (Road Traffic Authority) afirma-o expressamente.",
        },
        { h2: "O que é necessário" },
        {
          ul: [
            "Uma licença internacional de condução (IDP) emitida ao abrigo da Convenção de Genebra de 1949 ou da Convenção de Viena de 1968 sobre a circulação rodoviária, ou",
            "Uma IDP ou carta de condução reconhecida ao abrigo de um acordo bilateral entre a Coreia e o país emissor",
            "É válida durante um ano a contar da data de entrada na Coreia e apenas para as categorias de veículos indicadas",
            "Permite alugar um automóvel, mas não conduzir um veículo comercial, como um táxi ou um camião de aluguer",
          ],
        },
        {
          note: "Sobre o reconhecimento da sua carta de condução, as autoridades do seu país podem ter indicações mais específicas: convém consultar também os conselhos aos viajantes do seu Ministério dos Negócios Estrangeiros e confirmar junto da empresa de aluguer ou da Road Traffic Authority antes da partida.",
        },
        { source: { label: "Código da Estrada coreano, artigo 96 (em coreano)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — cartas de condução estrangeiras (em coreano)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Alugar um automóvel" },
        {
          p: "Segundo a Korea Tourism Organization, as empresas de aluguer exigem uma IDP, o passaporte e um cartão de crédito em nome do condutor, e os condutores devem ter mais de 21 anos. Algumas pedem também para ver a carta de condução nacional, pelo que convém levá-la consigo. Trata-se de condições das empresas, não de obrigações legais; convém confirmá-las com a empresa onde se faz a reserva.",
        },
        { source: { label: "Korea Tourism Organization — conduzir na Coreia", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Regras de trânsito" },
        {
          ul: [
            "Conduz-se pela direita",
            "Todos os ocupantes têm de usar cinto de segurança, em todos os lugares; as crianças pequenas precisam de uma cadeirinha",
            `O limite de alcoolemia é uma taxa de álcool no sangue de ${BAC} e aplica-se também à bicicleta. A pedido da polícia, é obrigatório submeter-se ao teste de alcoolemia`,
            "Os condutores e passageiros de motociclos têm de usar capacete",
            "As distâncias são em quilómetros, as velocidades em km/h",
          ],
        },
      ],
      faq: [
        { q: "Pode conduzir-se na Coreia com a carta de condução nacional?", a: "Por si só, não. Segundo a Road Traffic Authority, uma carta de condução emitida no estrangeiro não é suficiente. Os visitantes precisam de uma licença internacional de condução conforme à Convenção de Genebra ou de Viena, ou reconhecida ao abrigo de um acordo bilateral." },
        { q: "Durante quanto tempo é válida na Coreia uma licença internacional de condução?", a: "Um ano a contar da data de entrada na Coreia (Código da Estrada coreano, artigo 96)." },
      ],
    },
    {
      slug: "cuidados-de-saude-coreia",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Cuidados de saúde na Coreia: os tratamentos são pagos pelo próprio, pelo que é necessário seguro",
      description: "Os turistas não estão cobertos pelo seguro de saúde nacional coreano. Hospitais com intérpretes, o número certo a ligar e porque é importante o seguro de viagem.",
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "numeros-emergencia-coreia", "medicamentos-em-viagem"],
      blocks: [
        { h2: "Sem cobertura pública para turistas" },
        {
          p: "O seguro de saúde nacional coreano (National Health Insurance) só cobre estrangeiros após o registo como residentes (registo de estrangeiros) e um determinado período de permanência na Coreia, ou se trabalharem para um empregador coreano. Quem entra sem visto ou com uma K-ETA não está seguro e paga os tratamentos do seu bolso.",
        },
        {
          p: "Não encontrámos nenhum acordo que garanta aos turistas tratamentos gratuitos ou a custo reduzido na Coreia. Recomenda-se, por isso, vivamente um seguro de saúde de viagem que cubra também o repatriamento. Para as recomendações dirigidas aos viajantes do seu país, convém consultar os conselhos aos viajantes do seu Ministério dos Negócios Estrangeiros.",
        },
        { source: { label: "Lei do seguro de saúde nacional, artigo 109 (em coreano)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Hospitais com intérpretes" },
        {
          p: "Muitos grandes hospitais coreanos dispõem de um International Health Care Center com pessoal que fala inglês e outras línguas e que presta apoio em marcações e tratamentos. A Korea Tourism Organization publica a respetiva lista, que inclui o Seoul Asan, o Severance, o Samsung Medical Center, o Seoul National University Hospital e o Seoul St. Mary's. Funcionam em horário de expediente nos dias úteis – à noite e ao fim de semana recorre-se a um serviço de urgência.",
        },
        { source: { label: "Korea Tourism Organization — emergências e clínicas internacionais", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Que número ligar" },
        {
          ul: [
            "119 — ambulância (e bombeiros)",
            "1339 — a linha 24 horas da Agência Coreana de Controlo e Prevenção de Doenças (KDCA) para questões sobre doenças e em caso de suspeita de doença infeciosa. Não é um número de ambulância. Os estrangeiros são atendidos através de uma chamada a três com o 1330 ou o 1345",
            "1330 — Korea Travel Helpline, para interpretação e informações turísticas (+82-2-1330 a partir do estrangeiro)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — call center 1339 (em coreano)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Os medicamentos que leva consigo são uma questão à parte: para alguns medicamentos sujeitos a receita médica comuns é necessária uma autorização antes da viagem. Consulte a página sobre medicamentos em viagem.",
        },
      ],
      faq: [
        { q: "Os tratamentos são gratuitos para turistas na Coreia?", a: "Não. Os visitantes de curta duração não estão cobertos pelo seguro de saúde nacional coreano e pagam os tratamentos do seu bolso; recomenda-se, por isso, vivamente um seguro de saúde de viagem." },
        { q: "O 1339 é um número de emergência?", a: "Não para ambulâncias. O 1339 é a linha da agência de controlo de doenças para questões sobre doenças e em caso de suspeita de infeção. Para uma ambulância, liga-se o 119." },
      ],
    },
    {
      slug: "numeros-emergencia-coreia",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Números de emergência na Coreia: 112, 119 e apoio em inglês",
      description: "112 para a polícia, 119 para bombeiros e ambulância. Que linhas oferecem interpretação (o português não está disponível), a aplicação Emergency Ready e os alertas no telemóvel.",
      checked: CHECKED,
      practical: true,
      related: ["chegada-a-coreia", "cuidados-de-saude-coreia", "telemovel-e-cartao-sim"],
      blocks: [
        { h2: "Os números" },
        {
          ul: [
            "112 — polícia",
            "119 — bombeiros e ambulância",
            "1339 — questões sobre doenças infeciosas (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: informações turísticas, interpretação e reclamações, por telefone ou chat (+82-2-1330 a partir do estrangeiro)",
            "1345 — Immigration Contact Center do Ministério da Justiça coreano (+82-2-1345 a partir do estrangeiro)",
          ],
        },
        { source: { label: "Korea Tourism Organization — emergências", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Apoio na sua língua" },
        {
          ul: [
            "1345: coreano, chinês e inglês das 9h às 22h; vietnamita, tailandês, japonês, mongol, indonésio/malaio, francês, bengali, urdu, russo, nepalês, khmer, birmanês, alemão, espanhol, filipino, árabe e cingalês das 9h às 18h. O português não está entre as línguas disponíveis: recomenda-se o inglês. As chamadas são pagas",
            "112: desde março de 2024, a linha da polícia oferece 24 horas por dia interpretação em inglês e chinês através de uma chamada a três",
            "1330: a Korea Tourism Organization indica inglês, japonês, chinês, russo, vietnamita, tailandês, malaio e indonésio – não o português",
            "O 119 aceita também participações por SMS, com fotografias ou vídeos, o que é útil quando falar é difícil",
          ],
        },
        { source: { label: "Korean Culture and Information Service — interpretação 24 horas para o 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (em coreano)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Aplicação Emergency Ready e alertas no telemóvel" },
        {
          p: "A aplicação Emergency Ready do governo coreano mostra os alertas de catástrofe, os abrigos, os serviços de urgência e os postos de polícia mais próximos, bem como guias de primeiros socorros. A Korea Tourism Organization indica que está disponível em 22 línguas, entre as quais inglês, chinês, alemão e francês. Independentemente disso, desde fevereiro de 2024 os SMS de emergência mais urgentes, enviados a todos os telemóveis de uma zona, indicam o tipo de catástrofe e a magnitude de um sismo também em inglês, e não apenas em coreano.",
        },
        { source: { label: "Korea Tourism Organization — aplicações e serviços úteis", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Ministério do Interior e da Segurança coreano — o inglês nos alertas de emergência, 28 de fevereiro de 2024 (em coreano)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Exercícios de proteção civil" },
        {
          p: "Na Coreia realizam-se periodicamente exercícios de proteção civil: as sirenes tocam, o trânsito para e as pessoas são encaminhadas para abrigos, muitas vezes nas estações de metro ou em parques de estacionamento subterrâneos. Para as recomendações dirigidas aos viajantes, convém consultar os conselhos aos viajantes do seu Ministério dos Negócios Estrangeiros.",
        },
        {
          note: "Objetos perdidos? A polícia gere um portal de achados e perdidos, lost112.go.kr, em coreano, inglês, japonês e chinês.",
        },
      ],
      faq: [
        { q: "Qual é o número de emergência na Coreia?", a: "112 para a polícia, 119 para bombeiros e ambulância." },
        { q: "Existe na Coreia uma linha de apoio em português?", a: "Não. Nem o Immigration Contact Center 1345 nem a Korea Travel Helpline 1330 oferecem o português; recomenda-se o inglês. A linha da polícia 112 oferece interpretação 24 horas por dia em inglês e chinês." },
      ],
    },
  ],
};
