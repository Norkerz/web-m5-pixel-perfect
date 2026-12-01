// Un único componente SVG para iconos locales: no necesita librerías ni red.
type NombreIcono = 'huella' | 'escudo' | 'reloj' | 'panel' | 'sol' | 'luna' | 'check' | 'puerta'
const trazos: Record<NombreIcono, string> = {
  huella: 'M12 3a8 8 0 0 0-8 8m16 0a8 8 0 0 0-5-7.4M8 11a4 4 0 0 1 8 0v3c0 3-1 5-2 7M12 8a3 3 0 0 0-3 3v3c0 3-1 5-2 6m5-9v4c0 2-.4 4-1 6M5 14c0 2-.5 3-1 4m15-5c0 2 0 4-1 6',
  escudo: 'M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3m-4 9 3 3 5-6',
  reloj: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m0 4v5l3 2',
  panel: 'M3 4h18v16H3V4m0 5h18M9 9v11',
  sol: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8m0-6v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  luna: 'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10',
  check: 'm5 12 4 4L19 6',
  puerta: 'M4 21h16M6 21V4l11-2v19M12 12h1',
}
function Icono({ nombre, className = 'size-6' }: { nombre: NombreIcono; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={trazos[nombre]} /></svg>
}
export default Icono

