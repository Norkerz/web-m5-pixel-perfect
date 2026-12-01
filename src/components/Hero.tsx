import Icono from './Icono'
import PanelAccesos from './PanelAccesos'
function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo-principal" className="mx-auto grid max-w-7xl grid-cols-1 motion-safe:animate-entrada motion-reduce:animate-none items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-24 lg:pt-20">
      <div className="min-w-0">
        <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-deep dark:text-brand-light"><span className="h-px w-8 bg-brand" />Tecnología que abre posibilidades</p>
        <h1 id="titulo-principal" className="max-w-xl text-hero-sm font-bold tracking-tighter text-ink dark:text-white sm:text-hero-lg">Cada acceso.<br />Cada persona.<br /><span className="text-brand-deep dark:text-brand-light">Bajo control.</span></h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted dark:text-slate-300">Una propuesta para conectar accesos, asistencia y personas. Menos tareas dispersas, más claridad para tu empresa.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#demo" className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-7 py-3.5 font-bold text-ink transition-colors hover:bg-orange-400">Explorar la plataforma</a>
          <a href="#soluciones" className="inline-flex min-h-12 items-center justify-center rounded-full border border-line dark:border-night-line px-7 py-3.5 font-semibold text-ink dark:text-white transition-colors hover:border-brand">Conocer soluciones</a>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-line dark:border-night-line pt-6 text-sm text-ink-muted dark:text-slate-300">
          <span className="flex items-center gap-2"><Icono nombre="check" className="size-4 text-brand-deep dark:text-brand-light" />Acceso y asistencia</span>
          <span className="flex items-center gap-2"><Icono nombre="check" className="size-4 text-brand-deep dark:text-brand-light" />Un entorno conectado</span>
        </div>
      </div>
      <PanelAccesos />
    </section>
  )
}
export default Hero


