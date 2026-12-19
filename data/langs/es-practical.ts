import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Español – páginas prácticas tras la llegada (traducción de data/pages-practical.ts; modelo data/langs/de-practical.ts). 2026-12-19.
 * Lectores: España y Chile / América Latina. Tratamiento: usted.
 * ⚠️ España está exenta de la K-ETA hasta EXEMPT_UNTIL (→ tarjeta de llegada) y figura en la lista de e-gates.
 * ⚠️ Chile y el resto de América Latina NO están exentos (K-ETA obligatoria → sin tarjeta de llegada).
 *    e-gates: España sí, México sí, Chile no.
 * ⚠️ Teléfono 1345: español disponible (09–18 h). 1330: sin español.
 * ⚠️ Conducción / seguro médico / recomendaciones del ministerio: sin afirmaciones sobre España ni Chile (redacción neutral del inglés).
 * ⚠️ Cifras solo a través de F. No cambiar hechos, solo el idioma.
 */

/** Grafías localizadas. ⚠️ Los valores corresponden a FACTS (no escribir otras fechas). */
const EXEMPT_UNTIL = "31 de diciembre de 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 de marzo de 2026"; // = F.egateSince
const POWERBANK_SINCE = "20 de abril de 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 litro"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0,03 %"; // = F.bacLimit

const CHECKED = "12 de octubre de 2026";
/** Página añadida el 2026-11-15 en el modelo (aeropuertos), verificada ese día */
const CHECKED_NEW = "15 de noviembre de 2026";
/** Páginas que citan la fecha de la exención prorrogada */
const CHECKED_EXEMPT = "19 de diciembre de 2026";
const ADDED = "2026-12-19";

export const esPractical: PracticalPack = {
  ui: { faq: "Preguntas frecuentes", source: "Fuente", related: "Otros temas" },
  articles: [
    {
      slug: "llegada-a-corea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Llegada a Corea: guía práctica con K-ETA o con exención",
      description:
        "La K-ETA le permite embarcar. Lo que viene después –tarjeta de llegada, e-gates, dinero, devolución de impuestos, transporte, salud, emergencias– verificado en fuentes oficiales.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["tarjeta-de-llegada-y-e-gates", "exencion-keta-2027", "estancia-en-corea"],
      blocks: [
        {
          p: `La K-ETA –o la exención temporal, que hasta el ${EXEMPT_UNTIL} se aplica a numerosas nacionalidades, entre ellas la española (no a la chilena ni a las demás de América Latina)– solo resuelve una cuestión: si puede usted embarcar en un vuelo a Corea sin visado. No dice nada de lo que ocurre en el aeropuerto, de lo que puede llevar consigo, de cómo pagar, de cómo desplazarse ni de qué hacer si algo sale mal. De eso tratan estas páginas. Cada una se ha comprobado con la autoridad coreana competente y enlaza a ella.`,
        },
        { h2: "En la frontera" },
        { links: ["tarjeta-de-llegada-y-e-gates", "control-fronterizo-llegada", "cuarentena-alimentos", "franquicias-aduaneras-corea", "exencion-keta-2027", "medicamentos-de-viaje", "viajar-con-ninos", "pasaporte-y-datos"] },
        { h2: "Dinero" },
        { links: ["dinero-y-propinas", "devolucion-impuestos-corea"] },
        { h2: "Desplazarse y estar localizable" },
        { links: ["aeropuertos-corea", "transporte-y-t-money", "conducir-en-corea", "movil-y-tarjeta-sim", "enchufes-y-voltaje", "festivos-corea"] },
        { h2: "Salud y seguridad" },
        { links: ["atencion-medica-corea", "numeros-emergencia-corea", "tabaco-vapeo-alcohol"] },
        { h2: "El vuelo de regreso" },
        { links: ["liquidos-y-baterias-externas", "salida-y-reingreso", "estancia-en-corea"] },
        {
          note: "Un tema sin página propia: la validez del pasaporte. La legislación coreana exige un pasaporte válido; no hemos encontrado una validez residual mínima fijada oficialmente para quienes entran sin visado. Las aerolíneas y los países de tránsito pueden tener sus propias normas, por lo que conviene consultarlas.",
        },
      ],
    },
    {
      slug: "aeropuertos-corea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Los principales aeropuertos internacionales de Corea: Incheon, Gimpo, Gimhae y Jeju",
      description:
        "Compruebe la terminal de Incheon en su billete electrónico, calcule 1–2 horas para la entrada antes de reservar enlaces y utilice solo las paradas oficiales de taxi.",
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["llegada-a-corea", "tarjeta-de-llegada-y-e-gates", "transito-por-corea", "transporte-y-t-money"],
      blocks: [
        {
          p: "La mayoría de los visitantes internacionales llegan al Aeropuerto Internacional de Incheon, gestionado por Incheon International Airport Corporation. Gimpo, Gimhae (Busan) y Jeju los gestiona Korea Airports Corporation.",
        },
        { h2: "Incheon: dos terminales" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "En la Terminal 2 figuran, entre otras, Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan y Delta Air Lines",
            "En la Terminal 1 figuran, entre otras, Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines y otras aerolíneas extranjeras",
            "Información: 1577-2600 (de 7:00 a 22:00, todo el año)",
          ],
        },
        {
          note: "Según el aeropuerto de Incheon, la terminal real puede ser otra debido a vuelos en código compartido y otros acuerdos entre aerolíneas. Compruébela en su billete electrónico.",
        },
        { h2: "Llegada a Incheon" },
        {
          ul: [
            "Si llega al Concourse (edificio satélite), tome el tren lanzadera (24 horas) hasta la terminal",
            "A continuación se pasa el control de inmigración. Según la guía del aeropuerto de Incheon, solo los extranjeros no registrados rellenan una tarjeta de llegada; la guía de la K-ETA añade que los titulares de una K-ETA no tienen que presentarla. Con pasaporte español y sin K-ETA, por tanto, debe rellenarla; con pasaporte chileno y una K-ETA válida, no",
            "Después del control de inmigración, se baja por la escalera mecánica a la planta baja, donde está la recogida de equipajes",
          ],
        },
        { h2: "De Incheon a la ciudad" },
        {
          ul: [
            "El aeropuerto de Incheon recomienda calcular 1–2 horas para los trámites de entrada tras el aterrizaje si reserva transporte público",
            "Las estaciones del tren del aeropuerto (AREX) están en el Transportation Center, en la planta B1 de cada terminal. Según el plano de la línea, hay unos 44 minutos desde la Terminal 1 hasta el aeropuerto de Gimpo, donde puede enlazar con las líneas 5 y 9 del metro, la Gimpo Goldline y la Seohae Line",
            "El AREX también une las dos terminales: unos 6 minutos, 1.050 wones; el trayecto es de pago",
            "Los billetes de autobús se venden en la Terminal 1 en el interior, junto a las salidas 4 y 9, y en el exterior, cerca de las salidas 4, 6, 7, 8, 11 y 13",
            "Taxis: el aeropuerto de Incheon advierte de que son frecuentes la captación ilegal de clientes y los precios abusivos por parte de furgonetas (call vans) que se hacen pasar por taxis, y recomienda usar las paradas oficiales",
            "Envío de equipaje (T-Luggage): mostrador frente a los mostradores de facturación B en la 3.ª planta de la Terminal 1 y frente a los mostradores de facturación H en la 3.ª planta de la Terminal 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seúl)" },
        {
          p: "El Aeropuerto Internacional de Gimpo se encuentra en 112 Haneul-gil, Gangseo-gu, Seúl, y tiene terminales separadas para vuelos nacionales e internacionales. La estación Gimpo Airport conecta el tren del aeropuerto con las líneas 5 y 9 del metro, la Gimpo Goldline y la Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "El Aeropuerto Internacional de Gimhae se encuentra en Gangseo-gu, Busan. En octubre de 2007 se inauguró una nueva terminal internacional, ampliada en julio de 2017. El autobús limusina a Seomyeon y Bujeon sale de la dársena 3 de la planta baja de ambas terminales, internacional y nacional.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "El Aeropuerto Internacional de Jeju se encuentra en 2 Gonghang-ro, Jeju-si, Jeju-do. El autobús limusina 600 para delante de la puerta 5",
            `Desde el 1 de septiembre de 2022, los viajeros de países sujetos a la K-ETA necesitan una K-ETA antes de embarcar en un avión o barco con destino a Jeju desde el extranjero, salvo que les ampare una exención, igual que en el resto de Corea. Los pasaportes españoles están actualmente exentos hasta el ${EXEMPT_UNTIL}; con pasaporte chileno se necesita la K-ETA`,
            "Además, para Jeju existe una exención de visado propia para viajes y tránsitos con vuelo o barco internacional directo, con una estancia de 30 días limitada a Jeju. Algunas nacionalidades quedan excluidas; la lista figura en el Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "El registro en los e-gates el mismo día de la llegada –al que pueden acogerse los pasaportes españoles, pero no los chilenos– se explica en la página sobre la tarjeta de llegada y los e-gates.",
        },
      ],
      faq: [
        { q: "¿A qué terminal de Incheon llego?", a: "Depende de la aerolínea, y en los vuelos en código compartido puede variar. Según el aeropuerto de Incheon, debe comprobar la terminal en su billete electrónico." },
        { q: "¿Cómo se va de la Terminal 1 a la Terminal 2 de Incheon?", a: "Con el tren del aeropuerto. El aeropuerto de Incheon indica unos 6 minutos y una tarifa de 1.050 wones; el trayecto es de pago." },
      ],
    },
    {
      slug: "tarjeta-de-llegada-y-e-gates",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Tarjeta de llegada y e-gates en Corea: quién rellena qué y quién pasa más rápido",
      description: `Sin K-ETA se rellena una tarjeta de llegada (en línea desde ${F.earrivalDaysBefore} días antes). Desde el ${EGATE_SINCE}, viajeros de ${F.egateMinAge} años o más de ${F.egateCountries} países pueden usar los e-gates.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["llegada-a-corea", "viajar-con-ninos", "exencion-keta-2027"],
      blocks: [
        {
          p: "Dos cuestiones determinan cómo será su llegada a Corea, y ninguna de ellas es la K-ETA en sí: si tiene que presentar una tarjeta de llegada y si puede usar las puertas automáticas en lugar de los mostradores atendidos por agentes.",
        },
        { h2: "Quién debe presentar una tarjeta de llegada" },
        {
          p: "En principio, todo extranjero presenta una tarjeta de llegada al entrar en Corea. La excepción más importante para los visitantes es una K-ETA válida: quien la tiene y entra sin visado no necesita la tarjeta. Todos los demás sí, incluidos quienes no necesitan K-ETA. En la práctica: con pasaporte español (exento) se rellena la tarjeta; con pasaporte chileno y una K-ETA válida, no.",
        },
        {
          ul: [
            `Nacionales de países con exención temporal de la K-ETA (hasta el ${EXEMPT_UNTIL}, entre ellos España): tarjeta obligatoria`,
            `Menores de hasta ${F.ketaChildMaxAge} años y personas de ${F.ketaSeniorMinAge} años o más exentos de la K-ETA: tarjeta obligatoria`,
            "Titulares de un visado: tarjeta obligatoria (aunque tengan además una K-ETA, si entran con el visado)",
            "Titulares de una K-ETA válida que entran sin visado (por ejemplo, con pasaporte chileno): sin tarjeta",
          ],
        },
        {
          note: "Esta es la única ventaja práctica de solicitar la K-ETA estando exento: según las autoridades coreanas, los viajeros exentos pueden presentar la solicitud de todos modos, pagar la tasa y ahorrarse así la tarjeta de llegada. Si eso compensa la tasa lo decide usted; la tarjeta es gratuita y se rellena en pocos minutos.",
        },
        { h2: "La e-Arrival card (tarjeta de llegada electrónica)" },
        {
          ul: [
            `Se rellena en e-arrivalcard.go.kr a partir de ${F.earrivalDaysBefore} días antes de la llegada, contados en hora de Corea e incluido el día de llegada (llegada el día 31: presentación el 29, el 30 o el 31)`,
            "Es gratuita. El sitio oficial funciona en el navegador del ordenador y del móvil; no existe aplicación",
            "Tiene el mismo efecto que la tarjeta en papel, que sigue disponible si la prefiere",
            `Caduca ${F.earrivalValidHours} horas después de presentarla y también al pasar el control de inmigración; para cada entrada hay que rellenar una nueva`,
            "También puede rellenarse después del aterrizaje, siempre que todavía no haya llegado al mostrador de inmigración",
            "Es un sistema distinto de la K-ETA. Los sitios que tramitan ambas a la vez y cobran por ello no son oficiales",
          ],
        },
        { source: { label: "Ministerio de Justicia — guía de la e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Ministerio de Justicia — quién debe rellenar la e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Huellas dactilares y fotografía" },
        {
          p: `A los extranjeros de ${F.biometricsMinAge} años o más se les escanean ambos dedos índices y se les toma una fotografía facial al entrar. Los menores de ${F.biometricsMinAge} años están exentos.`,
        },
        { source: { label: "Korea Immigration Service — cotejo de huellas dactilares de extranjeros", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "e-Gates de llegada para visitantes" },
        {
          p: `Desde el ${EGATE_SINCE}, los visitantes de ${F.egateMinAge} años o más que entran sin visado procedentes de ${F.egateCountries} países y regiones pueden registrarse a su llegada y utilizar después las puertas automáticas de entrada. España figura en la lista, que incluye los Estados de la UE y del espacio Schengen y, entre otros, el Reino Unido, Canadá, Japón, Taiwán, Hong Kong, Macao, Singapur, los Emiratos Árabes Unidos, México, Australia y Nueva Zelanda. México es el único país latinoamericano de la lista; Chile no figura en ella, como tampoco Estados Unidos.`,
        },
        {
          ul: [
            "Hay mostradores de registro en las salas de llegada de los aeropuertos de Incheon (Terminales 1 y 2) y Jeju",
            "El procedimiento: escanear el pasaporte, registrar las huellas dactilares y el rostro, y pasar por la puerta",
            "Una vez registrado, puede usar las puertas también en viajes posteriores y en otros aeropuertos",
          ],
        },
        { h2: "e-Gates a la salida" },
        {
          p: `A la salida es más sencillo: los visitantes de corta estancia de ${F.egateMinAge} años o más pueden usar los e-gates de salida sin registro previo.`,
        },
        { source: { label: `Nota de prensa del Ministerio de Justicia, 16 de marzo de 2026 — e-gates de llegada abiertos a ${F.egateCountries} países (en coreano, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Usar un e-gate no cambia nada en su estancia. El tiempo que puede permanecer sigue derivándose de la exención de visado aplicable a su país, y no es la K-ETA lo que da acceso a las puertas.",
        },
      ],
      faq: [
        {
          q: "¿Necesito una tarjeta de llegada si España está exenta de la K-ETA?",
          a: "Sí. Los viajeros con exención temporal, así como los menores y mayores exentos por edad, deben presentar una tarjeta de llegada, en línea (e-Arrival card) o en papel. Solo quedan dispensados los titulares de una K-ETA válida que entran sin visado, como los viajeros con pasaporte chileno que la hayan obtenido.",
        },
        {
          q: "¿Pueden los españoles utilizar los e-gates de llegada en Corea?",
          a: `Sí. España es uno de los ${F.egateCountries} países y regiones cuyos nacionales de ${F.egateMinAge} años o más que entran sin visado pueden, desde el ${EGATE_SINCE}, registrarse a la llegada en Incheon o Jeju y usar después las puertas. Chile no figura en la lista; de América Latina solo figura México.`,
        },
        {
          q: "¿Es la e-Arrival card lo mismo que la K-ETA?",
          a: `No. La e-Arrival card es una declaración de entrada gratuita para una sola entrada; la K-ETA es una autorización de viaje de pago con una validez de hasta ${F.validYears} años. El sitio oficial lo advierte expresamente.`,
        },
      ],
    },
    {
      slug: "liquidos-y-baterias-externas",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Vuelo de regreso desde Corea: la norma de ${LIQUID_ML} y un máximo de ${F.powerBankMax} baterías externas`,
      description: `Equipaje de mano: líquidos en envases de hasta ${LIQUID_ML} en una bolsa de ${LIQUID_BAG}. Desde el ${POWERBANK_SINCE}, máximo ${F.powerBankMax} baterías externas por persona y sin cargar a bordo.`,
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "devolucion-impuestos-corea", "medicamentos-de-viaje"],
      blocks: [
        {
          p: "Las normas sobre líquidos en el control de seguridad de los aeropuertos coreanos son las habituales a nivel internacional. La novedad de 2026 es la norma sobre baterías externas: Corea aplica ahora una de las más estrictas, y ha sido adoptada como norma internacional.",
        },
        { h2: "Líquidos en el equipaje de mano (vuelos internacionales)" },
        {
          ul: [
            `Cada envase, de ${LIQUID_ML} como máximo; cuenta la capacidad del envase, no lo que quede dentro`,
            `Todos los envases, en una bolsa de plástico transparente y cerrada de hasta ${LIQUID_BAG} por persona`,
            "También cuentan los alimentos líquidos o en gel, incluidos el gochujang y el kimchi",
            "En los vuelos nacionales dentro de Corea no hay límite de líquidos",
          ],
        },
        { h2: "Excepciones" },
        {
          ul: [
            `Productos para bebés de hasta ${F.babyItemsMaxAge} años –leche, agua, zumo, comida infantil, toallitas húmedas– en la cantidad necesaria para el vuelo`,
            `Medicamentos líquidos de más de ${LIQUID_ML} (por ejemplo, insulina) con certificado médico o receta en coreano o en inglés, en la cantidad necesaria a bordo; el resto, en el equipaje facturado`,
            "Líquidos comprados en tiendas libres de impuestos en cualquier cantidad, pero solo dentro de la bolsa precintada, sin abrir hasta embarcar en el vuelo a su destino final",
          ],
        },
        {
          note: "Si hace escala en otro aeropuerto, se aplican allí sus normas y pueden retirarle líquidos aunque Incheon los haya dejado pasar. Consulte con su aerolínea antes de comprar en el duty free para un vuelo de conexión.",
        },
        { source: { label: "Incheon International Airport — artículos prohibidos y restringidos (en coreano)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — preguntas frecuentes sobre artículos restringidos (en coreano)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Baterías externas desde el ${POWERBANK_SINCE}` },
        {
          ul: [
            `Un máximo de ${F.powerBankMax} baterías externas por persona, cada una de ${F.powerBankWh} como máximo`,
            "Las baterías de entre 100 y 160 Wh requieren la autorización de la aerolínea; por encima de 160 Wh no se admiten",
            "Solo en el equipaje de mano; no se admiten en el equipaje facturado",
            "A bordo no se puede cargar la batería externa ni usarla para cargar el móvil u otros dispositivos",
          ],
        },
        {
          p: "Corea introdujo la norma tras el incendio de una batería externa a bordo de un avión de Air Busan en enero de 2025. La Organización de Aviación Civil Internacional (OACI) la incorporó el 27 de marzo de 2026 a su reglamentación de mercancías peligrosas. Algunos países ya aplican normas más estrictas; compruebe los límites de su aerolínea también para el vuelo de regreso.",
        },
        { source: { label: "Ministerio de Territorio, Infraestructura y Transporte — normas sobre baterías externas, 8 de abril de 2026 (en coreano)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Es posible que lea que los aeropuertos coreanos han flexibilizado el límite de líquidos gracias a nuevos escáneres. No lo hemos encontrado en los sitios web del Ministerio de Transporte ni del aeropuerto de Incheon, donde sigue figurando la norma de ${LIQUID_ML}; planifique, por tanto, con ella.`,
        },
      ],
      faq: [
        {
          q: "¿Puedo llevar kimchi en el equipaje de mano?",
          a: `Solo en envases de hasta ${LIQUID_ML} dentro de la bolsa de ${LIQUID_BAG}; el aeropuerto de Incheon lo trata como alimento líquido. Las cantidades mayores deben ir en el equipaje facturado.`,
        },
        {
          q: "¿Cuántas baterías externas puedo llevar en un vuelo desde Corea?",
          a: `Desde el ${POWERBANK_SINCE}: hasta ${F.powerBankMax} por persona, cada una de ${F.powerBankWh} como máximo, solo en el equipaje de mano, y no puede cargarlas ni usarlas durante el vuelo.`,
        },
      ],
    },
    {
      slug: "dinero-y-propinas",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Dinero en Corea: wones, tarjetas, propinas y efectivo por encima de ${F.cashDeclareOver}`,
      description: `Las tarjetas se aceptan casi en todas partes, los mercados suelen pedir efectivo y la propina no es habitual. El efectivo y los cheques por encima de ${F.cashDeclareOver} se declaran a la entrada.`,
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "devolucion-impuestos-corea", "transporte-y-t-money"],
      blocks: [
        { p: "La moneda de Corea es el won (KRW, ₩). Hay billetes de 1.000, 5.000, 10.000 y 50.000 wones y monedas de 10, 50, 100 y 500 wones." },
        { h2: "Tarjetas y efectivo" },
        {
          ul: [
            "Según la Organización de Turismo de Corea, Visa, Mastercard, American Express, JCB y UnionPay se aceptan en la mayoría de los comercios, hoteles y grandes almacenes",
            "En los mercados tradicionales y en los puestos callejeros a menudo solo se acepta efectivo; lleve algo encima",
            "Las tarjetas de transporte prepago recargables, como T-money, sirven también como medio de pago en los comercios asociados que muestran el logotipo de la tarjeta",
            "El cambio de divisas se hace en un banco o en una casa de cambio autorizada; los bancos suelen abrir los días laborables de 9:00 a 16:00",
          ],
        },
        { source: { label: "Organización de Turismo de Corea — moneda y cambio de divisas", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Propinas" },
        {
          p: "La Organización de Turismo de Corea lo dice con claridad: en Corea la propina no es necesaria ni se espera. El agua adicional y la reposición de los acompañamientos en los restaurantes son gratuitas.",
        },
        { source: { label: "Organización de Turismo de Corea — sobre la comida coreana", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Si lleva más de ${F.cashDeclareOver}` },
        {
          p: `Si las divisas, los billetes en wones y los cheques que lleve consigo –incluidos los cheques bancarios en wones– suman en conjunto más de ${F.cashDeclareOver}, debe declararlo en la aduana a su llegada. Marque el punto 3 de la declaración de aduana e indique el importe; la aduana le expedirá un certificado de declaración. No puede expedirse una vez que haya salido de la zona de llegadas, así que hágalo al llegar.`,
        },
        {
          ul: [
            "Se trata de una obligación de declarar, no de un límite: puede entrar con más si lo declara",
            `Quien no declara se expone a una multa de hasta ${F.cashAdminFineMax}`,
            `Si el importe no declarado supera ${F.cashCriminalOver}, constituye delito (hasta un año de prisión o multa)`,
            "A la salida, los visitantes pueden sacar sin nueva declaración hasta el importe que declararon a la entrada",
          ],
        },
        { source: { label: "Korea Customs Service — declaración de divisas", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Ley de Transacciones en Divisas (Foreign Exchange Transactions Act) (en coreano)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "¿Se deja propina en los restaurantes coreanos?", a: "No. Según la Organización de Turismo de Corea, en Corea la propina no es necesaria ni se espera." },
        {
          q: "¿Cuánto efectivo puedo llevar a Corea?",
          a: `No hay límite. Sin embargo, si las divisas, los billetes en wones y los cheques suman en conjunto más de ${F.cashDeclareOver}, debe declarar el importe en la aduana a su llegada.`,
        },
      ],
    },
    {
      slug: "devolucion-impuestos-corea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Devolución de impuestos en Corea: desde ${F.taxRefundMin}, también en la propia tienda`,
      description: `Los visitantes recuperan el IVA a partir de ${F.taxRefundMin} por compra. En la tienda al momento: compras inferiores a ${F.immediateRefundPerPurchase}, hasta ${F.immediateRefundTotal} por viaje.`,
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "dinero-y-propinas", "liquidos-y-baterias-externas"],
      blocks: [
        {
          p: "Los precios en Corea incluyen el IVA. Los visitantes extranjeros pueden obtener su devolución por los artículos que se llevan a casa, siempre que compren en una tienda adherida al sistema tax free y los artículos salgan de Corea dentro del plazo.",
        },
        { h2: "Quién tiene derecho" },
        {
          ul: [
            "Los no residentes en Corea; la Organización de Turismo de Corea lo describe como extranjeros que permanecen en Corea menos de seis meses",
            "No tienen derecho los residentes en Corea, las empresas ni los diplomáticos y militares destinados en Corea",
          ],
        },
        { h2: "Las reglas" },
        {
          ul: [
            `Un mínimo de ${F.taxRefundMin} por compra (impuestos incluidos) en una tienda que ofrezca compras tax free`,
            `Los artículos deben salir de Corea en un plazo de ${F.taxRefundExportMonths} meses desde la compra`,
            "Quedan excluidos los productos del tabaco, los medicamentos que generan dependencia y los artículos cuya importación o exportación está prohibida",
          ],
        },
        { h2: "Devolución inmediata en la tienda" },
        {
          p: `Muchas tiendas descuentan el impuesto directamente en caja. Solo es posible si cada compra es inferior a ${F.immediateRefundPerPurchase} y si el total de sus compras con devolución inmediata durante el viaje no supera ${F.immediateRefundTotal}. Por encima de esas cantidades, la devolución se solicita después.`,
        },
        { h2: "Devolución en el aeropuerto o en la ciudad" },
        {
          ul: [
            "Al salir, tenga a mano el pasaporte, los recibos y los artículos (sin abrir ni usar); la aduana puede pedir verlos",
            "En los aeropuertos con quioscos de aduanas, introduzca en el quiosco los datos del pasaporte y de los recibos; solo debe acudir al mostrador de aduanas si se le selecciona para una inspección",
            `Los mostradores de devolución en la ciudad aceptan recibos de hasta ${F.downtownRefundCap} por recibo; en los aeropuertos y terminales de ferris no hay límite`,
          ],
        },
        { source: { label: "Korea Customs Service — devolución de impuestos", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Organización de Turismo de Corea — compras libres de impuestos y devolución", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Régimen especial del IVA para turistas extranjeros – Decreto presidencial (en coreano)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "El importe de la devolución debe consultarse en la tienda y no en una guía: depende de la compra y del operador de devoluciones, y no hemos encontrado una tabla oficial que podamos reproducir.",
        },
      ],
      faq: [
        { q: "¿A partir de qué importe hay devolución de impuestos en Corea?", a: `A partir de ${F.taxRefundMin} por compra, impuestos incluidos, en una tienda tax free adherida.` },
        {
          q: "¿Puedo recuperar el impuesto en el momento en la tienda?",
          a: `Sí, en las tiendas que lo ofrecen, si la compra es inferior a ${F.immediateRefundPerPurchase} y el total de sus devoluciones inmediatas durante el viaje no supera ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "medicamentos-de-viaje",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Llevar medicamentos a Corea: qué requiere autorización antes del viaje",
      description: `Medicamentos habituales: hasta ${F.medsBottles} frascos o ${F.medsMonths} meses de tratamiento. Fármacos para el TDAH, codeína, somníferos y otras sustancias controladas, solo con autorización.`,
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "atencion-medica-corea", "liquidos-y-baterias-externas"],
      blocks: [
        {
          p: "La mayoría de los viajeros llevan unos pocos envases de medicamentos habituales y no tienen de qué preocuparse. Una minoría lleva algo que la legislación coreana considera sustancia controlada –a menudo un medicamento totalmente corriente en su país– y para ello se necesita una autorización antes del viaje, no una declaración en el aeropuerto.",
        },
        { h2: "Medicamentos habituales para uso personal" },
        {
          ul: [
            `Hasta ${F.medsBottles} frascos o hasta ${F.medsMonths} meses de tratamiento según la dosis prescrita`,
            `Se computan dentro de su franquicia libre de impuestos de ${F.customsGoodsAllowance}; no se añaden a ella`,
            "Algunos medicamentos que la aduana considera susceptibles de abuso (por ejemplo, ciertos fármacos para la disfunción eréctil) están limitados a la receta de un médico coreano",
          ],
        },
        { source: { label: "Aduana de Incheon — medicamentos a la entrada (en coreano)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Medicamentos con estupefacientes o psicotrópicos" },
        {
          p: "Si un medicamento contiene un estupefaciente o un psicotrópico, la legislación coreana lo trata como tal, aunque en su país se venda sin receta o se lo haya prescrito un médico. Quien lo introduzca sin la autorización previa del Ministerio de Seguridad de Alimentos y Medicamentos (MFDS) puede ser procesado penalmente.",
        },
        {
          p: "La aduana coreana menciona, entre otros, estos principios activos:",
        },
        {
          ul: [
            "Codeína, morfina, oxicodona, tapentadol, metadona",
            "Metilfenidato y anfetaminas, medicamentos habituales para el TDAH",
            "Zolpidem, alprazolam, diazepam, lorazepam, clonazepam: somníferos y tranquilizantes",
            "Dextrometorfano, presente en algunos antitusivos y antigripales",
          ],
        },
        { h2: "Cómo obtener la autorización" },
        {
          ul: [
            "Solicítela antes del viaje, en línea, al MFDS a través del portal nedrug.mfds.go.kr (solicitud de importación de estupefacientes para tratamiento personal)",
            "Necesitará una copia de sus documentos de viaje, un documento con el medicamento, la cantidad, la duración de la estancia y el motivo, y un diagnóstico médico (de un centro sanitario coreano o extranjero), o bien una autorización de exportación del gobierno del país de salida",
            "La norma se aplica por igual a coreanos y extranjeros",
          ],
        },
        { source: { label: "Korea Customs Service — medicamentos con estupefacientes (en coreano)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministerio de Seguridad de Alimentos y Medicamentos (MFDS) — importación de estupefacientes para tratamiento personal", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Cannabis y CBD" },
        {
          p: "Todos los productos de cannabis –incluidos el aceite de CBD y los cartuchos para vapear– son delito al introducirlos en Corea, aunque sean legales en su país.",
        },
        {
          note: "No sabemos cuánto tarda el MFDS en resolver; no publica un plazo de tramitación. Presente la solicitud cuanto antes y, si no está seguro de si un principio activo está controlado, consulte al MFDS antes de viajar.",
        },
      ],
      faq: [
        {
          q: "¿Puedo llevar mi medicación para el TDAH a Corea?",
          a: "El metilfenidato y las anfetaminas están controlados en Corea. Necesita, antes del viaje, una autorización del Ministerio de Seguridad de Alimentos y Medicamentos, que se solicita en línea con un diagnóstico médico.",
        },
        {
          q: "¿Está permitido el aceite de CBD en Corea?",
          a: "No. Según la aduana coreana, la introducción de cualquier producto de cannabis, incluidos el aceite de CBD y los cartuchos para vapear, es delito.",
        },
      ],
    },
    {
      slug: "tabaco-vapeo-alcohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Tabaco, vapeo y alcohol en Corea: ${F.customsAgeMin} años según el año de nacimiento, multa de ${F.smokingFine}`,
      description: `El alcohol y el tabaco se venden a partir del año en que se cumplen ${F.customsAgeMin} años. Fumar o vapear donde está prohibido cuesta ${F.smokingFine}. Tasa de alcoholemia: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "conducir-en-corea", "dinero-y-propinas"],
      blocks: [
        { h2: "La edad mínima" },
        {
          p: `Está prohibido vender alcohol y tabaco a menores de ${F.customsAgeMin} años. Corea lo calcula por año de nacimiento: a partir del 1 de enero del año en que cumple ${F.customsAgeMin} años, se le considera adulto a estos efectos. Los vendedores deben comprobar la edad y la identidad, así que lleve consigo el pasaporte.`,
        },
        { source: { label: "Ley de Protección de Menores (Juvenile Protection Act) (en coreano)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Dónde no se puede fumar" },
        {
          p: "Gran parte de la vida pública es, por ley, libre de humo. La Ley de Promoción de la Salud (National Health Promotion Act) declara zonas sin humo instalaciones enteras, entre ellas:",
        },
        {
          ul: [
            "Salas de espera y andenes de aeropuertos, estaciones de tren y terminales de autobús, pasos subterráneos y los medios de transporte de mayor tamaño",
            "Hoteles y otros alojamientos turísticos",
            "Restaurantes, cafeterías y panaderías a partir de cierta superficie",
            "Hospitales, centros educativos y baños públicos",
            "Otros lugares que los municipios determinan por ordenanza, a menudo parques, paradas de autobús y calles",
          ],
        },
        {
          p: `Quien fuma en una zona sin humo paga una multa de ${F.smokingFine} (en las zonas fijadas por los municipios, de hasta ese importe).`,
        },
        { h2: "Los cigarrillos electrónicos también cuentan" },
        {
          p: "Desde el 24 de abril de 2026, la legislación coreana considera tabaco también los productos con nicotina natural o sintética. El Ministerio de Sanidad confirma que los cigarrillos electrónicos con nicotina sintética están sujetos a las mismas prohibiciones que los cigarrillos.",
        },
        { source: { label: "Ministerio de Sanidad y Bienestar — cigarrillos electrónicos con nicotina sintética, 23 de junio de 2026 (en coreano)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Ley de Promoción de la Salud (National Health Promotion Act) (en coreano)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alcohol en la vía pública" },
        {
          p: "No existe una prohibición nacional de consumir alcohol en la vía pública. Los municipios pueden establecer por ordenanza zonas sin alcohol, con multas de hasta 100.000 wones; fíjese en los carteles en parques y lugares similares.",
        },
        { h2: "Alcohol al volante" },
        {
          p: `El límite es una tasa de alcohol en sangre del ${BAC}, y se aplica tanto a las bicicletas como a los automóviles.`,
        },
        { source: { label: "Ley de Tráfico (Road Traffic Act) (en coreano)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Para introducir cigarrillos y alcohol en Corea se aplica la franquicia aduanera (${F.customsCigarettes} cigarrillos; alcohol hasta ${F.customsAlcoholLitres} litros y ${F.customsAlcoholValue}); los viajeros menores de ${F.customsAgeMin} años no tienen franquicia para ninguno de los dos.`,
        },
      ],
      faq: [
        { q: "¿A partir de qué edad se puede beber alcohol en Corea?", a: `A partir de los ${F.customsAgeMin} años, contados por año de nacimiento: desde el 1 de enero del año en que cumple ${F.customsAgeMin} años puede comprar alcohol y tabaco.` },
        { q: "¿Puedo vapear donde está prohibido fumar?", a: "No. Los cigarrillos electrónicos, incluidos los líquidos con nicotina sintética, se consideran tabaco y no pueden usarse en zonas sin humo." },
      ],
    },
    {
      slug: "viajar-con-ninos",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Viajar a Corea con niños: hasta los ${F.ketaChildMaxAge} años sin K-ETA, pero con tarjeta de llegada`,
      description: `Los menores que el día de entrada tengan ${F.ketaChildMaxAge} años o menos no necesitan K-ETA, pero sí tarjeta de llegada. Qué más se aplica a las familias en la frontera y en el avión.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["llegada-a-corea", "tarjeta-de-llegada-y-e-gates", "liquidos-y-baterias-externas", "exencion-keta-2027"],
      blocks: [
        { h2: "K-ETA: exención por edad" },
        {
          p: `Desde el 3 de julio de 2023, los viajeros que el día de su entrada en Corea tengan ${F.ketaChildMaxAge} años o menos –o ${F.ketaSeniorMinAge} años o más– están exentos de la K-ETA. Lo que cuenta es la edad el día de entrada: quien cumple 18 años antes de llegar necesita su propia K-ETA, salvo que su nacionalidad goce de la exención temporal hasta el ${EXEMPT_UNTIL}, como ocurre actualmente con los pasaportes españoles. Con pasaporte chileno, un joven de 18 años necesita su propia K-ETA.`,
        },
        { source: { label: "K-ETA — aviso sobre la exención por edad (en coreano)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "La tarjeta de llegada sigue siendo obligatoria" },
        {
          p: "Como los menores exentos no tienen K-ETA, deben presentar una tarjeta de llegada, en línea mediante la e-Arrival card o en papel. Los menores de 14 años no pueden ser el titular principal de una solicitud, por lo que uno de los progenitores rellena la tarjeta para la familia; las solicitudes de grupo de más de 9 personas solo funcionan desde un ordenador.",
        },
        {
          p: "Según el aviso oficial de la K-ETA, los viajeros exentos por edad pueden solicitar igualmente una K-ETA (y pagar la tasa) si desean aprovechar sus ventajas, como no tener que rellenar la tarjeta de llegada.",
        },
        { source: { label: "Ministerio de Justicia — quién debe rellenar la e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "En el control de inmigración" },
        {
          ul: [
            `Los menores de ${F.biometricsMinAge} años no facilitan huellas dactilares ni fotografía facial a la entrada`,
            `Los e-gates de llegada son para visitantes de ${F.egateMinAge} años o más (y solo para las nacionalidades de la lista, como la española, no la chilena); por eso las familias suelen separarse: los adultos por la puerta automática y los niños por el mostrador atendido`,
          ],
        },
        { h2: "En el vuelo de regreso" },
        {
          p: `Los productos para bebés de hasta ${F.babyItemsMaxAge} años –leche, agua, zumo, comida infantil, toallitas húmedas– pueden llevarse en cabina por encima del límite de ${LIQUID_ML}, en la cantidad necesaria para el vuelo.`,
        },
        {
          note: "No hemos encontrado ninguna obligación oficial coreana de presentar una autorización de los progenitores cuando un menor viaja solo o con uno de ellos. Las aerolíneas o las autoridades de su propio país pueden exigirla igualmente; consúltelo con ellas.",
        },
      ],
      faq: [
        { q: "¿Necesita mi hijo una K-ETA para ir a Corea?", a: `No, si el día de entrada tiene ${F.ketaChildMaxAge} años o menos. A partir de los 18 años en la fecha de entrada necesita la suya propia, salvo que su nacionalidad esté exenta temporalmente, como la española hasta el ${EXEMPT_UNTIL}. Con pasaporte chileno, a partir de los 18 años la necesita.` },
        { q: "¿Necesita mi hijo una tarjeta de llegada?", a: "Sí. Los menores sin K-ETA presentan una tarjeta de llegada; uno de los progenitores puede rellenarla por ellos en el sitio de la e-Arrival card." },
      ],
    },
    {
      slug: "transporte-y-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Desplazarse por Corea: T-money, autobuses sin efectivo y la Climate Card de Seúl",
      description: "Una tarjeta prepago sirve casi en todas partes. Muchos autobuses no aceptan efectivo y, desde el 1 de octubre de 2026, la Climate Card de Seúl solo es válida en Seúl.",
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "dinero-y-propinas", "movil-y-tarjeta-sim"],
      blocks: [
        {
          p: "Corea es uno de los pocos países en los que, con una sola tarjeta prepago, se puede usar casi cualquier autobús, metro o taxi. Para el visitante, lo más práctico es comprar una el primer día.",
        },
        { h2: "Tarjetas T-money y EZL" },
        {
          ul: [
            "Según la Organización de Turismo de Corea, las tarjetas T-money y EZL funcionan en prácticamente todo el transporte público de Corea: metro, autobuses urbanos, autobuses exprés e interurbanos, taxis y trenes",
            "Se venden en tiendas de conveniencia de todo el país y en los mostradores de información del metro de Seúl (líneas 1–8); la tarjeta en sí cuesta entre 3.000 y 5.000 wones",
            "Se recargan en las máquinas del metro o en tiendas de conveniencia",
            "Pagando con tarjeta se obtiene el descuento por transbordo entre autobús y metro; pagando en efectivo, no",
          ],
        },
        { source: { label: "Organización de Turismo de Corea — tarjetas de transporte", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Muchos autobuses no aceptan efectivo" },
        {
          p: "Las ciudades coreanas están pasando sus autobuses a un sistema sin efectivo. Seúl cita 183 líneas sin efectivo (enero de 2026), mientras que otros autobuses de Seúl todavía lo aceptan. Según la Organización de Turismo de Corea, todos los autobuses urbanos de Incheon, Daegu y Gwangju funcionan sin efectivo. Las reglas de transbordo gratuito también varían de una ciudad a otra: Seúl permite hasta cuatro transbordos gratuitos y Busan, dos.",
        },
        { source: { label: "Ayuntamiento de Seúl — líneas de autobús sin efectivo, enero de 2026 (en coreano)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Organización de Turismo de Corea — autobuses urbanos", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Billetes de corta duración de la Climate Card de Seúl" },
        {
          ul: [
            "Billetes de viajes ilimitados para 1, 2, 3, 5 o 7 días, a precios de 5.000 a 20.000 wones, en una tarjeta física que cuesta 3.000 wones",
            "El billete empieza a contar al cargarlo; no se puede cargar por adelantado para una fecha posterior",
            "Desde el 1 de octubre de 2026 es válido en el metro dentro de Seúl, en los autobuses urbanos y de barrio matriculados en Seúl (incluidos los nocturnos y los circulares) y para bajarse en las Terminales 1 y 2 del aeropuerto de Incheon",
            "Las zonas fuera de Seúl antes incluidas –Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju y otras– ya no lo están",
            "Desde el 17 de marzo de 2026, las nuevas máquinas expendedoras de las líneas 1–8 del metro de Seúl aceptan tarjetas Visa y Mastercard extranjeras para comprar y recargar el billete, con una comisión media del 3,7 %",
          ],
        },
        { source: { label: "Ayuntamiento de Seúl — ámbito de los billetes de corta duración de la Climate Card desde el 1 de octubre de 2026 (en coreano)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Ayuntamiento de Seúl — tarjetas extranjeras en las máquinas expendedoras desde el 17 de marzo de 2026 (en coreano)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Algunas páginas en inglés, incluso oficiales, describen todavía el ámbito anterior de la Climate Card e indican que no se pueden usar tarjetas extranjeras. La información vigente son los comunicados del Ayuntamiento de Seúl de octubre de 2026 enlazados arriba.",
        },
      ],
      faq: [
        { q: "¿Funciona T-money fuera de Seúl?", a: "Sí. Según la Organización de Turismo de Corea, las tarjetas T-money y EZL funcionan en prácticamente todo el transporte público del país, incluidos taxis y trenes." },
        { q: "¿Puedo pagar el autobús en efectivo en Corea?", a: "No siempre. Muchos autobuses urbanos funcionan sin efectivo: 183 líneas en Seúl y, según la Organización de Turismo de Corea, todos los autobuses urbanos de Incheon, Daegu y Gwangju. Consiga primero una tarjeta de transporte." },
      ],
    },
    {
      slug: "movil-y-tarjeta-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Tarjeta SIM o eSIM en Corea: no olvide el pasaporte",
      description: "Los operadores móviles coreanos deben verificar su identidad; en el caso de los visitantes, con el pasaporte. Dónde conseguir SIM prepago y eSIM, y qué cambia en 2026.",
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "transporte-y-t-money", "numeros-emergencia-corea"],
      blocks: [
        { h2: "Dónde conseguirla" },
        {
          ul: [
            "Los centros de roaming de los operadores coreanos en los grandes aeropuertos internacionales –Incheon, Gimpo, Gimhae y Jeju– venden tarjetas SIM prepago (USIM) y entregan las pedidas en línea",
            "En la Terminal 1 de Incheon, los tres operadores tienen centros de roaming abiertos las 24 horas en la planta de llegadas",
            "Las grandes cadenas de tiendas de conveniencia también venden tarjetas USIM físicas, aunque la disponibilidad varía según el establecimiento",
            "Las eSIM se compran en línea y se configuran mediante código QR; compruebe antes si su teléfono admite eSIM",
          ],
        },
        { source: { label: "Organización de Turismo de Corea — electricidad y comunicaciones", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — servicios de telecomunicaciones", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "La verificación de identidad es obligatoria por ley" },
        {
          p: "La legislación coreana obliga a los operadores móviles a verificar la identidad de toda persona que contrate una línea –también a través de distribuidores y tiendas– y les permite denegar el contrato si usted se niega. Para los extranjeros, el pasaporte es uno de los documentos admitidos. Llévelo consigo al comprar la SIM.",
        },
        { source: { label: "Decreto de aplicación de la Ley de Telecomunicaciones, artículo 37-7 (en coreano)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Qué ha cambiado en 2026" },
        {
          ul: [
            "Corea está endureciendo el alta de líneas móviles para combatir el fraude. Desde el 6 de julio de 2026 se introduce gradualmente una verificación facial para las altas con documento de identidad o permiso de conducir coreanos",
            "Según el Ministerio de Ciencia y TIC, el número de líneas que un extranjero puede abrir con un pasaporte se ha reducido de dos a una",
            "Está previsto que la verificación con fotografía se amplíe en el segundo semestre de 2026 a los documentos de identidad de extranjeros y en 2027 a los pasaportes",
          ],
        },
        { source: { label: "Ministerio de Ciencia y TIC — medidas contra el uso fraudulento de líneas móviles, 30 de junio de 2026 (en coreano)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "No indicamos precios ni recomendamos operadores. Que una eSIM solo de datos concreta pida el pasaporte depende del producto; la verificación de identidad legal se aplica a los contratos con operadores móviles coreanos.",
        },
      ],
      faq: [
        { q: "¿Necesito el pasaporte para comprar una tarjeta SIM en Corea?", a: "Sí. La legislación coreana obliga a los operadores móviles a verificar la identidad de sus clientes y, para los extranjeros, el pasaporte es un documento admitido." },
        { q: "¿Puedo comprar una tarjeta SIM en el aeropuerto de Incheon?", a: "Sí. Los centros de roaming de los operadores en Incheon venden tarjetas SIM prepago; en la Terminal 1, los tres operadores tienen centros abiertos las 24 horas en la planta de llegadas." },
      ],
    },
    {
      slug: "enchufes-y-voltaje",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Enchufes y voltaje en Corea: 220 V, 60 Hz, dos clavijas redondas",
      description: "Los enchufes coreanos son de dos clavijas redondas, a 220 voltios y 60 hercios. Los enchufes españoles suelen encajar sin adaptador; qué comprobar en el cargador.",
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "movil-y-tarjeta-sim"],
      blocks: [
        {
          p: "El voltaje estándar en Corea es de 220 voltios a 60 hercios, y las tomas domésticas tienen dos orificios redondos. Una página turística de la ciudad de Gangneung denomina estas tomas tipo C y F, las mismas que en Alemania, Francia, Austria, España y Grecia.",
        },
        { h2: "Qué significa para sus aparatos" },
        {
          ul: [
            "Las clavijas de Europa continental, incluidas las de España, encajan por lo general sin adaptador",
            "Las clavijas de patas planas –como las del Reino Unido, Estados Unidos, China continental, Taiwán y muchos otros lugares– necesitan un adaptador. Si viaja desde América Latina, compruebe el tipo de clavija de sus aparatos antes de salir",
            "Mire la etiqueta del cargador: si indica INPUT 100–240V, funciona a 220 V. Si solo indica 110 V o 120 V, no está preparado para el voltaje coreano",
            "Algunos hoteles prestan o venden adaptadores; también se venden en aeropuertos, en tiendas grandes y en tiendas de conveniencia",
          ],
        },
        { source: { label: "Organización de Turismo de Corea — electricidad y comunicaciones", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Reglamento de aplicación de la Ley del Sector Eléctrico, anexo 3 – voltaje y frecuencia estándar (en coreano, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "¿Qué tipo de enchufe se usa en Corea?", a: "Tomas para clavijas de dos patas redondas (tipos C y F), como en la mayor parte de Europa continental, incluida España. El voltaje es de 220 V a 60 Hz." },
        { q: "¿Necesito un adaptador en Corea para mis aparatos?", a: "Con clavijas de Europa continental, como las españolas, por lo general no. Con clavijas de patas planas, sí. En cualquier caso, compruebe en la etiqueta del cargador la indicación INPUT: con 100–240 V funciona a 220 V." },
      ],
    },
    {
      slug: "festivos-corea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Días festivos en Corea: lo que queda de 2026 y el año 2027",
      description: "Los festivos oficiales de Corea para finales de 2026 y todo 2027, con Seollal, Chuseok y los festivos sustitutorios, y dos festivos nuevos desde 2026.",
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "transporte-y-t-money", "estancia-en-corea"],
      blocks: [
        {
          p: "Los días festivos coreanos están fijados por ley, y los del calendario lunar cambian de fecha cada año. El gobierno publica el calendario oficial de cada año en el Boletín Oficial. Dos cambios de 2026 son importantes: el Día del Trabajo (1 de mayo) pasó a ser festivo, al igual que todas las fiestas nacionales, de modo que el Día de la Constitución (17 de julio) vuelve a ser festivo.",
        },
        { h2: "Lo que queda de 2026" },
        { ul: ["Viernes 25 de diciembre — Navidad"] },
        { h2: "2027 (calendario oficial)" },
        {
          ul: [
            "1 de enero (vie) — Año Nuevo",
            "6–8 de febrero (sáb–lun) — Seollal (Año Nuevo lunar), con festivo sustitutorio el 9 de febrero (mar)",
            "1 de marzo (lun) — Día del Movimiento de Independencia",
            "1 de mayo (sáb) — Día del Trabajo, festivo sustitutorio el 3 de mayo (lun)",
            "5 de mayo (mié) — Día del Niño",
            "13 de mayo (jue) — Nacimiento de Buda",
            "6 de junio (dom) — Día de los Caídos (sin festivo sustitutorio)",
            "17 de julio (sáb) — Día de la Constitución, festivo sustitutorio el 19 de julio (lun)",
            "15 de agosto (dom) — Día de la Liberación, festivo sustitutorio el 16 de agosto (lun)",
            "14–16 de septiembre (mar–jue) — Chuseok",
            "3 de octubre (dom) — Día de la Fundación Nacional, festivo sustitutorio el 4 de octubre (lun)",
            "9 de octubre (sáb) — Día del Hangeul, festivo sustitutorio el 11 de octubre (lun)",
            "25 de diciembre (sáb) — Navidad, festivo sustitutorio el 27 de diciembre (lun)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — calendario oficial 2027, anuncio en el Boletín Oficial 2026-0078 (en coreano)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Reglamento sobre los días festivos de la Administración (en coreano)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Qué esperar en torno a Seollal y Chuseok" },
        {
          p: "Las dos grandes fiestas del calendario lunar duran tres días cada una, y mucha gente viaja entonces a su lugar de origen. Si su viaje coincide con esas fechas, reserve transporte y alojamiento con antelación. La ley fija los festivos de la Administración y deja los días laborables de las empresas privadas a la legislación laboral; por tanto, si una tienda o un restaurante abre lo decide el propio establecimiento. Infórmese antes.",
        },
        {
          note: "El gobierno puede declarar festivos adicionales puntuales por acuerdo del Consejo de Ministros, a veces con poca antelación. Si se anuncia alguno para 2027, actualizaremos esta página.",
        },
      ],
      faq: [
        { q: "¿Cuándo es Chuseok en 2027?", a: "Del 14 al 16 de septiembre de 2027 (de martes a jueves), según el calendario oficial publicado en el Boletín Oficial." },
        { q: "¿Cuándo es Seollal (Año Nuevo lunar) en 2027?", a: "Del 6 al 8 de febrero de 2027, con un festivo sustitutorio el martes 9 de febrero, porque uno de los días cae en domingo." },
      ],
    },
    {
      slug: "conducir-en-corea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Conducir en Corea: con permiso internacional de conducción, durante un año",
      description: `El permiso nacional no basta por sí solo: los visitantes conducen con un permiso internacional, durante un año desde la entrada. Se circula por la derecha; tasa de alcoholemia ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "tabaco-vapeo-alcohol", "numeros-emergencia-corea"],
      blocks: [
        {
          p: "La norma que sorprende a muchos: en Corea no se puede conducir solo con el permiso de conducir nacional. La autoridad coreana de tráfico (Road Traffic Authority) lo indica expresamente.",
        },
        { h2: "Qué necesita" },
        {
          ul: [
            "Un permiso internacional de conducción (IDP) expedido conforme a la Convención de Ginebra de 1949 o la Convención de Viena de 1968 sobre la circulación vial, o bien",
            "Un IDP o permiso reconocido en virtud de un acuerdo bilateral entre Corea y el país emisor",
            "Es válido durante un año desde la fecha de su entrada en Corea, y solo para las categorías de vehículo que figuren en él",
            "Permite alquilar un coche, pero no conducir un vehículo comercial como un taxi o un camión de alquiler con conductor",
          ],
        },
        {
          note: "Este sitio no se pronuncia sobre el reconocimiento de permisos de conducir españoles, chilenos ni de otros países concretos. Antes de viajar, consulte con la autoridad que expide su permiso internacional, con la Road Traffic Authority o con la empresa de alquiler, y consulte las recomendaciones de viaje del ministerio de asuntos exteriores de su país.",
        },
        { source: { label: "Ley de Tráfico, artículo 96 (en coreano)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — permisos de conducir extranjeros (en coreano)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Alquilar un coche" },
        {
          p: "Según la Organización de Turismo de Corea, las empresas de alquiler exigen un IDP, el pasaporte y una tarjeta de crédito a nombre del conductor, y el conductor debe tener más de 21 años. Algunas piden también ver el permiso nacional, así que llévelo consigo. Son condiciones de las empresas, no requisitos legales; consulte con la empresa con la que reserve.",
        },
        { source: { label: "Organización de Turismo de Corea — conducir en Corea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Normas de circulación" },
        {
          ul: [
            "Se circula por la derecha",
            "Todos los ocupantes deben llevar el cinturón de seguridad en todos los asientos; los niños pequeños necesitan un sistema de retención infantil",
            `El límite de alcoholemia es una tasa de alcohol en sangre del ${BAC}, y se aplica también a las bicicletas. Si la policía lo requiere, debe someterse a la prueba de alcoholemia`,
            "Los conductores y pasajeros de motocicletas deben llevar casco",
            "Las distancias se indican en kilómetros y las velocidades en km/h",
          ],
        },
      ],
      faq: [
        { q: "¿Puedo conducir en Corea con mi permiso de conducir nacional?", a: "No por sí solo. Según la Road Traffic Authority, un permiso expedido en el extranjero no basta. Los visitantes necesitan un permiso internacional conforme a la Convención de Ginebra o de Viena, o uno reconocido en virtud de un acuerdo bilateral. Consulte antes de viajar con la autoridad que expide su permiso." },
        { q: "¿Cuánto tiempo es válido un permiso internacional de conducción en Corea?", a: "Un año desde la fecha de entrada en Corea (Ley de Tráfico, artículo 96)." },
      ],
    },
    {
      slug: "atencion-medica-corea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Atención médica en Corea: paga usted, así que viaje asegurado",
      description: "Los turistas no están cubiertos por el seguro público de salud de Corea. Hospitales con intérpretes, qué número marcar y por qué importa el seguro de viaje.",
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "numeros-emergencia-corea", "medicamentos-de-viaje"],
      blocks: [
        { h2: "Sin cobertura pública para turistas" },
        {
          p: "El seguro nacional de salud de Corea (National Health Insurance) solo cubre a los extranjeros una vez registrados como residentes (registro de extranjeros) y tras haber vivido en Corea un periodo determinado, o si trabajan para un empleador coreano. Quien entra sin visado o con K-ETA no está cubierto y paga el tratamiento por su cuenta.",
        },
        {
          p: "No hemos encontrado ningún acuerdo que dé a los turistas tratamiento gratuito o a precio reducido en Corea, y este sitio no se pronuncia sobre convenios de su país. Se recomienda encarecidamente contratar un seguro médico de viaje que cubra también la repatriación, y consultar las recomendaciones de viaje del ministerio de asuntos exteriores de su país.",
        },
        { source: { label: "Ley del Seguro Nacional de Salud, artículo 109 (en coreano)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Hospitales con intérpretes" },
        {
          p: "Muchos grandes hospitales coreanos cuentan con un International Health Care Center, con personal que habla inglés y otros idiomas y ayuda con las citas y el tratamiento. La Organización de Turismo de Corea los enumera, entre ellos Seoul Asan, Severance, Samsung Medical Center, el Seoul National University Hospital y Seoul St. Mary's. Atienden en horario de oficina los días laborables; por la noche y los fines de semana, acuda a un servicio de urgencias.",
        },
        { source: { label: "Organización de Turismo de Corea — emergencias y clínicas internacionales", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Qué número marcar" },
        {
          ul: [
            "119 — ambulancias (y bomberos)",
            "1339 — línea de la Agencia Coreana de Control y Prevención de Enfermedades (KDCA), disponible las 24 horas, para consultas sobre enfermedades y sospechas de enfermedades infecciosas. No es un número de ambulancias. A los extranjeros se les atiende mediante una llamada a tres con 1330 o 1345",
            "1330 — Korea Travel Helpline, para interpretación e información turística (+82-2-1330 desde el extranjero)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — centro de llamadas 1339 (en coreano)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Los medicamentos que lleve consigo son otra cuestión: algunos medicamentos de receta habituales requieren autorización antes del viaje. Consulte la página sobre medicamentos de viaje.",
        },
      ],
      faq: [
        { q: "¿Es gratuita la atención médica para turistas en Corea?", a: "No. Los visitantes de corta estancia no están cubiertos por el seguro nacional de salud de Corea y pagan el tratamiento por su cuenta; por eso se recomienda encarecidamente un seguro médico de viaje." },
        { q: "¿Es el 1339 un número de emergencias?", a: "No para ambulancias. El 1339 es la línea de la agencia de control de enfermedades para consultas sobre enfermedades y sospechas de infección. Para pedir una ambulancia, marque el 119." },
      ],
    },
    {
      slug: "numeros-emergencia-corea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Números de emergencia en Corea: 112, 119 y ayuda en español",
      description: "112 para la policía, 119 para bomberos y ambulancias. Qué líneas ofrecen interpretación (el 1345, también en español), la Emergency Ready App y las alertas en el móvil.",
      checked: CHECKED,
      practical: true,
      related: ["llegada-a-corea", "atencion-medica-corea", "movil-y-tarjeta-sim"],
      blocks: [
        { h2: "Los números" },
        {
          ul: [
            "112 — policía",
            "119 — bomberos y ambulancias",
            "1339 — consultas sobre enfermedades infecciosas (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: información turística, interpretación y reclamaciones, por teléfono o chat (+82-2-1330 desde el extranjero)",
            "1345 — Immigration Contact Center del Ministerio de Justicia (+82-2-1345 desde el extranjero)",
          ],
        },
        { source: { label: "Organización de Turismo de Corea — emergencias", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Ayuda en su idioma" },
        {
          ul: [
            "1345: 20 idiomas, entre ellos el español, los días laborables de 9:00 a 18:00 (el coreano, el inglés y el chino, hasta las 22:00). Las llamadas tienen coste",
            "112: desde marzo de 2024, la línea de la policía ofrece interpretación en inglés y chino las 24 horas mediante una llamada a tres",
            "1330: la Organización de Turismo de Corea indica inglés, japonés, chino, ruso, vietnamita, tailandés, malayo e indonesio; no incluye el español, por lo que se recomienda usar el inglés",
            "El 119 también admite avisos por mensaje de texto, con fotos o vídeo, lo que resulta útil si hablar es difícil",
          ],
        },
        { source: { label: "Korean Culture and Information Service — interpretación las 24 horas en el 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (en coreano)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Emergency Ready App y alertas en el móvil" },
        {
          p: "La Emergency Ready App del gobierno coreano muestra alertas de catástrofes, los refugios, servicios de urgencias y comisarías más cercanos, y guías de primeros auxilios. La Organización de Turismo de Corea la recoge en 22 idiomas, entre ellos inglés, chino, alemán y francés. Por otra parte, desde febrero de 2024 las alertas de emergencia de máxima prioridad, que se envían a todos los móviles de una zona, indican el tipo de catástrofe y la magnitud de un terremoto también en inglés, no solo en coreano.",
        },
        { source: { label: "Organización de Turismo de Corea — aplicaciones y recursos útiles", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Ministerio del Interior y Seguridad — inglés en las alertas de emergencia, 28 de febrero de 2024 (en coreano)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Simulacros de defensa civil" },
        {
          p: "En Corea se realizan ocasionalmente simulacros de defensa civil: suenan sirenas, se detiene el tráfico y se dirige a la población a refugios, a menudo en estaciones de metro o aparcamientos subterráneos. Siga las indicaciones del personal y consulte las recomendaciones de viaje del ministerio de asuntos exteriores de su país.",
        },
        {
          note: "¿Ha perdido algo? La policía gestiona en lost112.go.kr un portal de objetos perdidos en coreano, inglés, japonés y chino.",
        },
      ],
      faq: [
        { q: "¿Cuál es el número de emergencias en Corea?", a: "El 112 para la policía y el 119 para bomberos y ambulancias." },
        { q: "¿Hay una línea de ayuda en español en Corea?", a: "Sí. El Immigration Contact Center 1345 atiende en español los días laborables de 9:00 a 18:00; las llamadas tienen coste. La línea de la policía 112 ofrece interpretación en inglés y chino las 24 horas, y la Korea Travel Helpline 1330 no incluye el español." },
      ],
    },
  ],
};
