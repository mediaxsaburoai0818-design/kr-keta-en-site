import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31 de diciembre de 2027"; // = F.exemptionUntilExtended
const REQUIRED_AGAIN = "1 de enero de 2028"; // = día siguiente a F.exemptionUntilExtended
const DECISION = "72 horas"; // = F.decisionTypical
const USD_APPROX = "unos 7–8 dólares estadounidenses"; // = F.feeUsdApprox
const STAY_RANGE = "entre 30 y 90 días"; // = F.stayRange
const STAY_SPAIN = "90 días"; // = F.stayByCountry.spain
const STAY_CHILE = "90 días"; // = F.stayByCountry.chile
const UPDATED = "19 de diciembre de 2026"; // fecha de comprobación de esta versión

const SRC_EXTENSION = {
  label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
  url: F.exemptionExtensionNoticeUrl,
};
const SRC_LIST = {
  label: "Embassy of the Republic of Korea in Belgium — list of the 22 countries/regions exempt from K-ETA",
  url: F.exemptionListUrl,
};
const SRC_STAY = {
  label: "K-ETA — Eligible countries and permitted period of stay",
  url: F.stayByCountryUrl,
};

/**
 * スペイン語（/es/）。読者＝スペイン と チリ・中南米 の両方。
 *
 * ⚠️ スペインは一時免除の対象（2027-12-31まで・2026-11-23 公式告知で延長）。
 *    チリ・メキシコ・アルゼンチン等の中南米のビザ免除国は免除リストに無い＝K-ETAが必要。
 *    どのページでも両者を書き分ける。スペイン人に「今すぐ申請」と書かない／チリ人に「不要」と書かない。
 * ⚠️ 滞在日数は F.stayByCountry（spain / chile とも 90 days）。入国審査官が決める点は残す。
 * ⚠️ 数値は F から。敬称は usted。スペインと中南米の双方で通じる中立的な表現にする。
 */
export const es: LangContent = {
  code: "es",
  htmlLang: "es",
  label: "Español",
  audience: "España y América Latina",
  meta: {
    title: `K-ETA: España, exenta hasta el ${EXEMPT_UNTIL}; Chile y América Latina, obligatoria`,
    description: `Con pasaporte español no necesita la K-ETA hasta el ${EXEMPT_UNTIL}. Con pasaporte chileno o de otros países latinoamericanos debe obtenerla antes de embarcar: ${F.fee}, válida ${F.validYears} años.`,
  },
  header: {
    site: "Guía K-ETA",
    tagline: "Corea del Sur · Autorización electrónica de viaje (K-ETA)",
    official: "Sitio oficial",
  },
  hero: {
    eyebrow: "Corea del Sur · Autorización electrónica de viaje · K-ETA",
    h1Before: "España: ",
    h1Highlight: `sin K-ETA hasta el ${EXEMPT_UNTIL}`,
    h1After: " · Chile y América Latina: K-ETA obligatoria",
    lead: `Corea del Sur ha suspendido temporalmente la K-ETA para una serie de países y regiones; España figura entre ellos hasta el ${EXEMPT_UNTIL}. Chile y los demás países latinoamericanos exentos de visado no figuran en esa lista: con esos pasaportes debe obtener la K-ETA antes de embarcar, salvo que tenga ${F.ketaChildMaxAge} años o menos o ${F.ketaSeniorMinAge} o más el día de entrada, o viaje con visado. Tasa oficial: ${F.fee}; validez: ${F.validYears} años.`,
    ctaPrimary: "Ir al sitio oficial",
    ctaSecondary: "¿La necesito ahora?",
    disclaimer: "Guía independiente · sin vínculo con el Gobierno de Corea del Sur · Actualizado",
    imageAlt: "Tejado curvo de un palacio coreano ante el perfil urbano de Seúl",
  },
  stats: [
    { v: "España: sin K-ETA", l: `hasta el ${EXEMPT_UNTIL}`, s: "pasaportes españoles" },
    { v: "Chile: obligatoria", l: "antes de embarcar", s: "también otros países de América Latina" },
    { v: F.fee, l: "tasa oficial", s: USD_APPROX },
    { v: `${F.validYears} años`, l: "validez", s: "varias entradas" },
  ],
  whatIs: {
    h2: "¿Necesito ahora una K-ETA? Depende de su pasaporte",
    p1: `Con pasaporte español, no. En el marco de su campaña de turismo, Corea del Sur suspendió la K-ETA para varios países, y la suspensión se ha prorrogado en más de una ocasión. Según el aviso oficial del 23 de noviembre de 2026, la exención se amplía hasta el ${EXEMPT_UNTIL}. Hasta esa fecha puede viajar con pasaporte español sin K-ETA.`,
    p2: `Con pasaporte chileno, sí. Chile no figura en la lista de países exentos publicada por la embajada de Corea, y tampoco México, Argentina, Colombia, Perú ni Uruguay, entre otros. Con esos pasaportes necesita la K-ETA antes de embarcar, salvo que tenga ${F.ketaChildMaxAge} años o menos o ${F.ketaSeniorMinAge} o más el día de entrada, o viaje con visado. Para España, la exención es temporal: si no se prorroga de nuevo, se prevé que la K-ETA vuelva a ser obligatoria a partir del ${REQUIRED_AGAIN}. La comprobación definitiva es el aviso emergente que aparece en ${F.officialHost} al escanear la página de datos del pasaporte.`,
  },
  features: [
    {
      h: "Con pasaporte chileno o latinoamericano: solicitud obligatoria",
      p: `Solicítela únicamente en ${F.officialHost} o en la aplicación oficial y hágalo como mínimo ${DECISION} antes de la salida. Sin K-ETA aprobada, la aerolínea puede denegarle el embarque.`,
    },
    {
      h: "Con pasaporte español: solicitud voluntaria",
      p: "Aunque esté exento, puede solicitarla de forma voluntaria. La ventaja práctica es que, con una K-ETA, no tiene que presentar la tarjeta de llegada. La tasa se cobra igualmente y no se reembolsa; usted decide si le compensa.",
    },
    {
      h: "La K-ETA no fija cuánto tiempo puede quedarse",
      p: `Solo le permite embarcar. La duración de la estancia depende del régimen de exención de visado de su nacionalidad (para pasaportes españoles y chilenos se indican ${STAY_SPAIN}); la decisión de entrada corresponde al control fronterizo.`,
    },
  ],
  eligibility: {
    h2: "Qué debe hacer ahora",
    lead: `La respuesta depende de su pasaporte y de la fecha de entrada. La exención se ha prorrogado más de una vez y ahora llega hasta el ${EXEMPT_UNTIL}. La embajada de Corea ha publicado la lista de los 22 países y regiones exentos: España figura en ella; Chile y el resto de América Latina, no. La comprobación definitiva es el aviso emergente que muestra la solicitud oficial (web o aplicación) al escanear el pasaporte.`,
    th: ["Su situación", "¿Necesita K-ETA?", "Qué hacer", "Coste"],
    rows: [
      [
        `Pasaporte español, entrada hasta el ${EXEMPT_UNTIL}`,
        "No",
        "Viajar sin más. Si quiere evitar la tarjeta de llegada, puede solicitarla de forma voluntaria",
        "0 sin solicitud",
      ],
      [
        `Pasaporte español, entrada a partir del ${REQUIRED_AGAIN}`,
        "Probablemente sí",
        `Comprobar poco antes del viaje en ${F.officialHost} si se ha vuelto a prorrogar y, si no, solicitarla a tiempo`,
        F.fee,
      ],
      [
        "Pasaporte chileno",
        "Sí",
        `Solicitarla en ${F.officialHost} o en la aplicación oficial, como mínimo ${DECISION} antes de la salida`,
        F.fee,
      ],
      [
        "Otro país latinoamericano exento de visado (por ejemplo, México, Argentina, Colombia, Perú, Uruguay)",
        "Sí",
        `Solicitarla en ${F.officialHost}; confirmar allí la duración de estancia de su nacionalidad`,
        F.fee,
      ],
      [
        `${F.ketaChildMaxAge} años o menos, o ${F.ketaSeniorMinAge} o más, el día de entrada`,
        "No",
        "Presentar la tarjeta de llegada (también en formato electrónico)",
        "0",
      ],
      ["Pasaporte sin exención de visado", "No aplicable", "Necesita un visado, no una K-ETA", "según el visado"],
    ],
    note: `Sobre el número de países exentos circulan cifras distintas. La lista publicada por la embajada de Corea en Bélgica recoge 22 países y regiones (entre ellos España; no Chile ni otros países de América Latina). La cifra de 67, también citada, corresponde según las preguntas frecuentes oficiales al número de países y regiones exentos de visado a los que se aplica la K-ETA, no al número de países exentos de ella. El aviso oficial de prórroga no enumera los países: la persona exenta ve un aviso emergente al escanear la página de datos del pasaporte en la solicitud de ${F.officialHost}. Comprobado el ${UPDATED}.`,
  },
  steps: {
    h2: "El procedimiento cuando la solicitud es necesaria",
    items: [
      {
        h: "Compruebe primero si le corresponde",
        p: `Con pasaporte español está exento hasta el ${EXEMPT_UNTIL}. Con pasaporte chileno o de otro país latinoamericano exento de visado, la K-ETA es obligatoria. Al iniciar la solicitud en ${F.officialHost} o en la aplicación oficial y escanear la página de datos del pasaporte, un aviso emergente indica si está exento.`,
      },
      {
        h: "Use la web o la aplicación oficiales",
        p: `Solo ${F.officialHost} y la aplicación oficial son canales auténticos. La tasa oficial es de ${F.fee}; los precios más altos incluyen una comisión por rellenar el formulario.`,
      },
      {
        h: "Suba la fotografía y pague",
        p: "Introduzca los datos del pasaporte, una fotografía del rostro y la información del viaje, y pague con tarjeta. Todos los campos deben coincidir exactamente con el pasaporte.",
      },
      {
        h: "Viaje solo cuando tenga la resolución",
        p: `La tramitación suele resolverse en un máximo de ${DECISION}, pero no está garantizado. No la solicite el mismo día del vuelo; además, una autorización no garantiza la entrada.`,
      },
    ],
    cta: `Ir a ${F.officialHost}`,
  },
  rules: {
    h2: "Qué está permitido y qué no",
    allowedH: "Permitido",
    allowed: [
      "Turismo y visitas a familiares o amistades",
      "Gestiones de negocio breves, como reuniones y conferencias",
      "Varias entradas durante el periodo de validez",
      "Solicitud voluntaria (si está exento) para no tener que presentar la tarjeta de llegada",
    ],
    deniedH: "No permitido",
    denied: [
      "Trabajar de forma remunerada en Corea del Sur",
      "Permanecer más tiempo del autorizado por el régimen de exención de visado",
      "Usar la K-ETA como sustituto de un visado (sin exención de visado, el visado sigue siendo necesario)",
      "Solicitarla a través de sitios no oficiales creyendo que será más rápido",
    ],
  },
  border: {
    h2: "A la llegada",
    p: "Viaje con el mismo pasaporte con el que presentó la solicitud: la autorización está vinculada electrónicamente a él y no hay nada que imprimir. El tiempo que puede permanecer depende del régimen de exención de visado; decide el control fronterizo, y una K-ETA aprobada no garantiza la entrada. Quien tiene K-ETA no tiene que presentar la tarjeta de llegada; quien viaja sin ella (personas exentas, menores de la edad indicada, mayores de la edad indicada o titulares de visado) sí debe presentarla.",
  },
  faq: {
    h2: "Preguntas frecuentes",
    items: [
      {
        q: "¿Necesito ahora una K-ETA con pasaporte español?",
        a: `No. España figura en la lista de países exentos y la exención se ha prorrogado hasta el ${EXEMPT_UNTIL}. Hasta esa fecha viaja sin solicitud. La comprobación definitiva es el aviso emergente que aparece al escanear el pasaporte en la solicitud oficial de ${F.officialHost}.`,
      },
      {
        q: "¿Y con pasaporte chileno?",
        a: `Sí. Chile no figura en la lista de países exentos. Necesita la K-ETA antes de embarcar, salvo que tenga ${F.ketaChildMaxAge} años o menos o ${F.ketaSeniorMinAge} o más el día de entrada, o viaje con visado. Lo mismo se aplica a México, Argentina, Colombia, Perú, Uruguay y otros países latinoamericanos exentos de visado.`,
      },
      {
        q: `¿Qué ocurre después del ${EXEMPT_UNTIL} para los pasaportes españoles?`,
        a: `Si no hay una nueva prórroga, se prevé que la K-ETA vuelva a ser obligatoria a partir del ${REQUIRED_AGAIN}. La exención ya se ha prorrogado varias veces, por lo que no es seguro. Si viaja en torno a esa fecha, compruébelo con antelación.`,
      },
      {
        q: "¿Por qué algunas personas exentas la solicitan igualmente?",
        a: "Porque con una K-ETA no es necesario presentar la tarjeta de llegada. La tasa se cobra igualmente y no se reembolsa; esa es toda la valoración.",
      },
      {
        q: "¿Cuánto cuesta la K-ETA?",
        a: `La tasa oficial es de ${F.fee} (${USD_APPROX}) y se paga con tarjeta en la solicitud. Los precios claramente superiores proceden de intermediarios.`,
      },
      {
        q: "¿Cuánto tiempo es válida?",
        a: `${F.validYears} años desde la aprobación o hasta que caduque el pasaporte, lo que ocurra antes. Durante ese tiempo puede entrar varias veces.`,
      },
      {
        q: "¿Cuánto tiempo puedo quedarme?",
        a: `No lo determina la K-ETA, sino el régimen de exención de visado de su nacionalidad (habitualmente ${STAY_RANGE}; para pasaportes españoles se indican ${STAY_SPAIN} y para pasaportes chilenos, ${STAY_CHILE}). La duración efectiva la fija el control fronterizo.`,
      },
      {
        q: "¿La K-ETA es un visado?",
        a: "No. Es una autorización previa para personas que ya pueden entrar sin visado. Si su nacionalidad no está exenta de visado, necesita un visado.",
      },
    ],
  },
  cta: {
    h2: "Compruebe su situación en el sitio oficial",
    p: `Solo ${F.officialHost} y la aplicación oficial son canales auténticos. Esta guía es independiente y no tramita solicitudes.`,
    button: `Abrir ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Guía independiente. Sin vínculo con el Gobierno de Corea del Sur, con el servicio de inmigración ni con ${F.officialHost}. No tramitamos solicitudes: preséntela exclusivamente a través de los canales oficiales.`,
  },
  ui: {
    updated: "Actualizado",
    backToTop: "Volver arriba",
    languages: "Idioma",
    articles: "Más temas",
    readMore: "Leer más",
    updatedLabel: UPDATED,
  },
  pages: [
    {
      slug: "precio-keta",
      title: "¿Cuánto cuesta la K-ETA y tiene usted que pagarla?",
      description:
        "La tasa oficial, si debe pagarla según su pasaporte y por qué algunos sitios cobran varias veces más.",
      blocks: [
        { h2: "Antes de la tasa, la pregunta de si debe solicitarla" },
        {
          p: `Los pasaportes españoles están exentos de la K-ETA hasta el ${EXEMPT_UNTIL}: en la mayoría de los casos no hay que solicitarla ni pagar nada. Los pasaportes chilenos y de otros países latinoamericanos exentos de visado no están exentos: la solicitud y la tasa son obligatorias. Aclare primero este punto y después, la tasa.`,
        },
        { h2: "La tasa oficial cuando la solicitud es necesaria" },
        {
          p: `Si debe solicitarla, la tasa es de ${F.fee} (${USD_APPROX}). Ese es el importe que recibe la autoridad coreana. No hay otros costes necesarios.`,
        },
        { h2: "Por qué en internet aparecen precios más altos" },
        {
          p: `Los sitios que cobran bastante más de ${F.fee} son, por lo general, intermediarios que cobran por rellenar el formulario. Eso no acelera la tramitación ni aumenta las probabilidades de aprobación.`,
        },
        {
          ul: [
            `Sitio oficial: ${F.officialHost}`,
            "No existe oficialmente una tramitación urgente de pago",
            "Quien está exento y la solicita igualmente paga la tasa; la ventaja, según el aviso oficial, es que no tiene que presentar la tarjeta de llegada",
          ],
        },
        {
          note: "El error más caro no es elegir mal el proveedor, sino pagar sin estar obligado (pasaporte español) o viajar sin K-ETA estando obligado (pasaporte chileno). Compruebe primero y pague después.",
        },
      ],
    },
    {
      slug: "documentos-keta",
      title: "Qué necesita para solicitar la K-ETA",
      description: "Los datos que realmente se piden y los requisitos de la fotografía.",
      blocks: [
        { h2: "Lo que necesita" },
        {
          ul: [
            "Un pasaporte válido (se introducen el número y la fecha de caducidad)",
            "Una fotografía digital del rostro (se sube en la solicitud)",
            "Una dirección de correo electrónico a la que tenga acceso",
            "El alojamiento en Corea (nombre y dirección)",
            "Un medio de pago (tarjeta de crédito)",
          ],
        },
        { h2: "Qué importa en la fotografía" },
        {
          p: "La fotografía debe ser reciente, de frente y con un fondo neutro. Según las preguntas frecuentes oficiales: en color, en formato JPG, de 20 MB como máximo, sin sombrero, bufanda ni gafas de sol, con el rostro de frente (aproximadamente el 75 % de la imagen) y los ojos abiertos mirando a la cámara. Lo más seguro es hacerla ante una pared blanca con luz uniforme.",
        },
        { h2: "Si aún no tiene alojamiento definido" },
        {
          p: "Indique el alojamiento previsto. Un cambio posterior no invalida una K-ETA ya concedida. Lo importante es no dejar el campo vacío ni inventar una dirección.",
        },
        {
          note: "Escriba el nombre exactamente como figura en el pasaporte. Si no coincide, es posible que la aerolínea no encuentre la autorización al facturar.",
        },
      ],
    },
    {
      slug: "plazo-keta",
      title: "¿Cuánto tarda la K-ETA?",
      description:
        "Qué significa en la práctica «por lo general en 72 horas», qué retrasa la tramitación y por qué no existe una opción urgente.",
      blocks: [
        { h2: "La indicación oficial" },
        {
          p: `Según la información oficial, la resolución suele llegar en un plazo de ${DECISION}. Es una orientación, no un compromiso. En temporada alta puede tardar más.`,
        },
        { h2: "Qué retrasa la tramitación" },
        {
          ul: [
            "Datos que no coinciden con el pasaporte",
            "Una fotografía que no cumple los requisitos y debe enviarse de nuevo",
            "Una denegación de entrada o una estancia excedida en el pasado",
            "Picos de solicitudes antes de los periodos festivos",
          ],
        },
        { h2: "No existe una aceleración de pago" },
        {
          p: "La autoridad no ofrece tramitación urgente. Quien la anuncia, como mucho, agiliza su propia forma de rellenar el formulario; el orden de revisión no cambia.",
        },
        {
          note: `No la solicite la víspera. Con pasaporte chileno u otro pasaporte no exento, hágalo en cuanto tenga el viaje decidido y, como mínimo, ${DECISION} antes de la salida.`,
        },
      ],
    },
    {
      slug: "validez-keta",
      title: "Validez de la K-ETA y qué ocurre con un pasaporte nuevo",
      description:
        "Cuánto tiempo puede usar una K-ETA concedida, por qué un pasaporte nuevo la anula y en qué se diferencia de la duración de la estancia.",
      blocks: [
        { h2: "Periodo de validez" },
        {
          p: `Una K-ETA puede usarse durante ${F.validYears} años desde su concesión y permite varias entradas en ese tiempo. Si el pasaporte caduca antes, la autorización termina con él.`,
        },
        { h2: "Pasaporte nuevo, K-ETA nueva" },
        {
          p: "La autorización está vinculada al número de pasaporte. Tras una renovación, una pérdida o una nueva expedición, la K-ETA anterior deja de servir y debe solicitarse de nuevo con el pasaporte nuevo. Es un detalle que se pasa por alto con facilidad.",
        },
        { h2: "Validez no es duración de la estancia" },
        {
          p: `Aquí se confunden dos cosas. Los ${F.validYears} años indican cuánto tiempo puede usarse la autorización, no cuánto puede quedarse en cada entrada. Eso depende del régimen de exención de visado y suele estar ${STAY_RANGE}.`,
        },
        {
          note: "Los días que se le conceden efectivamente los decide el control fronterizo a la llegada.",
        },
      ],
    },
    {
      slug: "estado-keta",
      title: "Consultar el estado de la K-ETA si no llega el correo",
      description:
        "Cómo comprobar en qué punto está su solicitud y dónde no debe introducir nunca su número de pasaporte.",
      blocks: [
        { h2: "La resolución llega por correo electrónico" },
        {
          p: "Tras la revisión se envía una notificación. La K-ETA está vinculada electrónicamente al pasaporte y no es necesario imprimir nada. Aun así, guardar una captura de pantalla no está de más.",
        },
        { h2: "Si no recibe el correo" },
        {
          ul: [
            "Revise primero las carpetas de correo no deseado y promociones",
            "Compruebe si la dirección introducida contiene algún error",
            `Consulte el estado con el número de solicitud en ${F.officialHost}`,
          ],
        },
        { h2: "Introduzca el número de pasaporte solo en el sitio oficial" },
        {
          p: `El único lugar donde debe introducir su número de pasaporte es ${F.officialHost}. Los terceros que ofrecen una «consulta de estado» de pago son innecesarios, y además les entrega los datos de su pasaporte.`,
        },
        {
          note: "La aerolínea consulta el estado directamente en el sistema coreano al facturar. No tener una copia impresa no le perjudica.",
        },
      ],
    },
    {
      slug: "preguntas-keta",
      title: "K-ETA: preguntas frecuentes",
      description:
        "Respuestas breves a lo que más se pregunta con pasaporte español, chileno o de otros países de América Latina.",
      blocks: [
        { h2: "¿La necesito ahora o no?" },
        {
          p: `Depende del pasaporte. España figura en la lista de países exentos y la exención se ha prorrogado hasta el ${EXEMPT_UNTIL}. Chile, México, Argentina, Colombia, Perú, Uruguay y los demás países latinoamericanos exentos de visado no figuran en ella: con esos pasaportes necesita la K-ETA antes de embarcar, salvo que tenga ${F.ketaChildMaxAge} años o menos o ${F.ketaSeniorMinAge} o más el día de entrada, o viaje con visado. La comprobación definitiva es el aviso emergente que aparece al escanear el pasaporte en la solicitud oficial.`,
        },
        { source: SRC_EXTENSION },
        { source: SRC_LIST },
        { h2: "¿Y si la solicito durante la exención?" },
        {
          p: "Es voluntario y no tiene consecuencias negativas. La tasa se cobra y no se reembolsa; la ventaja, según el aviso oficial, es que no tiene que presentar la tarjeta de llegada. Las K-ETA ya concedidas siguen siendo válidas hasta su caducidad.",
        },
        { h2: "¿La K-ETA es un visado?" },
        {
          p: "No. Es una autorización electrónica previa. Incluso con la autorización, la decisión sobre la entrada corresponde al control fronterizo.",
        },
        { h2: "¿Cuánto tiempo puedo quedarme?" },
        {
          p: `Lo regula el régimen de exención de visado, habitualmente ${STAY_RANGE}; para pasaportes españoles se indican ${STAY_SPAIN} y para pasaportes chilenos, ${STAY_CHILE}. La K-ETA no lo determina.`,
        },
        { source: SRC_STAY },
        { h2: "¿La necesito para hacer escala?" },
        {
          p: "Si no entra en el país y no sale de la zona de tránsito, por lo general no. Si sale del aeropuerto, está entrando en el país y se aplican las condiciones de entrada.",
        },
        { h2: "¿Puedo trabajar?" },
        {
          p: "No. Están permitidos el turismo, las visitas y las gestiones de negocio breves, no el empleo.",
        },
      ],
    },
    {
      slug: "quienes-somos",
      title: "Quiénes somos e información sobre el sitio",
      description: "Quién gestiona esta guía independiente sobre la K-ETA de Corea del Sur.",
      blocks: [
        { h2: "Responsable" },
        {
          p: "Esta es una guía independiente sobre la autorización electrónica de viaje de Corea del Sur (K-ETA). No somos una administración pública ni tenemos vínculo alguno con el Gobierno de Corea del Sur ni con su servicio de inmigración. Responsable: MediaX Co., Ltd. (Japón). Contacto: webmaster@mediax.biz",
        },
        { h2: "Lo que no hacemos" },
        {
          ul: [
            "No tramitamos solicitudes.",
            "No cobramos tasas de solicitud.",
            "No prestamos asesoramiento jurídico ni migratorio.",
          ],
        },
        { h2: "Sobre la exactitud" },
        {
          p: "Toda la información se basa en las publicaciones oficiales en la fecha indicada. Las normas cambian; lo que prevalece es siempre el sitio oficial. Agradecemos que nos señale cualquier error para corregirlo.",
        },
      ],
    },
    {
      slug: "privacidad",
      title: "Política de privacidad",
      description: "Qué datos trata este sitio, con qué finalidad y qué derechos tiene usted.",
      blocks: [
        { h2: "Resumen" },
        {
          p: "Este sitio está formado por páginas informativas estáticas. No hay registro, ni venta, ni recogida de datos del pasaporte. Los datos personales solo se tratan en la medida técnicamente necesaria.",
        },
        { h2: "Registros del servidor" },
        {
          p: "El sitio se sirve a través de Cloudflare Pages. En cada acceso se registran la dirección IP, la hora, la dirección solicitada y los datos del navegador, con el fin de mantener un funcionamiento estable y protegerlo frente a ataques.",
        },
        { h2: "Cookies y analítica" },
        {
          p: "No utilizamos cookies publicitarias ni incorporamos scripts de seguimiento de terceros. Si en el futuro se añade una medición de audiencia, se describirá primero en este apartado.",
        },
        { h2: "Enlaces externos" },
        {
          p: "Las páginas enlazan a fuentes oficiales, que se rigen por sus propias políticas de privacidad.",
        },
        { h2: "Contacto" },
        { p: "Consultas sobre privacidad: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "terminos",
      title: "Condiciones de uso",
      description: "En qué condiciones puede utilizar la información de este sitio.",
      blocks: [
        { h2: "Finalidad" },
        {
          p: "Los contenidos tienen carácter informativo general sobre la K-ETA de Corea del Sur. No constituyen asesoramiento jurídico ni migratorio ni generan relación profesional alguna.",
        },
        { h2: "Sin tramitación de solicitudes" },
        {
          p: "No somos intermediarios ni una administración pública. Las solicitudes se presentan exclusivamente a través de los canales oficiales; no recibimos formularios, tasas ni datos del pasaporte.",
        },
        { h2: "Responsabilidad" },
        {
          p: "Procuramos que la información sea actual y correcta, pero no podemos garantizar que sea completa ni que esté libre de errores. Solo respondemos de los daños derivados de su uso en caso de dolo o negligencia grave.",
        },
        { h2: "Propiedad intelectual" },
        {
          p: "Los textos y el diseño están protegidos. No se permite su reproducción íntegra sin autorización; las citas breves con indicación de la fuente y enlace son bienvenidas.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "exencion-keta-2027",
      title: `Exención de la K-ETA prorrogada hasta el ${EXEMPT_UNTIL}: incluye a España, no a Chile ni al resto de América Latina`,
      description:
        "De dónde viene la exención, hasta cuándo se aplica, por qué no cubre los pasaportes chilenos y latinoamericanos, y cómo decidir si su viaje cae en torno al cambio de año.",
      blocks: [
        {
          p: `Corea del Sur ha suspendido la K-ETA para una serie de países y regiones. Según el aviso oficial del 23 de noviembre de 2026, la suspensión se prorroga un año más, hasta el ${EXEMPT_UNTIL} (hora de Corea), para los países y regiones que ya estaban exentos. España es uno de ellos. Chile y los demás países latinoamericanos exentos de visado no lo son.`,
        },
        { source: SRC_EXTENSION },
        { h2: "Por qué existe la exención" },
        {
          p: "Se introdujo para atraer más visitantes y desde entonces se ha prorrogado en varias ocasiones. Es una medida política temporal: el sistema en sí no se ha suprimido.",
        },
        { h2: "Por qué no cubre los pasaportes chilenos" },
        {
          p: `La prórroga se aplica solo a los países y regiones que ya estaban exentos. La lista publicada por la embajada de Corea recoge 22: Alemania, Australia, Austria, Bélgica, Canadá, Dinamarca, España, Estados Unidos (incluido Guam), Finlandia, Francia, Hong Kong, Italia, Japón, Macao, Noruega, Nueva Zelanda, Países Bajos, Polonia, Reino Unido, Singapur, Suecia y Taiwán. Ningún país de América Latina figura en ella. Con pasaporte chileno, mexicano, argentino, colombiano, peruano o uruguayo, entre otros, necesita la K-ETA antes de embarcar, salvo que tenga ${F.ketaChildMaxAge} años o menos o ${F.ketaSeniorMinAge} o más el día de entrada, o viaje con visado.`,
        },
        { source: SRC_LIST },
        {
          note: "La comprobación definitiva es el aviso emergente que muestra la solicitud oficial al escanear la página de datos del pasaporte: si su pasaporte está exento, lo indica en ese momento.",
        },
        { h2: "Pasaporte español: atención si viaja en torno al cambio de año" },
        {
          ul: [
            `Entrada hasta el ${EXEMPT_UNTIL}: actualmente no necesita K-ETA`,
            `Entrada a partir del ${REQUIRED_AGAIN}: salvo nueva prórroga, se prevé que vuelva a ser obligatoria`,
            "Viaje que abarca el cambio de año: cuenta la norma vigente el día de entrada, no el día de la reserva",
          ],
        },
        {
          note: `La exención y su plazo pueden volver a cambiar. No se fíe de entradas de blog antiguas; compruebe ${F.officialHost} poco antes del viaje.`,
        },
        { h2: "Si está exento y quiere solicitarla igualmente" },
        {
          p: `Es posible. La ventaja es que no tiene que presentar la tarjeta de llegada; la tasa de ${F.fee} se cobra igualmente y no se reembolsa. Las K-ETA ya concedidas siguen siendo válidas hasta su caducidad. Puede compensar si quiere ahorrarse un paso en el aeropuerto; si no, no hay motivo para solicitarla.`,
        },
      ],
    },
    {
      slug: "como-solicitar-keta",
      title: "Cómo solicitar la K-ETA: procedimiento y errores habituales",
      description: `Los canales oficiales, la tasa de ${F.fee}, el plazo de tramitación y los errores que realmente frenan las solicitudes.`,
      blocks: [
        {
          p: `Si la solicitud es necesaria (por ejemplo, con pasaporte chileno o de otro país latinoamericano exento de visado), se presenta exclusivamente en ${F.officialHost} o en la aplicación oficial. La tasa oficial es de ${F.fee} (${USD_APPROX}) y la resolución suele llegar en un plazo de ${DECISION}.`,
        },
        { h2: "Qué debe tener preparado" },
        {
          ul: [
            "Un pasaporte válido",
            "Una fotografía del rostro conforme a los requisitos",
            "El alojamiento y las fechas aproximadas del viaje",
            "Una tarjeta de crédito para el pago en línea",
          ],
        },
        { h2: "Los errores habituales" },
        {
          ul: [
            "El nombre no está escrito igual que en el pasaporte",
            "La fotografía no cumple los requisitos y se rechaza",
            "Se toma un sitio intermediario por el oficial y se paga una comisión",
            "Se solicita uno o dos días antes del vuelo; si hay revisión manual, el margen se queda corto",
          ],
        },
        {
          note: `La dirección oficial es ${F.officialHost}. En los resultados de búsqueda suelen aparecer antes anuncios de intermediarios; compruebe la dirección antes de introducir datos personales.`,
        },
        { h2: "Después de la aprobación" },
        {
          p: "La autorización está vinculada electrónicamente al pasaporte y no es necesario imprimir nada. Viaje con el mismo pasaporte; si lo cambia, debe solicitarla de nuevo.",
        },
      ],
    },
    {
      slug: "estancia-en-corea",
      title: "Cuánto tiempo puede permanecer en Corea del Sur: no lo decide la K-ETA",
      description:
        "La duración de la estancia depende del régimen de exención de visado, no de la K-ETA. Cómo se relacionan ambos y por qué conviene distinguirlos.",
      blocks: [
        {
          p: "Muchos resúmenes dicen «con la K-ETA, 90 días». Eso mezcla dos cosas. La K-ETA es la autorización previa para embarcar; el tiempo que puede permanecer depende del régimen de exención de visado de su nacionalidad.",
        },
        { h2: "La diferencia" },
        {
          ul: [
            `Validez de la K-ETA: ${F.validYears} años, varias entradas`,
            `Duración permitida por entrada: según el régimen de su nacionalidad, habitualmente ${STAY_RANGE}; para pasaportes españoles se indican ${STAY_SPAIN} y para pasaportes chilenos, ${STAY_CHILE}`,
            "Duración concedida efectivamente: la decide el control fronterizo a la llegada",
          ],
        },
        { source: SRC_STAY },
        { h2: "Por qué conviene distinguirlos" },
        {
          p: "Porque los regímenes de exención de visado se acuerdan y se modifican entre Estados. Quien planifica un viaje largo porque «a alguien le dejaron quedarse 90 días» asume el riesgo. Antes de reservar, compruebe qué se aplica a su pasaporte; si tiene pasaporte de otro país latinoamericano, consulte la duración correspondiente en la página oficial de países admitidos.",
        },
        {
          note: "Una K-ETA aprobada no garantiza la entrada. En el control pueden preguntarle por el vuelo de regreso, el alojamiento y el motivo del viaje.",
        },
      ],
    },
  ],
};
