import Icono from './Icono'
function Cierre() {
  return (
    <>
      <section aria-labelledby="titulo-cierre" className="bg-brand px-5 py-12 text-ink sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><h2 id="titulo-cierre" className="text-3xl font-bold tracking-tight sm:text-4xl">Abre la puerta a otra forma<br className="hidden sm:block" /> de ver tus accesos.</h2><p className="mt-4 max-w-lg text-base leading-relaxed">Explora la vista de ejemplo y descubre el concepto de Acceso BA.</p></div><a href="#demo" className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-night">Volver a la demo</a></div>
      </section>
      <footer className="border-t border-line dark:border-night-line bg-white dark:bg-night-panel">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center lg:px-12">
          <a href="#inicio" className="flex items-center gap-2 text-lg font-bold text-ink dark:text-white"><Icono nombre="huella" className="size-7 text-brand-deep dark:text-brand-light" />Acceso BA.</a>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted dark:text-slate-300">Prototipo académico · M5 Pixel Perfect.<br />Inspirado en Biometría Aplicada. No es un servicio oficial.</p>
          <a href="#preguntas" className="text-sm font-semibold text-ink-muted dark:text-slate-300 underline decoration-line underline-offset-4 hover:text-brand-deep dark:text-brand-light">Preguntas frecuentes</a>
        </div>
      </footer>
    </>
  )
}
export default Cierre


