import logo from '../assets/biometria-aplicada.png'
function Cabecera() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-12">
        <a href="#inicio" aria-label="Acceso BA, inicio"><img src={logo} alt="Biometría Aplicada" width="800" height="452" className="h-auto w-28 sm:w-32" /></a>
        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-5 text-sm font-semibold text-ink-muted">
          <a className="hover:text-brand-deep" href="#soluciones">Soluciones</a>
          <a className="hover:text-brand-deep" href="#como-funciona">Cómo funciona</a>
          <a className="rounded-full bg-ink px-5 py-3 text-white hover:bg-brand-deep" href="#demo">Explorar demo</a>
        </nav>
      </div>
    </header>
  )
}
export default Cabecera

