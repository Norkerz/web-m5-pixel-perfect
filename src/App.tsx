import { useEffect, useState } from 'react'
import Cabecera from './components/Cabecera'
import Hero from './components/Hero'
import Beneficios from './components/Beneficios'
import Proceso from './components/Proceso'
import Preguntas from './components/Preguntas'
import Cierre from './components/Cierre'

// La preferencia guardada manda; si no existe, seguimos el tema del sistema.
function leerTemaInicial() {
  try {
    const guardado = localStorage.getItem('acceso-ba-tema')
    if (guardado === 'oscuro') return true
    if (guardado === 'claro') return false
  } catch {
    // Con almacenamiento bloqueado el botón sigue funcionando durante la visita.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function App() {
  const [oscuro, setOscuro] = useState(leerTemaInicial)
  // Sincroniza el estado React con la clase que activa dark: y su persistencia.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro)
    try {
      localStorage.setItem('acceso-ba-tema', oscuro ? 'oscuro' : 'claro')
    } catch { /* La persistencia es opcional, el tema visual no depende de ella. */ }
  }, [oscuro])

  return (
    <div className="min-h-screen bg-canvas text-ink transition-colors duration-200 dark:bg-night dark:text-white motion-reduce:transition-none">
      <a href="#contenido" className="sr-only z-50 rounded-lg bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Saltar al contenido</a>
      <Cabecera oscuro={oscuro} onCambiarTema={() => setOscuro((actual) => !actual)} />
      <main id="contenido"><Hero /><Beneficios /><Proceso /><Preguntas /></main>
      <Cierre />
    </div>
  )
}
export default App

