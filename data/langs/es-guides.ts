import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * 英語ページの横展開（es 版・2026-12-19）。構成は de-guides.ts と同じ。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者は2種類:
 *    スペイン旅券＝2027-12-31までK-ETA一時免除（F.exemptionUntilExtended）。「今すぐ申請を」に書き換えない。
 *    チリ旅券・その他中南米のビザ免除国＝免除対象外。搭乗前にK-ETAが必要（17歳以下・65歳以上・ビザ所持者を除く）。
 * ⚠️ 免除22か国・地域の一覧は在ベルギー韓国大使館の告示（F.exemptionListUrl）。最終確認は申請時のポップアップ。
 */

/** Grafías localizadas. ⚠️ Los valores corresponden a FACTS (no introducir otras cifras). */
const EXEMPT_UNTIL = "31 de diciembre de 2027"; // = F.exemptionUntilExtended
const DECISION = "72 horas"; // = F.decisionTypical
const USD_APPROX = "unos 7–8 dólares estadounidenses"; // = F.feeUsdApprox
const STAY_RANGE = "de 30 a 90 días"; // = F.stayRange
const STAY_SPAIN = "90 días"; // = F.stayByCountry.spain
const STAY_CHILE = "90 días"; // = F.stayByCountry.chile
const QUARANTINE_MAX_FINE = "5 millones de wones (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `Ley de Prevención de Enfermedades Animales Contagiosas (${F.quarantineLaw})`;

/** Comprobado en las páginas oficiales el 15-11-2026 (= NEW_CHECKED de las páginas en inglés) */
const CHECKED = "15 de noviembre de 2026";
/** Páginas que mencionan la fecha de la exención prorrogada (comprobada el 19-12-2026) */
const CHECKED_EXEMPTION = "19 de diciembre de 2026";
const ADDED = "2026-12-19";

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

export const esGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "que-es-la-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "¿Qué es la K-ETA? La autorización de viaje de Corea explicada",
    description:
      "La K-ETA es la autorización electrónica de viaje de Corea del Sur para viajeros exentos de visado: qué es, a quién se aplica y por qué con pasaporte español no se necesita por ahora y con pasaporte chileno sí.",
    related: ["llegada-a-corea", "necesito-la-keta", "estancia-en-corea"],
    blocks: [
      {
        p: `La K-ETA (Korea Electronic Travel Authorization) es una autorización en línea que los viajeros exentos de visado obtienen normalmente antes de volar a Corea del Sur. Cuesta ${F.fee} (${USD_APPROX}) y tiene una validez de ${F.validYears} años.`,
      },
      { h2: "Antes de solicitarla, compruebe la exención" },
      {
        p: `En este punto se equivocan la mayoría de las guías. Corea del Sur ha suspendido temporalmente la obligación de la K-ETA para una serie de países y regiones hasta el ${EXEMPT_UNTIL}. España figura entre ellos; Chile y el resto de los países latinoamericanos exentos de visado, no. Si su nacionalidad está exenta, no necesita la K-ETA. Aun así, puede solicitarla voluntariamente —la comunicación oficial menciona como ventaja que no tendrá que presentar la tarjeta de llegada—, pero en ese caso deberá abonar la tasa.`,
      },
      {
        p: "Con pasaporte chileno, o de otro país latinoamericano exento de visado como México, Argentina, Colombia, Perú o Uruguay, debe obtener la K-ETA antes de embarcar, salvo que tenga 17 años o menos o 65 años o más en la fecha de entrada, o que viaje con visado.",
      },
      {
        note: `La cifra de países exentos se publica de forma dispar, y la comunicación oficial de la prórroga no los enumera. Los viajeros exentos ven un aviso emergente cuando escanean la página de datos del pasaporte en la solicitud de ${F.officialHost}. Compruebe su propio pasaporte por esa vía antes de hacer cualquier otra cosa.`,
      },
      { h2: "No es un visado" },
      {
        p: "La K-ETA no da derecho a entrar en el país. Confirma que usted puede embarcar. La decisión sobre la entrada la sigue tomando la autoridad fronteriza a la llegada, y puede denegarla.",
      },
      { h2: "No determina cuánto tiempo puede quedarse" },
      {
        p: `La duración de estancia permitida se deriva del acuerdo de exención de visado entre Corea y su país, normalmente ${STAY_RANGE}. Según la página oficial de países admitidos, para pasaportes españoles son ${STAY_SPAIN} y para pasaportes chilenos, ${STAY_CHILE}. Dos viajeros en el mismo vuelo con la misma K-ETA pueden obtener estancias distintas, y la decisión final corresponde al agente fronterizo.`,
      },
      { source: SRC_STAY },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "necesito-la-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "¿Necesito la K-ETA? Cómo comprobar si está exento",
    description:
      `España está exenta de la K-ETA hasta el ${EXEMPT_UNTIL}; Chile y el resto de Latinoamérica, no. Cómo comprobar su pasaporte y qué hacer si no está exento.`,
    related: ["tarjeta-de-llegada-y-e-gates", "viajar-con-ninos", "exencion-keta-2027"],
    blocks: [
      {
        p: `Antes de gastar dinero, aclare una cuestión: ¿está exento su pasaporte en este momento? La exención es válida hasta el ${EXEMPT_UNTIL} y depende de la nacionalidad, no del lugar donde reside ni de la aerolínea con la que vuela. Se aplica actualmente a los pasaportes españoles. No se aplica a los pasaportes chilenos ni a los de otros países latinoamericanos exentos de visado: con ellos necesita la K-ETA antes de embarcar, salvo que tenga 17 años o menos o 65 años o más en la fecha de entrada, o que viaje con visado.`,
      },
      { h2: "Cómo comprobarlo" },
      {
        ul: [
          `Inicie la solicitud en el sitio oficial (${F.officialHost}) o en la aplicación K-ETA. Según la comunicación oficial, los viajeros exentos ven un aviso emergente al escanear la página de datos del pasaporte.`,
          "Lo que cuenta es el pasaporte con el que realmente viaja, no una segunda nacionalidad que pueda tener.",
          "Si está exento, no tiene que solicitar ni pagar nada. Puede solicitarla de todos modos para no tener que presentar la tarjeta de llegada; en ese caso se cobra la tasa.",
          "Si no está exento, complete la solicitud antes de la salida y, como mínimo, con " + DECISION + " de antelación.",
        ],
      },
      { h2: "Qué dice la lista oficial" },
      {
        p: "La exención se ha prorrogado y modificado en más de una ocasión, y distintos medios publican cifras de países diferentes. La embajada de Corea en Bélgica publicó la lista de los 22 países y regiones exentos: España figura en ella; Chile, México, Argentina, Colombia, Perú y Uruguay, no. La comunicación oficial de la última prórroga no enumera los países, sino que remite al aviso emergente que aparece al escanear el pasaporte en la solicitud oficial. Ese aviso es la comprobación definitiva; una lista copiada en una guía puede quedarse desfasada sin que nadie lo advierta.",
      },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_EXTENSION },
      { h2: "Estar exento no significa que no haya nada que preparar" },
      {
        p: "Aun sin K-ETA, necesita un pasaporte válido para el viaje, un billete de continuación o de vuelta y una dirección en Corea para la tarjeta de llegada. A algunos viajeros se les pide además una declaración de entrada.",
      },
      {
        note: "Si viaja con visado (trabajo, estudios, estancia de larga duración), la K-ETA no le afecta en absoluto. Solo existe para la entrada sin visado.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "pasaporte-y-datos",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "Su K-ETA está vinculada a un pasaporte",
    description:
      "La K-ETA está asociada al pasaporte con el que se solicitó. Un pasaporte nuevo la deja sin efecto antes de tiempo, y los datos que no coinciden le detendrán en la facturación.",
    related: ["llegada-a-corea", "tarjeta-de-llegada-y-e-gates", "errores-comunes-keta"],
    blocks: [
      {
        p: `Una K-ETA es válida durante ${F.validYears} años, pero con una condición que muchos pasan por alto: está vinculada al pasaporte con el que se solicitó. Si ese pasaporte se sustituye, la autorización deja de poder utilizarse, aunque no hayan transcurrido los ${F.validYears} años.`,
      },
      { h2: "Cuándo debe volver a solicitarla" },
      {
        ul: [
          "Ha renovado o sustituido su pasaporte",
          "Le han expedido un pasaporte nuevo por pérdida o deterioro",
          "Viaja con otra nacionalidad",
        ],
      },
      { h2: "Introduzca los datos exactamente como aparecen impresos" },
      {
        ul: [
          "Los nombres tal como figuran en la zona de lectura mecánica, no como los escribe habitualmente",
          "El número de pasaporte carácter por carácter: 0 y O, 1 e I",
          "La nacionalidad que consta en el pasaporte, no su país de residencia",
          "Una fotografía que cumpla los requisitos",
        ],
      },
      { h2: "Un único canal oficial" },
      {
        p: `La solicitud solo se presenta en ${F.officialHost}. La tasa es de ${F.fee}. Los sitios que cobran más son intermediarios con su propio recargo, e introducir su número de pasaporte en otro lugar es un riesgo innecesario.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Antes de cualquier solicitud, compruebe si su nacionalidad está exenta en este momento. Para los pasaportes españoles, la exención es válida hasta el ${EXEMPT_UNTIL}; solicitarla durante la exención es voluntario, la tasa se cobra y no se reembolsa, y la ventaja según la comunicación oficial es que no tendrá que presentar la tarjeta de llegada. Con pasaporte chileno u otro pasaporte latinoamericano, la K-ETA es obligatoria y esta página le concierne directamente.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-exento-que-hacer",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Exento de la K-ETA hasta el ${EXEMPT_UNTIL}: qué significa para usted`,
    description:
      "Varias nacionalidades, entre ellas la española, no necesitan la K-ETA por ahora; Chile no está en la lista. Solicitarla es voluntario y cuesta la tasa. Lo que sigue aplicándose.",
    related: ["llegada-a-corea", "tarjeta-de-llegada-y-e-gates", "exencion-keta-2027"],
    blocks: [
      {
        p: `Numerosos países están exentos temporalmente de la obligación de la K-ETA hasta el ${EXEMPT_UNTIL}, entre ellos España. Chile no figura en la lista de países exentos, como tampoco México, Argentina, Colombia, Perú ni Uruguay: con esos pasaportes, la K-ETA es obligatoria y esta página tiene solo carácter informativo. Si su nacionalidad está exenta, no tiene que solicitarla. Puede hacerlo de todos modos: según la comunicación oficial, los viajeros exentos que deseen aprovechar las ventajas de una autorización K-ETA —por ejemplo, no tener que presentar la tarjeta de llegada— pueden solicitarla, y en ese caso se cobra la tasa.`,
      },
      { h2: "Primero compruebe, luego pague" },
      {
        p: "La comunicación oficial de la prórroga no enumera los países y regiones exentos; los viajeros exentos ven un aviso emergente al escanear la página de datos del pasaporte en la solicitud. La lista de 22 países y regiones exentos sí se publicó en un aviso de la embajada de Corea en Bélgica, y España está incluida. Los medios han dado cifras distintas de países exentos. La cifra de 67 que aparece en algunos artículos es, según las preguntas frecuentes oficiales, el número de países y regiones exentos de visado a los que se aplica la K-ETA, no el número de países exentos de la K-ETA. No se fíe de una cifra leída en un artículo: compruebe su propio pasaporte en la solicitud oficial.",
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Si está exento y la solicita de todos modos" },
      {
        ul: [
          `Paga ${F.fee} por algo que no necesita`,
          "No hay reembolso",
          "La ventaja según la comunicación oficial: no tiene que presentar la tarjeta de llegada",
        ],
      },
      { h2: "Lo que sigue aplicándose durante la exención" },
      {
        ul: [
          "La duración de estancia permitida por el acuerdo de exención de visado de su país",
          "La declaración de cuarentena y sus sanciones",
          "La franquicia aduanera",
          "El control de la autoridad fronteriza a la llegada",
        ],
      },
      {
        p: "La exención le ahorra, por tanto, un paso antes de la salida. No cambia nada de lo que ocurre después del aterrizaje.",
      },
      { h2: "Cuando termine la exención" },
      {
        p: `La exención se ha prorrogado más de una vez y actualmente está vigente hasta el ${EXEMPT_UNTIL}. Si no se prorroga de nuevo, los viajeros de estos países volverán a necesitar la K-ETA a partir del 1 de enero de 2028. Consulte el portal oficial poco antes de la fecha de su viaje, en lugar de basarse en la situación de su último viaje.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_FAQ },
      {
        note: "Con la K-ETA, la mayor pérdida de dinero no viene de la tasa, sino de pagar a un sitio intermediario por una solicitud que ni siquiera hacía falta.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "fin-exencion-keta",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `¿Qué ocurre cuando la exención termine el ${EXEMPT_UNTIL}?`,
    description: `España y otras nacionalidades están exentas de la K-ETA hasta el ${EXEMPT_UNTIL}; Chile no. Qué significa para los viajes en torno a esa fecha.`,
    related: ["novedades-keta", "keta-exento-que-hacer", "exencion-keta-2027"],
    blocks: [
      {
        p: `La exención actual es temporal y la fecha de finalización anunciada es el ${EXEMPT_UNTIL}. Afecta a los pasaportes españoles; Chile y el resto de los países latinoamericanos exentos de visado no están en la lista de países exentos, por lo que sus ciudadanos ya necesitan la K-ETA y esta fecha no cambia nada para ellos. Si su viaje está próximo a esa fecha, cuente con que la obligación vuelva a partir del 1 de enero de 2028, no con una nueva prórroga.`,
      },
      { h2: "Qué fecha cuenta" },
      {
        p: "Lo determinante es el día en que llega a Corea, no el día de la reserva ni el de la salida desde su país. Un vuelo que aterriza después del fin de la exención requiere la autorización, aunque haya despegado antes.",
      },
      { h2: "Si viaja en torno a la fecha límite" },
      {
        ul: [
          `Si su llegada está próxima a la fecha límite, solicítela de todos modos. La K-ETA es válida durante ${F.validYears} años, de modo que una solicitud innecesaria no se pierde. Si llega con bastante antelación a esa fecha, con pasaporte español no la necesita.`,
          "No confíe en que la aerolínea le avise. Lo comprueba el día de la salida, demasiado tarde para cambiar nada.",
          "Consulte el portal oficial poco antes del viaje: las prórrogas y los cambios se anuncian allí en primer lugar.",
        ],
      },
      {
        note: "La exención ya se ha modificado varias veces. La embajada de Corea en Bélgica publicó la lista de países exentos, pero la comunicación de la última prórroga no la repite: si su pasaporte está exento lo indica un aviso emergente al escanear la página de datos en la solicitud oficial. Considere las listas que lea en otros lugares, incluidos resúmenes como este, como una remisión a la página oficial, no como un sustituto.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "errores-comunes-keta",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Errores habituales en la solicitud de la K-ETA y lo que dicen las preguntas frecuentes oficiales",
    description:
      "Sin correcciones tras el envío, un pasaporte nuevo exige una K-ETA nueva, los cambios de viaje deben actualizarse: errores sobre los que advierten las páginas oficiales de la K-ETA.",
    related: ["como-solicitar-keta", "validez-keta", "keta-denegada", "documentos-keta"],
    blocks: [
      {
        p: "El sitio oficial de la K-ETA no publica una clasificación de los errores más frecuentes, y el K-ETA Center no comunica a los solicitantes el motivo exacto de una denegación, porque los criterios son confidenciales. Sí publica unas preguntas frecuentes detalladas y una serie de comunicaciones. Las páginas oficiales advierten expresamente sobre cada uno de los puntos siguientes.",
      },
      {
        note: `Con pasaporte español no necesita la K-ETA hasta el ${EXEMPT_UNTIL}; esta página le sirve si la solicita voluntariamente (por ejemplo, para no presentar la tarjeta de llegada) o si prepara un viaje a partir del 1 de enero de 2028, en caso de que la exención no se prorrogue. Con pasaporte chileno u otro pasaporte latinoamericano, la K-ETA es obligatoria y esta página le concierne directamente.`,
      },
      { h2: "1. Confiar en que podrá corregir los datos después del envío" },
      {
        p: "Antes del envío puede corregir todos los datos. Después, ya no. Según las preguntas frecuentes oficiales, los datos del pasaporte (datos personales) no pueden modificarse tras el envío, con independencia del resultado; en ese caso debe presentar una nueva solicitud con los datos correctos. La tasa ya pagada no se reembolsa, sea cual sea el resultado.",
      },
      { h2: "2. Dar por válida una autorización con datos erróneos" },
      {
        p: "Si los datos de una K-ETA concedida no coinciden con su pasaporte —número de pasaporte, nacionalidad, fecha de nacimiento, etc.—, es posible que no pueda embarcar en el avión o el barco con destino a Corea, o que se le deniegue la entrada. La recomendación oficial es comprobar que todo sea correcto antes de pagar.",
      },
      { h2: "3. Escribir el nombre como lo escribe habitualmente" },
      {
        ul: [
          "Los nombres deben introducirse en caracteres latinos (inglés); no se pueden introducir caracteres especiales como el guion (-)",
          "Según las preguntas frecuentes, utilice la primera línea de la zona de lectura mecánica (MRZ) situada en la parte inferior de la página de datos del pasaporte",
          "Si su pasaporte no separa apellidos y nombre, se admite introducir el nombre completo exactamente como aparece en la MRZ",
          "Si en su pasaporte solo figura el año de nacimiento (por ejemplo, 1999-XX-XX), introduzca 1999-00-00",
        ],
      },
      { h2: "4. Viajar con otro pasaporte" },
      {
        p: "El pasaporte de la tarjeta de embarque, el pasaporte con el que entra en Corea y el pasaporte de la autorización K-ETA deben ser el mismo. Si obtiene un pasaporte nuevo —por cambio de nombre, pérdida o renovación—, debe presentar una nueva solicitud, aunque tuviera una autorización para el pasaporte anterior. También es necesaria una nueva solicitud si cambian la nacionalidad, el nombre, el sexo, la fecha de nacimiento, el número de pasaporte, la fecha de caducidad del pasaporte, la situación respecto de enfermedades infecciosas o los antecedentes penales. Un cambio de profesión por sí solo no exige una nueva solicitud.",
      },
      { h2: "5. No actualizar los datos del viaje" },
      {
        p: "Si después de la autorización cambian el motivo de la entrada, la dirección de estancia, los datos de contacto, la fecha prevista de llegada o de salida o los acompañantes, según las instrucciones oficiales debe actualizarlos en la página [Update Travel Information] del sitio de la K-ETA. De lo contrario, puede enfrentarse a una denegación de entrada u otros perjuicios.",
      },
      { h2: "6. Solicitarla demasiado tarde" },
      {
        ul: [
          "Solicitarla después de embarcar o ya en Corea puede dar lugar a la denegación de la K-ETA o a restricciones de entrada",
          "Una comunicación de la K-ETA recomienda presentar la solicitud entre 1 y 2 meses antes de la fecha prevista de entrada",
          `La evaluación suele tardar hasta ${DECISION} y puede alargarse si se reciben muchas solicitudes`,
          "Las solicitudes se tramitan por orden de llegada; no existe tramitación urgente",
          "Un formulario de solicitud guardado provisionalmente se elimina automáticamente si no vuelve a abrirlo en un plazo de 7 días",
        ],
      },
      { h2: "7. Volver a solicitarla una y otra vez tras una denegación" },
      {
        p: "Quien presente 3 o más solicitudes en un plazo de 6 meses no podrá volver a solicitarla hasta que hayan transcurrido 6 meses desde el día en que se comunicó el resultado de la primera solicitud. Esto no se aplica a una nueva solicitud presentada porque se introdujeron mal los datos personales: número de pasaporte, nombre, fecha de nacimiento, sexo, nacionalidad, fotografía, etc. Si debe viajar durante el período de bloqueo, la comunicación oficial remite a una solicitud de visado en una embajada o consulado de Corea.",
      },
      { h2: "8. Una fotografía que no cumple los requisitos" },
      {
        ul: [
          "En color, en formato JPG, de 20 MB como máximo",
          "Sin accesorios como sombrero, bufanda o gafas de sol",
          "Rostro completo, de frente, ocupando aproximadamente el 75 % de la imagen, con los ojos abiertos y mirando directamente a la cámara",
          "Se permite la indumentaria religiosa, pero el rostro debe verse con claridad desde la frente hasta la barbilla",
        ],
      },
      { h2: "9. Una dirección de correo a la que quizá no llegue el resultado" },
      {
        p: "Una comunicación de la K-ETA informa de retrasos en la recepción de correos para los usuarios de Gmail y pide que se utilice otra dirección. Añade que servicios estadounidenses como outlook.com y hotmail.com pueden sufrir los mismos retrasos.",
      },
      { h2: "10. Un pago que no se completa" },
      {
        p: "Si aparece un error 3DS (autenticación del titular de la tarjeta), según las preguntas frecuentes debe dirigirse a la entidad emisora de su tarjeta. En la página de tasas se indica que el pago puede fallar si su tarjeta tiene bloqueados los pagos en el extranjero.",
      },
      { h2: "11. Suponer que el lugar de residencia determina si puede solicitarla" },
      {
        p: "Lo determinante es la nacionalidad que figura en la página de datos del pasaporte. El lugar de residencia, el lugar de salida, un visado de un tercer país y la situación de vacunación no influyen.",
      },
      { h2: "Dos cosas que no son errores de forma" },
      {
        ul: [
          "Los datos falsos: una solicitud con datos falsos puede denegarse o revocarse en cualquier momento incluso después de la autorización, y puede acarrear sanciones o restricciones de entrada",
          "Usar la K-ETA para trabajar o estudiar: el empleo, los estudios y cualquier otra actividad remunerada requieren un visado de una embajada o un consulado de Corea",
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
      { q: "¿Puedo corregir mi K-ETA después de enviarla?", a: "No. Los datos solo pueden corregirse antes del envío. Si los datos del pasaporte son erróneos, según las preguntas frecuentes oficiales debe presentar una nueva solicitud con los datos correctos." },
      { q: "¿Necesito una K-ETA nueva si cambio de trabajo?", a: "No. Según las preguntas frecuentes oficiales, un cambio de profesión no exige una nueva solicitud. Un pasaporte nuevo, un nombre nuevo o una nacionalidad distinta, en cambio, sí." },
      { q: "¿Por qué me han denegado la K-ETA?", a: "El K-ETA Center no comunica el motivo exacto, porque los criterios son confidenciales. Si desea entrar en Corea, las preguntas frecuentes remiten a una solicitud de visado en una embajada o un consulado de Corea." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "app-oficial-keta",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "La aplicación oficial K-ETA: dónde obtenerla y qué permite hacer",
    description:
      "La solicitud solo se presenta en k-eta.go.kr o en la aplicación oficial K-ETA del Ministerio de Justicia de Corea. Qué permite hacer la aplicación y qué no cambia.",
    related: ["web-oficial-keta", "como-solicitar-keta", "estado-keta", "errores-comunes-keta"],
    blocks: [
      {
        p: "Según el sitio oficial de la K-ETA, la solicitud solo puede presentarse en www.k-eta.go.kr o en la aplicación móvil denominada K-ETA. La aplicación es un segundo acceso al mismo sistema, no un servicio distinto.",
      },
      {
        note: `Con pasaporte español no necesita la K-ETA hasta el ${EXEMPT_UNTIL}. Si aun así inicia una solicitud, según la comunicación oficial un aviso emergente al escanear la página de datos le indicará que está exento; puede solicitarla voluntariamente de todos modos, y en ese caso se cobra la tasa. Con pasaporte chileno u otro pasaporte latinoamericano, la K-ETA es obligatoria y puede solicitarla en esta aplicación.`,
      },
      { h2: "Dónde obtener la aplicación" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Busque «K-ETA»",
          "En Google Play figura como desarrollador 법무부 (el Ministerio de Justicia) y en el App Store, como proveedor, Ministry of Justice",
          "La descripción de la tienda la presenta como aplicación oficial del Gobierno de la República de Corea e indica www.k-eta.go.kr como sitio oficial",
          `La descarga es gratuita. La tasa de la K-ETA de ${F.fee} por persona se paga en la solicitud`,
        ],
      },
      {
        note: "Antes de instalarla, compruebe el nombre del proveedor. La aplicación oficial procede del Ministerio de Justicia de Corea.",
      },
      { h2: "Qué facilita la aplicación" },
      {
        p: "En el sitio web, la fotografía del rostro y la imagen de la página de datos del pasaporte deben subirse cada una en formato JPG de menos de 20 MB. Según las preguntas frecuentes oficiales, en la aplicación el tamaño y el peso del archivo se ajustan automáticamente.",
      },
      { h2: "Qué más puede hacer en la aplicación" },
      {
        ul: [
          "Consultar el resultado en [K-ETA Application Results]",
          "Modificar los datos del viaje en [Update Travel Information], dentro de la pestaña [Application Results]",
          "Consultar el estado de la tramitación, según las preguntas frecuentes en el sitio web o en la aplicación",
        ],
      },
      { h2: "Si algo no funciona" },
      {
        ul: [
          "Errores de pago en el navegador de escritorio: una comunicación oficial recomienda intentarlo con la aplicación K-ETA o con el sitio web móvil en un dispositivo móvil",
          "Errores en la aplicación: según una comunicación oficial, elimine la aplicación K-ETA y vuelva a instalarla",
          "Un error 3DS (autenticación del titular de la tarjeta): según las preguntas frecuentes, diríjase a la entidad emisora de su tarjeta",
        ],
      },
      { h2: "Lo que la aplicación no cambia" },
      {
        ul: [
          `La tasa de solicitud es de ${F.fee} por persona (${USD_APPROX}); puede añadirse una comisión por el pago en línea, normalmente de alrededor del 3 %. Las páginas oficiales no indican otro precio para la aplicación`,
          `La evaluación suele tardar hasta ${DECISION}, y no existe tramitación urgente para ninguna solicitud`,
          `Una K-ETA concedida es válida durante ${F.validYears} años, sea cual sea la vía por la que se solicitó`,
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
      { q: "¿Es gratuita la aplicación K-ETA?", a: `La descarga es gratuita. La tasa de solicitud de la K-ETA de ${F.fee} por persona se cobra al presentar la solicitud.` },
      { q: "¿Es más rápido con la aplicación que en el sitio web?", a: "Las páginas oficiales no dicen nada al respecto. Las solicitudes se tramitan por orden de llegada y no existe tramitación urgente." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "web-oficial-keta",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "El sitio oficial de la K-ETA y cómo reconocerlo",
    description: `Solicite la K-ETA solo en www.k-eta.go.kr o en la aplicación oficial K-ETA. Corea no ha encargado la tramitación a intermediarios. La tasa: ${F.fee} por persona.`,
    related: ["app-oficial-keta", "precio-keta", "como-solicitar-keta", "tarjeta-de-llegada-y-e-gates"],
    blocks: [
      {
        p: "Existen dos vías oficiales para presentar la solicitud: el sitio web www.k-eta.go.kr y la aplicación móvil denominada K-ETA. El sitio oficial advierte contra intermediarios de apariencia similar y sitios de phishing que cobran tasas elevadas con el pretexto de una solicitud de K-ETA o de una tramitación urgente.",
      },
      { h2: "No hay intermediarios autorizados" },
      {
        p: "Según una comunicación de la K-ETA, el Gobierno de la República de Corea no ha encomendado el servicio de solicitud de la K-ETA a ningún intermediario, y se han detectado sitios web no oficiales que cobran una tasa de solicitud más elevada. El Servicio de Inmigración de Corea reiteró la advertencia en agosto de 2025: no se ha encargado la tramitación a ningún intermediario, y las solicitudes deben presentarse a través del sitio oficial o de la aplicación K-ETA.",
      },
      { h2: "Lo que cobra el sitio oficial" },
      {
        ul: [
          `${F.fee} por persona (${USD_APPROX})`,
          "Puede añadirse una comisión por el pago en línea, normalmente de alrededor del 3 %",
          "Una vez pagada, la tasa no se reembolsa, sea cual sea el resultado",
          "Tarjetas aceptadas: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay y Alipay+",
          "Para las solicitudes presentadas después del 3 de julio de 2023 a las 9:00 (hora de Corea), se envía automáticamente un recibo a la dirección de correo del solicitante",
        ],
      },
      { h2: "Cuánto tarda" },
      {
        p: `Según el sitio oficial, la evaluación suele tardar hasta ${DECISION} y puede alargarse si se recibe un número inesperadamente alto de solicitudes. Las solicitudes se tramitan por orden de llegada; no existe tramitación urgente.`,
      },
      { h2: "Quién gestiona el sitio y cómo contactar" },
      {
        ul: [
          "El sitio lo gestiona el Korea Electronic Travel Authorization (K-ETA) Center del Ministerio de Justicia de la República de Corea",
          "El K-ETA Center, por norma general, no ofrece atención telefónica ni presencial. Las consultas se envían a través de [Ask Us], en coreano, inglés, tailandés o ruso",
          "El formulario de solicitud y las comunicaciones importantes están disponibles en 10 idiomas, pero los campos de la solicitud solo admiten inglés",
          "En el sitio web, los usuarios no registrados pueden incluir hasta 9 personas más en una solicitud, y los registrados, hasta 1.000",
        ],
      },
      { h2: "La e-Arrival card tiene su propio sitio oficial" },
      {
        p: "El Servicio de Inmigración de Corea advierte contra sitios web falsos de la e-Arrival card. El único sitio oficial para ella es www.e-arrivalcard.go.kr; cualquier sitio que pida datos de pago para ello no es un servicio oficial. Para los viajeros con pasaporte español, esta es por ahora la dirección más importante: mientras estén exentos de la K-ETA y no la hayan solicitado, deben presentar la tarjeta de llegada, en línea en este sitio o en papel. Con pasaporte chileno u otro pasaporte latinoamericano y una K-ETA concedida, no se presenta la tarjeta de llegada; sí deben presentarla quienes viajen sin K-ETA por tener 17 años o menos o 65 años o más, o por viajar con visado.",
      },
      {
        note: `Esta guía es independiente y no es un sitio oficial. No recibimos solicitudes ni pagos. Solicite la K-ETA solo en ${F.officialHost} o en la aplicación K-ETA.`,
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
      { q: "¿Existe algún intermediario de la K-ETA autorizado oficialmente?", a: "No. El Gobierno de Corea declara que no ha encargado a ningún intermediario la tramitación de solicitudes de la K-ETA." },
      { q: "¿Puedo llamar al K-ETA Center?", a: "El K-ETA Center, por norma general, no ofrece atención telefónica ni presencial. Utilice [Ask Us] en el sitio oficial." },
    ],
  },

  /* ── news ── */
  {
    slug: "novedades-keta",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Novedades de la K-ETA: exención prorrogada hasta el ${EXEMPT_UNTIL} y cambios anteriores`,
    description: `El 23 de noviembre de 2026 se anunció la prórroga de la exención de la K-ETA hasta el ${EXEMPT_UNTIL}. Cambios oficiales desde 2021.`,
    related: ["exencion-keta-2027", "preguntas-keta", "tarjeta-de-llegada-y-e-gates"],
    blocks: [
      {
        p: "Esta página recoge los cambios de la K-ETA publicados en páginas oficiales del Gobierno de Corea, cada uno con la fecha que indica la página oficial. La actualizamos cuando revisamos esas páginas; la fecha de la última revisión figura arriba.",
      },
      { h2: `23 de noviembre de 2026: exención prorrogada hasta el ${EXEMPT_UNTIL}` },
      {
        ul: [
          `La exención temporal se ha prorrogado un año más. El período prorrogado va del 1 de enero de 2027 al ${EXEMPT_UNTIL} (hora de Corea)`,
          "La prórroga se aplica a los países y regiones que están exentos actualmente. La comunicación no los enumera; los viajeros exentos ven un aviso emergente al escanear la página de datos del pasaporte en la solicitud",
          "Los viajeros exentos pueden solicitar igualmente la K-ETA y pagar la tasa, por ejemplo para no tener que presentar la tarjeta de llegada",
          "Las K-ETA ya concedidas siguen siendo válidas hasta su caducidad. Las tasas pagadas no se reembolsan",
        ],
      },
      {
        note: `Para los viajeros con pasaporte español, esto significa que no necesitan la K-ETA hasta el ${EXEMPT_UNTIL}. Chile y los demás países latinoamericanos exentos de visado no están en la lista de países exentos: con esos pasaportes, la K-ETA sigue siendo obligatoria.`,
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23 de diciembre de 2025: exención prorrogada durante todo 2026" },
      {
        ul: [
          "El Ministerio de Justicia prorrogó la exención temporal un año más para impulsar el turismo; el período prorrogado abarcaba todo el año 2026 (hora de Corea)",
          "Los viajeros exentos que deseaban aprovechar las ventajas de una autorización K-ETA, como no presentar la tarjeta de llegada, podían solicitarla igualmente pagando la tasa",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Después del ${EXEMPT_UNTIL}` },
      {
        p: "La comunicación del 23 de noviembre de 2026 abarca hasta finales de 2027 y no indica qué ocurrirá después. Si no hay una nueva prórroga, los viajeros de los países exentos volverán a necesitar la K-ETA a partir del 1 de enero de 2028. Si viaja en esa fecha o más tarde, consulte las comunicaciones de la K-ETA poco antes de su salida.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Cambios anteriores" },
      {
        ul: [
          "1 de septiembre de 2021: se introduce la K-ETA",
          "1 de septiembre de 2022: los viajeros de los entonces 112 países admitidos en la K-ETA necesitan una K-ETA antes de embarcar en un avión o un barco con destino a Jeju desde el extranjero",
          "9 de enero de 2023: los titulares de pasaportes diplomáticos y oficiales quedan exentos de la K-ETA",
          `3 de julio de 2023: quedan exentos los viajeros sin visado de ${F.ketaChildMaxAge} años o menos y de ${F.ketaSeniorMinAge} años o más, y la validez se amplía de 2 a ${F.validYears} años. Para las solicitudes presentadas a partir de las 9:00 (hora de Corea) de ese día, el recibo se envía automáticamente por correo electrónico`,
          "18 de marzo de 2024: se añade «Tour (Incentive Travel)» como motivo de entrada, para viajes y reuniones de 10 o más personas pagados por una empresa",
          "31 de agosto de 2025: el Servicio de Inmigración de Corea abre en el aeropuerto de Incheon un mostrador de entrada específico para viajeros de negocios extranjeros, con carácter temporal hasta diciembre",
          "2026 (comunicación del 11 de marzo de 2026): el K-ETA Center informa de retrasos en la recepción de correos para los usuarios de Gmail y pide que se utilice otra dirección",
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
        note: "No figuran aquí la fecha en que comenzó la exención temporal ni las fechas de las prórrogas anteriores a 2025. Las comunicaciones más antiguas ya no están en k-eta.go.kr y no hemos podido confirmar esas fechas en ninguna página oficial.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "visado-c3-corta-estancia",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "El visado de corta estancia de Corea (C-3): cuándo necesita un visado en lugar de la K-ETA",
    description:
      "K-ETA denegada, bloqueo de solicitudes, trabajo o estudios: en esos casos hay que pasar por un visado. Las categorías del visado de corta estancia C-3.",
    related: ["keta-denegada", "estancia-en-corea", "errores-comunes-keta"],
    blocks: [
      {
        p: "La K-ETA solo existe para los viajeros que pueden entrar en Corea sin visado. En varias situaciones, las páginas oficiales de la K-ETA remiten en su lugar a un visado que se solicita a través de una embajada o un consulado de Corea.",
      },
      { h2: "Cuándo necesita un visado en su lugar" },
      {
        ul: [
          "Su K-ETA ha sido denegada: según las preguntas frecuentes, solicite entonces un visado en la embajada o el consulado de Corea más cercano",
          "Está sujeto al bloqueo de solicitudes (3 o más solicitudes en 6 meses) y debe viajar durante ese período",
          "Tiene previsto trabajar, estudiar o realizar otra actividad remunerada",
          "Su nacionalidad no está exenta de visado: la admisión en la K-ETA depende de la nacionalidad que figura en la página de datos del pasaporte. No es el caso de los pasaportes españoles ni chilenos",
        ],
      },
      { h2: "Si ya tiene un visado" },
      {
        p: "Quien tiene un visado coreano válido no necesita la K-ETA. Según las instrucciones oficiales, con un visado válido la situación de estancia y su duración se rigen por ese visado, con independencia de que además tenga una K-ETA.",
      },
      { h2: "Las categorías del visado de corta estancia C-3" },
      {
        p: "En el Korea Visa Portal, «Short Term Visit» figura para estancias de 90 días o menos y se divide en estas categorías:",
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
        p: "El Visa Navigator describe Short-Term General (C-3-1) como la categoría para visitas a familiares, partidos amistosos, participación o asistencia a eventos y reuniones, cultura y arte, formación general, cursos, ceremonias religiosas, recopilación de material científico y fines similares. No se permiten la actividad remunerada ni el empleo.",
      },
      {
        p: "Los titulares de una APEC Business Travel Card obtienen a la entrada la situación Short-Term Business (C-3-4) y pueden permanecer hasta 90 días.",
      },
      { h2: "Cómo solicitarlo" },
      {
        p: "El Visa Navigator indica tres vías: la solicitud a través de una representación de Corea en el extranjero, la solicitud de un visado electrónico y la solicitud de una confirmación de expedición de visado (Confirmation of Visa Issuance). Qué vía tiene a su disposición, qué documentos se necesitan, cuál es la tasa y cuánto tarda la tramitación depende de su nacionalidad y de la embajada o el consulado competente. Infórmese allí o en el Visa Navigator antes de presentar la solicitud.",
      },
      {
        note: "El Immigration Contact Center atiende en el +82-1345, también en español, de 9:00 a 18:00 (hora de Corea).",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "¿Necesito la K-ETA si tengo un visado coreano?", a: "No. Según las preguntas frecuentes oficiales, los titulares de un visado coreano válido no necesitan la K-ETA." },
      { q: "¿Qué documentos se necesitan para un visado C-3?", a: "Depende de su nacionalidad y de la embajada o el consulado de Corea competente. Infórmese allí o en el Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-denegada",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA denegada: ¿y ahora qué?",
    description:
      "Una denegación no significa automáticamente que no pueda viajar, pero la vía en línea queda cerrada. Cuál es realmente el siguiente paso.",
    related: ["visado-c3-corta-estancia", "errores-comunes-keta"],
    blocks: [
      {
        p: `La mayoría de las solicitudes se resuelven en un plazo de ${DECISION}. Si el resultado es una denegación, en la práctica no puede entrar sin visado y debe solicitar un visado en su lugar.`,
      },
      {
        note: `Con pasaporte español está exento de la K-ETA hasta el ${EXEMPT_UNTIL}; esta página le concierne si la ha solicitado voluntariamente o si la solicita para un viaje a partir de 2028. Con pasaporte chileno u otro pasaporte latinoamericano, la K-ETA es obligatoria y esta página le concierne directamente.`,
      },
      { h2: "Volver a solicitarla rara vez ayuda" },
      {
        p: "Quien vuelve a presentar los mismos datos suele obtener el mismo resultado. Si se introdujo algo mal —un número de pasaporte, una fecha de nacimiento, un nombre escrito de forma distinta a la del pasaporte—, merece la pena corregirlo. De lo contrario, la vía es solicitar un visado en una representación de Corea en el extranjero.",
      },
      { h2: "No vuele para probar suerte" },
      {
        p: "Las aerolíneas comprueban la situación antes del embarque. Quien se presenta en el aeropuerto con una denegación en el sistema es rechazado ya en la facturación, no en la frontera.",
      },
      {
        note: "Una denegación es una decisión sobre esa solicitud concreta, no un bloqueo permanente. Una solicitud de visado se evalúa por separado y con sus propios documentos.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "transito-por-corea",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Escala en Corea: ¿necesita la K-ETA?",
    description:
      "Que necesite la K-ETA en una escala depende de si pasa el control de entrada. Permanecer en la zona de tránsito y entrar en el país son dos cosas distintas.",
    related: ["llegada-a-corea", "liquidos-y-baterias-externas", "aeropuertos-corea"],
    blocks: [
      {
        p: "Una escala en Incheon es uno de los motivos más frecuentes de esta pregunta, y la respuesta depende de un único punto: ¿sale usted de la zona de tránsito internacional?",
      },
      { h2: "Si permanece en la zona de tránsito" },
      {
        p: "Quien permanece en la zona de tránsito internacional y embarca en un vuelo de conexión no entra en Corea. Por tanto, tampoco necesita autorización de entrada, porque no hay entrada.",
      },
      { h2: "Si sale del aeropuerto" },
      {
        p: "Quien pasa el control de entrada —para recoger el equipaje facturado, pernoctar fuera del aeropuerto o visitar la ciudad entre dos vuelos— entra en el país. En ese caso cuenta la K-ETA o una exención vigente, exactamente igual que en unas vacaciones.",
      },
      { h2: "Con escalas largas la cuestión se complica" },
      {
        ul: [
          "El equipaje que no está facturado hasta el destino final le obliga a entrar en el país",
          "Una escala con noche en un hotel fuera del aeropuerto es una entrada",
          "Un cambio de terminal para el que deba volver a pasar el control de entrada es una entrada",
        ],
      },
      {
        note: `Aclárelo antes de reservar, no en el mostrador de conexiones. Con pasaporte español no necesita la K-ETA para entrar hasta el ${EXEMPT_UNTIL}. Con pasaporte chileno u otro pasaporte latinoamericano, o para viajes posteriores a esa fecha, si existe la posibilidad de que salga del aeropuerto, solicítela con tiempo y tenga la autorización en la mano: es válida durante ${F.validYears} años y, por tanto, no se desperdicia.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "control-fronterizo-llegada",
    enSlug: "border-questions",
    added: ADDED,
    title: "Qué ocurre a la llegada a Corea",
    description:
      "El control de entrada, la cuarentena y la aduana son tres controles distintos. Quien sabe qué pregunta cada uno pasa en diez minutos en lugar de en una hora.",
    related: ["llegada-a-corea", "tarjeta-de-llegada-y-e-gates", "medicamentos-de-viaje"],
    blocks: [
      {
        p: "Los pasajeros que llegan pasan por tres controles, de los que se ocupan tres autoridades distintas. Preguntan por cosas diferentes y cada uno tiene sus propios formularios.",
      },
      { h2: "1. Control de entrada" },
      {
        ul: [
          "Cuánto tiempo y dónde se alojará",
          "Si tiene un billete de continuación o de vuelta",
          "El motivo de la visita",
          "Huellas dactilares y una fotografía del rostro para la mayoría de los viajeros que llegan",
        ],
      },
      {
        p: "Aquí se determina la duración de estancia permitida. Una K-ETA válida —obligatoria con pasaporte chileno— o una exención vigente —como la de los pasaportes españoles en este momento— le lleva hasta este mostrador; no decide el resultado.",
      },
      { h2: "2. Cuarentena" },
      {
        p: `Corea controla a los viajeros que llegan para detectar productos de origen animal y vegetal. No es una formalidad: quien no los declara se expone, conforme a la ${QUARANTINE_LAW}, a una multa de hasta ${QUARANTINE_MAX_FINE}.`,
      },
      { h2: "3. Aduana" },
      {
        p: `Todos los viajeros presentan una declaración sobre sus efectos personales. Debe declarar las mercancías que superen la franquicia de ${F.customsGoodsAllowance}.`,
      },
      { h2: "Lo que conviene tener preparado antes del aterrizaje" },
      {
        ul: [
          "La dirección completa de su alojamiento en Corea",
          "Los datos de su vuelo de continuación",
          "Una respuesta sincera a la pregunta sobre alimentos y plantas en el equipaje",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Si duda de si algo debe declararse, declárelo. Quien declara algo que resulta estar permitido no tiene que temer ninguna sanción.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "cuarentena-alimentos",
    enSlug: "quarantine",
    added: ADDED,
    title: "Cuarentena en Corea: carne, plantas y la multa por no declarar",
    description: `Quien no declara productos de origen animal o vegetal a su llegada a Corea se expone a una multa de hasta ${QUARANTINE_MAX_FINE}.`,
    related: ["llegada-a-corea", "medicamentos-de-viaje", "franquicias-aduaneras-corea"],
    blocks: [
      {
        p: "Corea ha endurecido considerablemente la cuarentena en la frontera a causa de la peste porcina africana y otras epizootias. Los productos cárnicos en el equipaje son una de las vías por las que se propagan estas enfermedades, y las normas se aplican a la llegada.",
      },
      { h2: "La sanción" },
      {
        p: `Quien no presenta la declaración de cuarentena puede ser sancionado, conforme a la ${QUARANTINE_LAW}, con una multa de hasta ${QUARANTINE_MAX_FINE}. La multa se aplica por la falta de declaración, no solo a las mercancías que resulten estar prohibidas.`,
      },
      { h2: "Lo que debe declarar" },
      {
        ul: [
          "Carne y productos cárnicos de cualquier tipo, también curados, secos o en conserva",
          "Productos lácteos y huevos",
          "Fruta fresca, verduras, semillas y frutos secos",
          "Plantas, tierra y objetos con tierra adherida",
          "Animales vivos y todo lo que se haya utilizado con animales",
        ],
      },
      { h2: "Lo que los viajeros consideran inofensivo y no lo es" },
      {
        ul: [
          "Embutido o carne seca comprados en el aeropuerto de salida",
          "Comida casera que ha preparado la familia",
          "Carne deshidratada en los envases de fideos instantáneos",
          "Fruta del avión",
        ],
      },
      { h2: "La regla que le mantiene a salvo" },
      {
        p: "Declarar no cuesta nada. Si la mercancía está permitida, se la queda; si no lo está, se desecha y el asunto queda zanjado. La multa se aplica por no declarar, de modo que callar nunca es la mejor opción.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "franquicias-aduaneras-corea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Franquicias aduaneras al entrar en Corea",
    description: `La franquicia general es de ${F.customsGoodsAllowance}, con límites propios para alcohol, tabaco y perfume. Los menores de ${F.customsAgeMin} años no tienen franquicia de alcohol ni de tabaco.`,
    related: ["llegada-a-corea", "dinero-y-propinas", "devolucion-impuestos-corea", "tabaco-vapeo-alcohol"],
    blocks: [
      {
        p: "La aduana y la cuarentena son cosas distintas. La cuarentena pregunta si una mercancía supone un riesgo sanitario; la aduana, si hay que pagar derechos. Ambas se declaran a la llegada, y haber superado un control no significa haber cumplido el otro.",
      },
      { h2: "Las franquicias" },
      {
        ul: [
          `Mercancías en general: un valor total de ${F.customsGoodsAllowance}`,
          `Alcohol: hasta ${F.customsAlcoholLitres} litros en total y ${F.customsAlcoholValue}, que se calculan aparte de la franquicia general`,
          `Tabaco: ${F.customsCigarettes} cigarrillos`,
          `Perfume: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Límite de edad" },
      {
        p: `Los viajeros menores de ${F.customsAgeMin} años —calculados por año de nacimiento, no por la fecha del cumpleaños— no tienen franquicia de alcohol ni de tabaco. En este punto fallan las familias que dan por hecho que pueden aprovechar la franquicia de un adolescente.`,
      },
      { h2: "Si supera el límite" },
      {
        p: "Declárelo. Los derechos y los impuestos se calculan sobre el exceso. No declarar las mercancías que superan la franquicia es un problema aparte, con independencia del propio impuesto, y más caro.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Las compras en tiendas libres de impuestos en el trayecto hacia Corea también cuentan para la franquicia. Comprarlas en la zona de seguridad no las exime.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "salida-y-reingreso",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Salir de Corea y volver con la misma K-ETA",
    description: `Una K-ETA es válida durante ${F.validYears} años para varias entradas; no tiene que solicitarla para cada viaje. Lo que se fija de nuevo en cada entrada es la duración de la estancia.`,
    related: ["llegada-a-corea", "devolucion-impuestos-corea", "liquidos-y-baterias-externas"],
    blocks: [
      {
        p: `Una K-ETA es válida durante ${F.validYears} años y para varias entradas. Las salidas breves de Corea con regreso no exigen, por tanto, una nueva solicitud. Sin embargo, cada entrada se evalúa por separado, y la autoridad fronteriza fija cada vez la duración de estancia permitida.`,
      },
      {
        note: `Con pasaporte español no necesita la K-ETA para estos viajes hasta el ${EXEMPT_UNTIL}. Con pasaporte chileno u otro pasaporte latinoamericano, la necesita y puede reutilizar la misma durante su validez. Compruebe su situación antes de pagar nada.`,
      },
      { h2: "Lo que no se reinicia" },
      {
        ul: [
          "La propia exención de visado: un régimen de 30 días no se convierte en una estancia permanente por entrar repetidamente",
          "La validez de su K-ETA: sigue terminando en la fecha original",
          "El registro de cómo la ha utilizado hasta ahora",
        ],
      },
      { h2: "Las visitas repetidas llaman la atención" },
      {
        p: "Como la mayoría de los países, Corea trata la entrada sin visado como una entrada con fines de visita. Quien sale durante unos días y vuelve cada vez que expira la duración de estancia queda reflejado en el sistema, y la autoridad fronteriza puede denegar la entrada incluso con una K-ETA válida.",
      },
      { h2: "Lo que conviene tener preparado al volver a entrar" },
      {
        ul: [
          "Un billete de continuación o de vuelta",
          "La dirección de su alojamiento en Corea",
          "Algo que demuestre que volverá a su país: trabajo, estudios, familia",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "autorizaciones-de-viaje-comparadas",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "¿Qué autorización de viaje necesita? NZeTA, eVisitor, K-ETA, ESTA y las demás comparadas",
    description:
      "Nombres parecidos, normas muy distintas. Qué sistema se aplica a cada destino, cuánto cuesta y qué errores surgen de confundirlos.",
    related: ["precio-keta", "estancia-en-corea", "web-oficial-keta"],
    blocks: [
      {
        p: "Vistas desde fuera, las autorizaciones electrónicas de viaje parecen intercambiables. No lo son. Cada país gestiona su propio sistema, con su propia lista de países admitidos, su propio precio y su propia concepción de lo que es el documento: algunas son visados y otras, expresamente, no.",
      },
      {
        p: `Esta página muestra qué es cada una. Para Corea del Sur es la K-ETA, y cuesta ${F.fee}.`,
      },
      {
        note: "Hay una regla que vale en todas partes: la solicitud se presenta en el sitio web del gobierno correspondiente, y ningún intermediario puede acelerar una decisión. Los sitios que cobran varias veces la tasa oficial rellenan por usted el mismo formulario.",
      },
      { h2: "Corea del Sur: K-ETA" },
      {
        p: `Cuesta ${F.fee} y es válida durante ${F.validYears} años. Numerosas nacionalidades están exentas temporalmente hasta el ${EXEMPT_UNTIL}, entre ellas la española; Chile y el resto de los países latinoamericanos exentos de visado no lo están. Por tanto, compruebe antes de solicitarla si realmente la necesita. Cuánto tiempo puede quedarse lo fija el acuerdo de exención de visado de su nacionalidad, no la propia K-ETA: normalmente ${STAY_RANGE}.`,
      },
      { h2: "Nueva Zelanda: NZeTA" },
      {
        p: "Una autorización previa para pasaportes exentos de visado, no un visado. El coste tiene dos partes: una tasa de solicitud y una contribución aparte para la conservación de la naturaleza y el turismo. Por eso los importes totales varían según la fuente.",
      },
      { h2: "Australia: eVisitor o ETA" },
      {
        p: "Australia utiliza dos sistemas según el pasaporte. El eVisitor (subclass 651) es un visado y es gratuito. La ETA (subclass 601) es la alternativa de pago y se solicita en la aplicación oficial.",
      },
      { h2: "Reino Unido: ETA" },
      {
        p: "Se aplica a visitas de hasta 6 meses al Reino Unido, Jersey, Guernsey y la Isla de Man. GOV.UK indica un coste de 20 £. Se solicita a través del servicio oficial.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Estados Unidos: ESTA, y Canadá: eTA" },
      {
        p: "Ambos gestionan sistemas comparables para viajeros exentos de visado. No indicamos aquí sus tasas porque, al redactar esta página, no pudimos confirmar los importes vigentes en las fuentes oficiales, y un precio desactualizado es peor que ninguno. Compruébelos directamente en los sitios oficiales, y solo allí.",
      },
      {
        ul: [
          "Estados Unidos: esta.cbp.dhs.gov",
          "Canadá: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Los errores que realmente cuestan dinero" },
      {
        ul: [
          "Suponer que una autorización cubre un viaje por varios países. Cada destino debe considerarse por separado, incluida una escala en la que salga del aeropuerto.",
          "Suponer que es un visado. Algunas lo son y otras no, y la diferencia determina lo que puede hacer en el destino.",
          "Suponer que el precio es el precio. Varios sistemas cobran un recargo adicional o un importe distinto según la vía de solicitud.",
          "Solicitarla a través de un intermediario de pago creyendo que será más rápido. Es el mismo formulario y la misma decisión.",
        ],
      },
      { h2: "Compruebe su propio pasaporte, no un resumen" },
      {
        p: "Las listas de países admitidos cambian, y quien tiene dos pasaportes a menudo obtiene dos respuestas distintas. Cada uno de los sistemas mencionados ofrece una forma oficial de comprobarlo. Utilícela para el pasaporte con el que realmente viaja.",
      },
    ],
  },
];
