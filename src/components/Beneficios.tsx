import Icono from './Icono'
// El contenido es estático y propio del prototipo; no promete servicios reales.
const beneficios = [
  { icono: 'huella' as const, titulo: 'Accesos con contexto', texto: 'Personas, puntos de entrada y autorizaciones en una misma vista. Una propuesta para entender quién accede y dónde.' },
  { icono: 'reloj' as const, titulo: 'Asistencia sin perder el hilo', texto: 'Una visión de las marcaciones que ayuda a detectar qué merece atención, sin revisar registros dispersos.' },
  { icono: 'panel' as const, titulo: 'Información que se entiende', texto: 'Estados claros y una interfaz sencilla para que el equipo pueda centrarse en lo importante.' },
]
function Beneficios() {
  return (
    <section id="soluciones" aria-labelledby="titulo-soluciones" className="border-y border-line bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="text-xs font-bold uppercase tracking-widest text-brand-deep">UNA PROPUESTA, TRES CONEXIONES</p><h2 id="titulo-soluciones" className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">El control no debería<br />complicarte el día.</h2></div>
          <p className="max-w-sm text-base leading-relaxed text-ink-muted">Diseñamos esta experiencia alrededor de las personas que entran, trabajan y hacen que todo funcione.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {beneficios.map((beneficio) => <article key={beneficio.titulo} className="rounded-panel border border-line bg-canvas p-6 sm:p-8">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-deep"><Icono nombre={beneficio.icono} /></span>
            <h3 className="mt-7 text-xl font-bold tracking-tight text-ink">{beneficio.titulo}</h3>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{beneficio.texto}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}
export default Beneficios

