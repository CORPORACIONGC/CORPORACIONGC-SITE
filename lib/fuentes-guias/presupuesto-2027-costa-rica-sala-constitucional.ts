import { NEXUS, PGR, type FuentesDeGuia } from "./tipos";

const SINALEVI = (p1: number, p2: number) =>
  `https://sinalevi.go.cr/ResultadosNormativa/Informacion?param1=${p1}&param2=${p2}&param3=1`;
const GLOBALEX = (id: number) => `https://www.globalexweb.com/new/controller/juris_controller.php?function=getContent&idFile=${id}`;
const SC = "Sala Constitucional";

export const fuentes: FuentesDeGuia = {
  normas: [
    { titulo: "Constitución Política", detalle: "Arts. 85 (FEES), 116 y 118 (sesiones ordinarias y extraordinarias), 121 inciso 11, 124, 125 (sin veto del presupuesto), 167 (consulta a la Corte), 176, 177, 178 (plazo del presupuesto), 179 y 180 (límite de acción de los poderes públicos)", href: SINALEVI(871, 147492) },
    { titulo: "Ley de la Jurisdicción Constitucional (Ley 7135)", detalle: "Arts. 96 a 101 (consulta legislativa de constitucionalidad)", href: SINALEVI(38533, 127124) },
    { titulo: "Reglamento de la Asamblea Legislativa", detalle: "Arts. 146 (trámite de la opinión consultiva), 155 (revisión), 204 y 205 (trámite del presupuesto ordinario)", href: SINALEVI(46479, 145323) },
  ],
  jurisprudencia: [
    { numero: "Voto 2025-000380", organo: SC, fecha: "07-01-2025", tema: "Presupuesto 2025", criterio: "Consulta de la Defensoría resuelta después de aprobada la ley: el presupuesto 2025 era inconstitucional por omisión al no asignar el 8 % del PIB a la educación. El expediente legislativo llegó a la Sala el 22 de noviembre de 2024 y el plazo se corrió por el receso de fin de año.", href: NEXUS("sen-1-0007-1277162") },
    { numero: "Voto 2025-000470", organo: SC, fecha: "08-01-2025", tema: "Presupuesto 2025", criterio: "La opinión en una consulta facultativa versa solo sobre lo consultado y no avala el resto del proyecto; para lo no consultado queda la acción de inconstitucionalidad.", href: NEXUS("sen-1-0007-1282692") },
    { numero: "Voto 2024-001729", organo: SC, fecha: "24-01-2024", tema: "Artículo 167", criterio: "Por unanimidad, declara inconstitucional el art. 7 inciso 12 de la Ley de Presupuesto 2021 (Ley 9926) en cuanto restringía las plazas vacantes del Poder Judicial, por omitirse la consulta a la Corte; aclara que no todo cambio en el presupuesto debe consultarse.", href: GLOBALEX(1140521) },
    { numero: "Voto 2024-035952", organo: SC, fecha: "29-11-2024", tema: "Artículo 167", criterio: "Descarta que un proyecto requiriera la consulta a la Corte; la nota de dos magistrados recuerda que la Sala ha estado dividida sobre el alcance de «organización o funcionamiento» del Poder Judicial.", href: NEXUS("sen-1-0007-1282577") },
    { numero: "Voto 2019-024746", organo: SC, fecha: "12-12-2019", tema: "Presupuesto 2020", criterio: "Consulta evacuada con la ley ya aprobada: el presupuesto 2020 era inconstitucional por no respetar el porcentaje para la educación pública y los fondos del PANI.", href: GLOBALEX(848197) },
    { numero: "Voto 2016-018351", organo: SC, fecha: "14-12-2016", tema: "Presupuesto 2017", criterio: "Declara inconstitucionales, por atípicas, normas de ejecución del presupuesto 2017 y la reducción de fondos legalmente asignados al PANI.", href: GLOBALEX(744073) },
    { numero: "Voto 2015-018537", organo: SC, fecha: "25-11-2015", tema: "Presupuesto 2015", criterio: "Declara con lugar las acciones contra la Ley de Presupuesto 2015 por vicios esenciales de la Presidencia de la Asamblea, que dio el proyecto por aprobado en primer debate pese a la votación negativa y antes del plazo reglamentario; reitera el deber de aprobación ineludible y que no cabe prorrogar el presupuesto anterior, y dimensiona los efectos para que la ley rija hasta el fin del año «a fin de evitar una parálisis del Estado». Nota de la magistrada Hernández López sobre el vacío constitucional ante un rechazo expreso.", href: NEXUS("sen-1-0007-654521") },
    { numero: "Voto 2015-001240", organo: SC, fecha: "28-01-2015", tema: "Presupuesto 2015", criterio: "La consulta no impide la aprobación definitiva, la sanción ni la publicación del presupuesto; si la ley ya está vigente, los vicios de procedimiento que se constaten no afectan su vigencia. Recoge que la Constituyente descartó prorrogar el presupuesto anterior.", href: GLOBALEX(620029) },
    { numero: "Voto 2006-014895", organo: SC, fecha: "10-10-2006", tema: "Presupuesto 2007", criterio: "La consulta sobre el presupuesto puede presentarse antes del primer debate, pero no antes de que el proyecto esté dictaminado.", href: GLOBALEX(194756) },
    { numero: "Voto 2005-006854", organo: SC, fecha: "01-06-2005", tema: "Normas atípicas", criterio: "Reitera que la ley de presupuesto no puede contener normas de carácter general ajenas a la materia presupuestaria.", href: GLOBALEX(171463) },
    { numero: "Voto 1989-000121", organo: SC, fecha: "23-11-1989", tema: "Presupuesto 1990", criterio: "La ley de presupuesto es formal y material pero especial; bajo la potestad presupuestaria la Asamblea no puede regular materias de otra naturaleza. Base de la doctrina de las normas atípicas.", href: GLOBALEX(45368) },
  ],
  otros: [
    {
      titulo: "Opinión de la Sala del 20 de noviembre de 2026",
      items: [
        { titulo: "Sala Constitucional, voto 2026-045630, expediente 26-039748-0007-CO", detalle: "Redacta la magistrada Garro Vargas. Consulta de la Corte Suprema de Justicia: vicios sustanciales de procedimiento (arts. 167 y 177 de la Constitución) en las normas de ejecución 9, 10, 11 y 12 del art. 7 del proyecto; notificado a la Asamblea el 23-11-2026", href: NEXUS("sen-1-0007-1439326") },
        { titulo: "Sala Constitucional, voto 2026-045631, expediente 26-040155-0007-CO", detalle: "Redacta la magistrada Hess Herrera. Consulta de diputados del Frente Amplio y del PLN: la moción 16 de Hacendarios, que rebajó ₡8.048.128.252 del FEES, infringe el art. 85 de la Constitución; notificado el 20-11-2026", href: NEXUS("sen-1-0007-1439327") },
        { titulo: "Consulta de diputados del PLN, expediente 26-039736-0007-CO", detalle: "Sobre las mismas cuatro normas; en trámite según la prensa al 20-11-2026" },
      ],
    },
    {
      titulo: "Procuraduría General de la República",
      items: [
        { titulo: "Opinión jurídica OJ-163-2014, del 19 de noviembre de 2014", detalle: "No vinculante, a pedido de un diputado: la Asamblea debe aprobar el presupuesto antes del 30 de noviembre sin posibilidad de improbarlo; una votación negativa violaría la Constitución con posibilidad real de parálisis del Estado; la Constitución no previó solución y cualquiera se fundaría en el principio de necesidad, como tener por ley el texto del primer debate o dejar que siga rigiendo el presupuesto vigente", href: PGR(18564) },
      ],
    },
    {
      titulo: "Antecedentes: Asamblea Nacional Constituyente de 1949",
      items: [
        { titulo: "Asamblea Nacional Constituyente de 1949, acta n.º 162", detalle: "Sesión del 6 de octubre de 1949 (Tomo III, pág. 390): mociones de las fracciones Social Demócrata y Constitucional sobre el presupuesto; texto del artículo tercero de la moción Social Demócrata", href: "https://sinalevi.go.cr/ImagenesSINALEVI/DocsParaInternet/ActasConst/ActasConstituyente1949TomoIII.pdf#page=390" },
        { titulo: "Asamblea Nacional Constituyente de 1949, acta n.º 163", detalle: "Sesión del 7 de octubre de 1949 (Tomo III, pág. 406): debate del plazo del presupuesto; se desechan la moción Social Demócrata, la del diputado Arroyo y la segunda parte de la del diputado Chacón Jinesta, y se aprueba el texto del actual art. 178", href: "https://sinalevi.go.cr/ImagenesSINALEVI/DocsParaInternet/ActasConst/ActasConstituyente1949TomoIII.pdf#page=406" },
        { titulo: "Asamblea Nacional Constituyente de 1949, acta n.º 182", detalle: "Sesión del 4 de noviembre de 1949 (Tomo III, pág. 600): texto final del art. 178 y transitorio para el presupuesto de 1950", href: "https://sinalevi.go.cr/ImagenesSINALEVI/DocsParaInternet/ActasConst/ActasConstituyente1949TomoIII.pdf#page=600" },
      ],
    },
    {
      titulo: "Asamblea Legislativa",
      items: [
        { titulo: "Expediente 25.754, Ley de Presupuesto Ordinario y Extraordinario de la República para el Ejercicio Económico 2027", detalle: "Ficha de trámite en el Sistema de Información Legislativa", href: "https://www.asamblea.go.cr/Centro_de_informacion/Consultas_SIL/SitePages/ConsultaProyectos.aspx" },
      ],
    },
    {
      titulo: "Prensa consultada para los hechos de noviembre de 2026",
      items: [
        { titulo: "Delfino.cr, «Chavismo rechaza su propio presupuesto y enfrenta al país a un vacío constitucional»", detalle: "29-11-2026: votación de 38 contra 15 por fracción, informe de la Comisión de Consultas (28 contra 24), moción aprobada por 54 votos y cierre de la sesión sin anuncio de procedimiento", href: "https://delfino.cr/2026/11/chavismo-rechaza-su-propio-presupuesto-y-enfrenta-al-pais-a-un-vacio-constitucional" },
        { titulo: "El Observador, «Pueblo Soberano sorprende al eliminar recorte al FEES y las normas al Poder Judicial, pero rechaza el presupuesto 2027»", detalle: "29-11-2026: secuencia de la sesión, hora de la votación y lectura según la cual regiría el texto base del 1 de setiembre", href: "https://observador.cr/pueblo-soberano-sorprende-al-eliminar-recorte-al-fees-y-las-normas-al-poder-judicial-pero-rechaza-el-presupuesto-2027/" },
        { titulo: "El Financiero, rechazo del presupuesto 2027", detalle: "29-11-2026", href: "https://www.elfinancierocr.com/economia-y-politica/diputados-rechazan-presupuesto-del-2027-dejando/6QJG2J3IAFEMXMLBWAXAPQD2BU/story/" },
        { titulo: "La Nación, voto de Pueblo Soberano contra el presupuesto", detalle: "29-11-2026", href: "https://www.nacion.com/politica/diputados-del-ppso-votan-en-contra-del-presupuesto/ISPWSRK3HFDOVF53C3EKCES6S4/story/" },
        { titulo: "CRHoy, «¿Qué está pasando con el Presupuesto Nacional para 2027?»", detalle: "10-11-2026: consultas, medidas cautelares y trámite del expediente", href: "https://crhoy.com/nacionales/que-esta-pasando-con-el-presupuesto-nacional-para-2027/" },
        { titulo: "Surcos Digital, las cuatro normas cuestionadas por la Corte", detalle: "Contenido de la consulta y número del expediente de la Sala", href: "https://surcosdigital.com/presupuesto-2027-las-cuatro-normas-que-segun-la-corte-pondrian-al-poder-judicial-bajo-control-politico-legislativo" },
        { titulo: "Delfino.cr, «Presupuesto 2027: Sala IV declara inconstitucionales restricciones al Poder Judicial y recorte de ₡8048 millones al FEES»", detalle: "20-11-2026: números de voto y de expediente, normas 9 a 12, montos y tercera consulta en trámite", href: "https://delfino.cr/2026/11/presupuesto-2027-sala-iv-declara-inconstitucionales-restricciones-al-poder-judicial-y-recorte-de-8048-millones-al-fees" },
        { titulo: "Semanario Universidad, «Presupuesto de 2027 tuvo vicios de procedimiento»", detalle: "20-11-2026: los tres vicios de procedimiento y los expedientes de la Sala", href: "https://semanariouniversidad.com/pais/presupuesto-de-2027-tuvo-vicios-de-procedimiento-se-ordena-eliminar-restricciones-a-poder-judicial-y-rebaja-a-fees/" },
        { titulo: "La Nación, notificación de las opiniones a la Asamblea", detalle: "23-11-2026: fechas y horas de notificación", href: "https://www.nacion.com/politica/sala-constitucional-ya-notifico-a-diputados/I62O77M3CRGOXJBZ5NJKE63W5I/story/" },
        { titulo: "El Observador, envío a la Comisión de Consultas de Constitucionalidad", detalle: "24-11-2026: fundamento en el art. 85 y texto del por tanto sobre la moción 16", href: "https://observador.cr/presupuesto-2027-es-enviado-a-comision-de-constitucionalidad-para-eliminar-articulos-inconstitucionales-se-votara-el-domingo/" },
        { titulo: "Infobae, posición del Poder Ejecutivo", detalle: "19-11-2026: la presidenta de la República espera la resolución de la Sala", href: "https://www.infobae.com/costa-rica/2026/11/20/presidenta-de-costa-rica-defiende-restricciones-sobre-usd-67-millones-del-poder-judicial-y-descarta-negociar-por-buena-voluntad/" },
      ],
    },
  ],
  pie: "Actualizada el 30-11-2026 con el rechazo del proyecto en segundo debate el 29 de noviembre, tomado de la prensa citada porque el SIL no registraba la votación ni la Asamblea había publicado el acta al cierre; el SIL se consultó el 29-11-2026. Los votos 2026-045630 y 2026-045631 se leyeron íntegros en Nexus. Constitución (arts. 116, 118, 125, 176, 178 y 180) y Reglamento de la Asamblea (arts. 146, 155 y 205) cotejados en la base local de normativa (textos de SINALEVI y compilación de Globalex); voto 2015-018537 y opinión jurídica OJ-163-2014 leídos íntegros. Los demás votos de la Sala se leyeron en Nexus y Globalex. Las actas 162, 163 y 182 de la Constituyente se leyeron íntegras en la base local de antecedentes y se enlazan a su página en el Tomo III que publica SINALEVI."
};
