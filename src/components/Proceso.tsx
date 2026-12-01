const pasos = [
  { titulo: 'Identifica', texto: 'El punto de acceso y la persona son el inicio de cada registro.' },
  { titulo: 'Conecta', texto: 'Cada movimiento forma parte de una vista común, con su estado y ubicación.' },
  { titulo: 'Comprende', texto: 'Consulta el contexto y reconoce qué situaciones necesitan atención.' },
]
function Proceso() {
  return (
    <section id="como-funciona" aria-labelledby="titulo-proceso" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="rounded-panel bg-night px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-widest text-orange-300">DE LA ENTRADA A LA INFORMACIÓN</p><h2 id="titulo-proceso" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Un recorrido más simple.</h2></div><p className="max-w-sm text-base leading-relaxed text-slate-300">Así imaginamos una experiencia de acceso clara de principio a fin.</p></div>
        <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {pasos.map((paso, indice) => <li key={paso.titulo} className="border-t border-white/20 pt-6">
            <span className="text-sm font-bold text-orange-300">PASO {indice + 1}</span><h3 className="mt-4 text-xl font-semibold">{paso.titulo}</h3><p className="mt-3 text-base leading-relaxed text-slate-300">{paso.texto}</p>
          </li>)}
        </ol>
      </div>
    </section>
  )
}
export default Proceso

