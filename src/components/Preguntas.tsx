const preguntas = [
  { titulo: '¿Qué es Acceso BA?', respuesta: 'Es una propuesta académica de landing para un producto de control de accesos. Está inspirada en el ámbito de Biometría Aplicada y muestra cómo podría comunicarse una plataforma de forma clara.' },
  { titulo: '¿El panel muestra información real?', respuesta: 'No. Los nombres, horarios y estados son ejemplos estáticos. No hay conexión con lectores, empresas ni bases de datos reales.' },
  { titulo: '¿Puedo probarla desde el teléfono?', respuesta: 'Sí. La página reorganiza su contenido para móvil, tableta y escritorio. También puedes cambiar el tema con el botón de la cabecera.' },
  { titulo: '¿Se guardan mis datos?', respuesta: 'No pedimos datos personales. Solo se recuerda tu preferencia de tema en este navegador, si su almacenamiento local está disponible.' },
]
function Preguntas() {
  return (
    <section id="preguntas" aria-labelledby="titulo-preguntas" className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 pb-16 sm:px-8 sm:pb-20 md:grid-cols-2 md:gap-16 lg:px-12">
      <div><p className="text-xs font-bold uppercase tracking-widest text-brand-deep dark:text-brand-light">ANTES DE SEGUIR</p><h2 id="titulo-preguntas" className="mt-4 text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-4xl">Las cosas claras.</h2><p className="mt-4 max-w-sm text-base leading-relaxed text-ink-muted dark:text-slate-300">Lo que necesitas saber sobre esta propuesta y su demostración.</p></div>
      <div className="divide-y divide-line dark:divide-night-line border-y border-line dark:border-night-line">
        {preguntas.map((pregunta) => <details key={pregunta.titulo} className="group py-5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink dark:text-white"><span>{pregunta.titulo}</span><span className="text-2xl font-normal text-brand-deep dark:text-brand-light group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true">+</span></summary>
          <p className="pb-2 pt-3 text-base leading-relaxed text-ink-muted dark:text-slate-300">{pregunta.respuesta}</p>
        </details>)}
      </div>
    </section>
  )
}
export default Preguntas


