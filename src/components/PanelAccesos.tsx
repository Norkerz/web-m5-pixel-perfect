// Vista de ejemplo estática. Los registros no vienen de una API.
import Icono from './Icono'
const registros = [
  { nombre: 'Camila R.', iniciales: 'CR', lugar: 'Acceso principal', hora: '08:42', permitido: true },
  { nombre: 'Diego M.', iniciales: 'DM', lugar: 'Edificio norte', hora: '08:40', permitido: true },
  { nombre: 'Visita de ejemplo', iniciales: 'VE', lugar: 'Zona restringida', hora: '08:38', permitido: false },
]
function PanelAccesos() {
  return (
    <figure id="demo" className="min-w-0 scroll-mt-8 rounded-panel border border-white/10 bg-night p-4 text-white shadow-product sm:p-6" aria-labelledby="titulo-panel">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-brand text-ink"><Icono nombre="huella" /></span><div><p id="titulo-panel" className="font-bold tracking-tight">Acceso BA<span className="text-brand">.</span></p><p className="text-xs text-slate-400">Vista de la plataforma</p></div></div>
        <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300">Datos de ejemplo</span>
      </figcaption>
      <div className="flex items-center justify-between gap-4 py-6"><div><p className="text-xs text-slate-400">SEDE CENTRO</p><h3 className="mt-1 text-xl font-semibold">Todo en su lugar.</h3></div><Icono nombre="escudo" className="size-8 text-brand" /></div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-slate-300">Accesos de ejemplo</p><p className="mt-2 text-4xl font-semibold tracking-tight">03</p><p className="mt-2 text-xs text-slate-400">Últimos movimientos</p></div>
        <div className="rounded-xl border border-brand/30 bg-brand/10 p-4"><p className="text-xs text-orange-200">Puntos de acceso</p><div className="mt-2 flex items-center gap-2 text-4xl font-semibold tracking-tight">02<Icono nombre="puerta" className="size-6 text-brand" /></div><p className="mt-2 text-xs text-orange-200">Vista ilustrativa</p></div>
      </div>
      <div className="mt-6 flex items-center justify-between"><p className="text-sm font-semibold">Actividad reciente</p><span className="text-xs text-slate-400">Hoy · demo</span></div>
      <ul className="mt-3 divide-y divide-white/10">
        {registros.map((registro) => <li key={registro.hora} className="flex items-center gap-3 py-3.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-medium text-slate-200">{registro.iniciales}</span>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{registro.nombre}</p><p className="text-xs text-slate-400">{registro.lugar}</p></div>
          <div className="shrink-0 text-right"><p className={registro.permitido ? 'text-xs text-emerald-300' : 'text-xs text-orange-300'}>{registro.permitido ? 'Permitido' : 'Denegado'}</p><p className="mt-1 text-xs text-slate-400">{registro.hora}</p></div>
        </li>)}
      </ul>
      <p className="mt-3 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">Demostración visual. Sin conexión con lectores ni datos personales reales.</p>
    </figure>
  )
}
export default PanelAccesos

