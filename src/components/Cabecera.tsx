import logo from '../assets/biometria-aplicada.png'
import Icono from './Icono'

type CabeceraProps = { oscuro: boolean; onCambiarTema: () => void }

function Cabecera({ oscuro, onCambiarTema }: CabeceraProps) {
  return (
    <header className="border-b border-line bg-white dark:border-night-line dark:bg-night-panel">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        <a href="#inicio" aria-label="Acceso BA, inicio" className="shrink-0 rounded-lg bg-white px-2 py-1"><img src={logo} alt="Biometría Aplicada" width="800" height="452" className="h-auto w-24 sm:w-28" /></a>
        <div className="flex items-center gap-3 sm:gap-6">
          <nav aria-label="Navegación principal" className="hidden items-center gap-6 text-sm font-semibold text-ink-muted dark:text-slate-300 md:flex">
            <a className="hover:text-brand-deep dark:hover:text-brand-light" href="#soluciones">Soluciones</a>
            <a className="hover:text-brand-deep dark:hover:text-brand-light" href="#como-funciona">Cómo funciona</a>
            <a className="hover:text-brand-deep dark:hover:text-brand-light" href="#preguntas">Preguntas</a>
          </nav>
          <button type="button" onClick={onCambiarTema} aria-pressed={oscuro} aria-label="Modo oscuro" title={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-ink transition-colors hover:bg-brand-soft dark:border-night-line dark:text-slate-200 dark:hover:bg-white/10 motion-reduce:transition-none">
            <Icono nombre={oscuro ? 'sol' : 'luna'} className="size-5" />
          </button>
          <a className="inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep dark:bg-brand dark:text-ink dark:hover:bg-orange-400 sm:px-5" href="#demo">Ver demo</a>
        </div>
      </div>
      <nav aria-label="Secciones de la página" className="flex justify-center gap-6 border-t border-line px-5 py-3 text-sm font-semibold text-ink-muted dark:border-night-line dark:text-slate-300 md:hidden">
        <a href="#soluciones" className="hover:text-brand-deep dark:hover:text-brand-light">Soluciones</a>
        <a href="#como-funciona" className="hover:text-brand-deep dark:hover:text-brand-light">Cómo funciona</a>
        <a href="#preguntas" className="hover:text-brand-deep dark:hover:text-brand-light">Preguntas</a>
      </nav>
    </header>
  )
}
export default Cabecera

