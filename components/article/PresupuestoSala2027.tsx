/* Figuras del artículo sobre el presupuesto 2027 y la consulta a la Sala
   Constitucional. Mismo lenguaje editorial que las demás guías (.gc-fig de
   app/globals.css). Fechas cotejadas el 19-11-2026 y actualizadas el 30-11-2026: trámite del expediente
   legislativo 25.754 según el SIL y la prensa; plazos según la Constitución
   (art. 178), el Reglamento de la Asamblea (arts. 204 y 205) y la Ley de la
   Jurisdicción Constitucional (arts. 96 a 101). */

import { RunningHead } from "@/components/ui/RunningHead";

function FigHead({ id, n, kicker, title, lead }: { id: string; n: number; kicker: string; title: string; lead?: string }) {
  return (
    <header className="gc-fig-head">
      <RunningHead title={kicker} locator={`Figura ${n}`} />
      <p id={id} className="gc-fig-title">
        {title}
      </p>
      {lead && <p className="gc-fig-lead">{lead}</p>}
    </header>
  );
}

function FigSource({ children }: { children: React.ReactNode }) {
  return (
    <p className="gc-fig-source">
      <span>Fuente:</span> {children}
    </p>
  );
}

/* ── Figura 1. Calendario del presupuesto 2027 ────────────────────────── */
/* Línea de tiempo por etapas: la fecha a la izquierda, un riel con un nodo
   por paso y, a la derecha, quién actúa, qué ocurre y la norma. Los hitos
   llevan nodo burdeos; lo que todavía no ocurre, riel y nodo punteados.
   Estilos en app/globals.css (.gc-tl), propios de esta figura. */

type Paso = {
  dia: string;
  mes: string;
  quien: string;
  que: string;
  norma?: string;
  hito?: boolean;
  futuro?: boolean;
  etiqueta?: string;
};

const ETAPAS: { titulo: string; rango: string; pasos: Paso[] }[] = [
  {
    titulo: "Presentación y comisión",
    rango: "setiembre y octubre de 2026",
    pasos: [
      { dia: "1", mes: "set.", quien: "Poder Ejecutivo", que: "Presenta el proyecto de presupuesto ordinario y extraordinario para 2027 (expediente 25.754).", norma: "Constitución, art. 178" },
      { dia: "20", mes: "oct.", quien: "Comisión de Hacendarios", que: "Vota el proyecto y emite dictamen afirmativo de mayoría y negativo de minoría.", norma: "Reglamento de la Asamblea, art. 204" },
      { dia: "22", mes: "oct.", quien: "Corte Plena y diputados", que: "Desde ese día, tres consultas a la Sala: la de la Corte y la de diputados del PLN sobre las normas que condicionan fondos y plazas del Poder Judicial, y la de diputados del Frente Amplio y del PLN sobre el recorte al FEES.", norma: "Ley de la Jurisdicción Constitucional, art. 96" },
    ],
  },
  {
    titulo: "Primer debate y Sala Constitucional",
    rango: "noviembre de 2026",
    pasos: [
      { dia: "5", mes: "nov.", quien: "Plenario", que: "Aprueba el proyecto en primer debate por 31 votos contra 23. El mismo día el Directorio envía el expediente a la Sala." },
      { dia: "9", mes: "nov.", quien: "Sala Constitucional", que: "Dos resoluciones ordenan no discutir ni votar el segundo debate antes del 29 de noviembre." },
      { dia: "20", mes: "nov.", quien: "Sala Constitucional", que: "Votos 2026-045630 y 2026-045631: vicios de procedimiento en las normas 9 a 12 del Poder Judicial y en la moción 16 que rebajó el FEES. Ordena eliminarlas; si no, se tienen por excluidas.", norma: "Ley de la Jurisdicción Constitucional, art. 101", hito: true },
      { dia: "24", mes: "nov.", quien: "Plenario", que: "Lee la opinión consultiva y envía el expediente a la Comisión de Consultas de Constitucionalidad.", norma: "Reglamento de la Asamblea, art. 146" },
    ],
  },
  {
    titulo: "Segundo debate",
    rango: "29 y 30 de noviembre de 2026",
    pasos: [
      { dia: "29", mes: "nov.", quien: "Plenario", que: "Aprueba por 54 votos la moción que elimina las normas 9 a 12 y restituye el FEES, y luego rechaza el proyecto en segundo debate por 38 votos contra 15.", norma: "Reglamento de la Asamblea, art. 205.3", hito: true, etiqueta: "Según la prensa" },
      { dia: "30", mes: "nov.", quien: "Constitución", que: "La ley debía estar definitivamente aprobada antes de esta fecha. Ninguna norma regula el rechazo.", norma: "Constitución, art. 178" },
    ],
  },
  {
    titulo: "Lo que viene",
    rango: "fin del año económico",
    pasos: [
      { dia: "31", mes: "dic.", quien: "Ley de Presupuesto 2026", que: "Rige hasta el fin del año económico.", norma: "Constitución, art. 176", futuro: true },
      { dia: "1", mes: "ene. 2027", quien: "Año económico 2027", que: "Empieza sin ley de presupuesto aprobada, salvo que antes se adopte una salida.", norma: "Constitución, art. 180", futuro: true, hito: true },
    ],
  },
];

/* Eje a escala: del 1 de setiembre de 2026 (día 0) al 1 de enero de 2027
   (día 122). Cada posición es el día transcurrido sobre 122. */
const TOTAL = 122;
const pct = (d: number) => `${((d / TOTAL) * 100).toFixed(2)}%`;
const MESES = [
  { d: 0, t: "Set." },
  { d: 30, t: "Oct." },
  { d: 61, t: "Nov." },
  { d: 91, t: "Dic." },
  ];
const MARCAS = [0, 49, 65, 69, 84, 121];
const TRAMOS = [
  { desde: 0, hasta: 49, t: "Comisión de Hacendarios" },
  { desde: 61, hasta: 89, t: "Plenario y Sala" },
];

function EjePresupuesto() {
  return (
    <div className="gc-tl-eje" role="img" aria-label="Eje de tiempo a escala del 1 de setiembre de 2026 al 1 de enero de 2027: la Comisión de Hacendarios trabaja hasta el 20 de octubre; el Plenario y la Sala concentran todo en noviembre; la Sala opina el 20 de noviembre, el Plenario rechaza el proyecto el 29 de noviembre y el año económico 2027 empieza el 1 de enero.">
      <div className="gc-tl-eje-area" aria-hidden="true">
        <span className="gc-tl-eje-hito gc-tl-eje-hito--izq" style={{ left: pct(80) }}>
          <b>20 nov.</b> Opinión de la Sala
        </span>
        <span className="gc-tl-eje-hito" style={{ left: pct(89) }}>
          <b>29 nov.</b> Rechazo, 38 a 15
        </span>
        <div className="gc-tl-eje-linea">
          <span className="gc-tl-eje-futuro" style={{ left: pct(90), right: 0 }} />
          {MESES.map((m) => (
            <span key={m.d} className="gc-tl-eje-mes" style={{ left: pct(m.d) }}>
              <i>{m.t}</i>
            </span>
          ))}
          {MARCAS.map((d) => (
            <span key={d} className="gc-tl-eje-punto" style={{ left: pct(d) }} />
          ))}
          <span className="gc-tl-eje-punto is-hito" style={{ left: pct(80) }} />
          <span className="gc-tl-eje-punto is-hito" style={{ left: pct(89) }} />
          <span className="gc-tl-eje-punto is-hito is-futuro" style={{ left: pct(122) }} />
        </div>
        {TRAMOS.map((t) => (
          <span key={t.t} className="gc-tl-eje-tramo" style={{ left: pct(t.desde), width: pct(t.hasta - t.desde) }}>
            <i>{t.t}</i>
          </span>
        ))}
        <span className="gc-tl-eje-hito gc-tl-eje-hito--abajo gc-tl-eje-hito--izq" style={{ left: pct(122) }}>
          <b>1 ene. 2027</b> Empieza el año sin ley
        </span>
      </div>
    </div>
  );
}

export function CalendarioPresupuesto2027() {
  return (
    <figure className="gc-fig gc-fig-tl" aria-labelledby="fig-calendario-presupuesto-2027">
      <FigHead
        id="fig-calendario-presupuesto-2027"
        n={1}
        kicker="El calendario"
        title="Del proyecto al rechazo, y lo que viene"
        lead="El trámite del presupuesto tiene fechas fijadas por la Constitución y el Reglamento de la Asamblea. Los nodos en burdeos son los tres hitos: la opinión de la Sala, el rechazo del 29 de noviembre y el inicio del año económico 2027. Lo punteado todavía no ha ocurrido."
      />
      <EjePresupuesto />
      <div className="gc-tl">
        {ETAPAS.map((e) => (
          <section key={e.titulo} className={`gc-tl-etapa${e.pasos.every((p) => p.futuro) ? " gc-tl-etapa--futuro" : ""}`} aria-label={e.titulo}>
            <div className="gc-tl-etapa-tit">
              <span>{e.titulo}</span>
              <span className="gc-tl-etapa-rango">{e.rango}</span>
            </div>
            <div className="gc-tl-pasos" role="list">
              {e.pasos.map((p) => (
                <div
                  role="listitem"
                  key={p.dia + p.mes + p.quien}
                  className={`gc-tl-paso${p.hito ? " is-hito" : ""}${p.futuro ? " is-futuro" : ""}`}
                >
                  <div className="gc-tl-fecha">
                    <span className="gc-tl-dia">{p.dia}</span>
                    <span className="gc-tl-mes">{p.mes}</span>
                  </div>
                  <span className="gc-tl-riel" aria-hidden="true">
                    <span className="gc-tl-nodo" />
                  </span>
                  <div className="gc-tl-cuerpo">
                    <div className="gc-tl-quien">
                      {p.quien}
                      {p.etiqueta && <span className="gc-tl-tag">{p.etiqueta}</span>}
                    </div>
                    <div className="gc-tl-que">{p.que}</div>
                    {p.norma && <div className="gc-tl-norma">{p.norma}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <FigSource>
        Constitución Política, arts. 176, 178 y 180; Reglamento de la Asamblea Legislativa, arts. 146, 204 y 205; Ley de la Jurisdicción Constitucional, arts. 96, 98, 100 y 101; trámite del expediente 25.754 en el SIL, consultado el 30 de noviembre de 2026; votos 2026-045630 (expediente 26-039748-0007-CO) y 2026-045631 (expediente 26-040155-0007-CO) del 20 de noviembre, leídos en Nexus; la votación del 29 de noviembre, según la prensa, porque el SIL no la registraba al cierre.
      </FigSource>
    </figure>
  );
}

/* ── Figura 2. Qué obliga y qué no de la opinión de la Sala ───────────── */

const ALCANCE: { caso: string; ejemplo: string; efecto: string }[] = [
  {
    caso: "Vicio en el trámite",
    ejemplo: "Que se omitiera la consulta obligatoria a la Corte del artículo 167 de la Constitución, o que se introdujeran normas atípicas por el trámite del presupuesto del artículo 177. Así lo resolvió la Sala el 20 de noviembre sobre las normas 9 a 12 del presupuesto 2027.",
    efecto: "Vincula a la Asamblea. Si llega antes de la votación final, el vicio debe corregirse en el trámite.",
  },
  {
    caso: "Vicio de fondo",
    ejemplo: "Que el contenido de una norma choque con una regla constitucional de fondo. En las consultas del presupuesto 2027 la Sala no examinó esos reproches, porque los vicios de procedimiento bastaban.",
    efecto: "No vincula. La Asamblea decide si enmienda el texto; la opinión no impide votarlo.",
  },
  {
    caso: "Opinión que llega con la ley ya vigente",
    ejemplo: "Lo ocurrido con los presupuestos de 2015 y de 2025, resueltos por la Sala en enero.",
    efecto: "No afecta la vigencia de la ley. Lo que se objete puede llevarse después a una acción de inconstitucionalidad.",
  },
];

export function AlcanceOpinionSala() {
  return (
    <figure className="gc-fig gc-fig-tabla gc-fig-tabla--apilada" aria-labelledby="fig-alcance-opinion-sala">
      <FigHead
        id="fig-alcance-opinion-sala"
        n={2}
        kicker="El efecto de la opinión"
        title="Lo que la Sala diga obliga a la Asamblea solo en lo que toca al procedimiento"
      />
      <div className="gc-comparativa">
        <div className="gc-table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Lo que la Sala encuentre</th>
                <th scope="col">Ejemplo en esta discusión</th>
                <th scope="col">Efecto</th>
              </tr>
            </thead>
            <tbody>
              {ALCANCE.map((a) => (
                <tr key={a.caso}>
                  <td className="gc-recurso">{a.caso}</td>
                  <td data-label="Ejemplo en esta discusión">{a.ejemplo}</td>
                  <td data-label="Efecto">{a.efecto}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <FigSource>
        Ley de la Jurisdicción Constitucional, arts. 98, 100 y 101; Sala Constitucional, votos 2015-001240, 2024-001729 y 2025-000380.
      </FigSource>
    </figure>
  );
}
