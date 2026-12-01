# M5 · Entender Acceso BA
Guía de repaso del código real. El enunciado permite una cara A4 manuscrita con nombre, no una copia impresa. Una explicación ofrecida no prueba comprensión.

## Recorrido y archivos
- index.html contiene root y carga main.tsx.
- main.tsx monta App, StrictMode e index.css.
- vite.config.ts conecta React y el plugin @tailwindcss/vite.
- index.css importa Tailwind, define @theme, la variante dark y las bases accesibles.
- App compone secciones y contiene el único useState: oscuro.
- Cabecera recibe oscuro y onCambiarTema; llama a la función al pulsar el botón.
- Hero une presentación y PanelAccesos. El panel tiene tres registros estáticos de ejemplo.
- Beneficios y Proceso convierten arrays en tarjetas/pasos con map y key estable.
- Preguntas usa details/summary nativos, sin estado React para cada pregunta.
- Cierre contiene CTA por ancla y footer. Icono centraliza SVG locales.

## Tailwind y sistema de diseño
Tailwind genera CSS a partir de clases de utilidad presentes en los archivos. No se usa CDN ni tailwind.config.js.
@import "tailwindcss" carga el framework.
@theme define tokens que generan utilidades:
- --color-brand → bg-brand, text-brand, border-brand.
- --color-brand-deep y --color-brand-light: acentos legibles para claro/oscuro.
- --radius-panel → rounded-panel.
- --text-hero-sm / --text-hero-lg: tamaños y alturas del título.
- --animate-entrada → animate-entrada.
p/px/py = espaciado interior; gap = separación; max-w-7xl y mx-auto limitan y centran.
El espaciado sigue la escala compartida de Tailwind; los tokens propios definen identidad, tamaños, sombra y radios.

## Responsive
Mobile-first: clases sin prefijo son la base para móvil; los prefijos aplican desde un mínimo.
sm = 640 px, md = 768 px, lg = 1024 px (valores predeterminados conservados).
Hero: grid-cols-1 lg:grid-cols-2. Beneficios: grid-cols-1 md:grid-cols-3.
Botones: flex-col sm:flex-row. Navegación móvil visible debajo de md; escritorio desde md.
360: una columna; 768: hero aún en una, tarjetas en tres; 1280: hero en dos.
Flex resuelve alineación en un eje (cabecera/botones); Grid organiza filas y columnas (hero/tarjetas).
No se coloca el contenido con posiciones absolutas; el único fixed es el enlace accesible al recibir foco.

## Tema oscuro
leerTemaInicial busca preferencia en localStorage; si no existe usa prefers-color-scheme.
setOscuro(actual => !actual) alterna el booleano.
useEffect [oscuro] sincroniza classList.toggle('dark', oscuro) en html y guarda la preferencia.
@custom-variant dark (&:where(.dark, .dark *)) vincula dark: con esa clase.
Ejemplo: bg-white dark:bg-night-panel; text-ink dark:text-white.
El botón conserva etiqueta Modo oscuro y aria-pressed comunica su estado.
Si localStorage falla, el tema sigue funcionando durante la visita. No se sincronizan cambios posteriores del tema del sistema.

## Bonus y accesibilidad
@keyframes entrada anima opacity y translateY; @theme registra --animate-entrada.
Hero usa motion-safe:animate-entrada y motion-reduce:animate-none.
prefers-reduced-motion desactiva también el scroll suave; la animación no oculta permanentemente contenido.
Focus visible en ambos temas, enlace Saltar al contenido, landmarks/títulos, textos de estado y FAQ de teclado.
El logo conserva fondo blanco para que su huella negra siga siendo legible en oscuro.

## Dos decisiones de Autopsia
1. Clase dark y preferencia guardada frente a usar solo el tema del sistema: permite elección persistente, a cambio de un estado y un efecto.
2. Grid para hero/tarjetas y Flex para filas, frente a una sola herramienta o posicionamiento absoluto: el contenido fluye sin depender de coordenadas, con cambios de columnas claros.
Datos ilustrativos locales frente a API: M5 evalúa maquetación y no necesita red para el panel. No afirmar que está integrado con lectores.
Codex implementó M5 a petición del alumno. Declarar autoría y verificaciones reales.

## Ensayo
1. Explica qué cambia en 360, 768 y 1280 px.
2. Explica dos tokens y dónde se usan.
3. Sigue el clic del botón de tema hasta las clases dark:.
4. Justifica un flex y un grid.
5. Explica la animación y cómo respetas reducir movimiento.

