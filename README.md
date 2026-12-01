# Acceso BA · M5 Pixel Perfect

Landing de un producto conceptual de control de accesos, inspirada en Biometría Aplicada. Proyecto académico de **Programación Web I: Cliente, U-tad**.

La página comunica una propuesta mediante presentación, panel ilustrativo, beneficios, recorrido de uso, FAQ y cierre. No es el sitio oficial ni ofrece un servicio real. Los registros del panel son ejemplos locales, sin API ni datos personales reales.

## Arranque

Recomendado: Node.js 24 y npm.

```bash
npm ci
npm run dev
```

Abrir la URL que imprime Vite. Comprobaciones:

```bash
npm run lint
npm run check:contrast
npm run build
npm run preview
```

Tailwind CSS v4 está instalado mediante npm e integrado con `@tailwindcss/vite`. No hay CDN, dependencias de imágenes externas ni `tailwind.config.js`. Las versiones concretas están fijadas en package-lock.json.

## Sistema de diseño CSS-first

`src/index.css` contiene `@import "tailwindcss"`, `@theme`, una variante oscura personalizada y reglas base pequeñas.
El estilo de los componentes se escribe principalmente con utilidades de Tailwind.

| Token | Utilidades / propósito |
| --- | --- |
| `--color-brand` | `bg-brand`, identidad naranja y CTA con texto oscuro. |
| `--color-brand-deep` | Acento legible sobre fondos claros. |
| `--color-brand-light` | Acento claro sobre fondos oscuros. |
| `--color-ink`, `--color-ink-muted` | Jerarquía de texto en claro. |
| `--color-canvas`, `--color-line` | Fondo y separación en claro. |
| `--color-night`, `--color-night-panel`, `--color-night-line` | Superficies y bordes de modo oscuro. |
| `--font-sans` | Tipografía local del sistema, sin descarga externa. |
| `--radius-panel`, `--shadow-product` | Radio compartido y sombra del panel ilustrativo. |
| `--text-hero-sm`, `--text-hero-lg` | Escala tipográfica y altura de línea de presentación. |
| `--animate-entrada` | Genera la utilidad de animación del bonus. |

El espaciado usa consistentemente la escala de Tailwind: px-5/sm:px-8/lg:px-12 en contenedores, py-16/sm:py-20 en secciones y gap para separación. max-w-7xl y mx-auto mantienen la alineación.

## Responsive, Flex y Grid

La base sin prefijos es móvil. Se conservan los breakpoints predeterminados:
- sm: 640 px, para ampliar espaciado, tipografía y alinear botones.
- md: 768 px, para navegación de escritorio y tres tarjetas/pasos.
- lg: 1024 px, para presentar texto y panel en dos columnas.

| Zona | Decisión |
| --- | --- |
| Hero | `grid-cols-1 lg:grid-cols-2`: texto y panel apilados hasta disponer de ancho. |
| Beneficios / proceso | `grid-cols-1 md:grid-cols-3`: grupos de contenido con columnas alineadas. |
| FAQ | Una columna en móvil, introducción y preguntas en dos desde md. |
| Cabecera / botones / registros | Flex: alinear y distribuir contenido en un eje. |
| Navegación móvil | Fila visible debajo de md, sin introducir un menú JavaScript innecesario. |

No se usa posicionamiento absoluto para distribuir el contenido. El enlace accesible Saltar al contenido se vuelve fijo solo al recibir foco.

## Modo oscuro y estado

El único useState de la aplicación es `oscuro`, en App.
`leerTemaInicial` consulta localStorage; sin preferencia usa `prefers-color-scheme`.
El botón de Cabecera recibe el estado y un callback por props. Al pulsarlo invierte el booleano.
Un `useEffect([oscuro])` sincroniza la clase `dark` de html y guarda la elección.
`@custom-variant dark (&:where(.dark, .dark *))` conecta esa clase con variantes como `dark:bg-night-panel`.
El estado se comunica con `aria-pressed`. El logo conserva una superficie blanca para mantener su huella negra legible.
Si falla el almacenamiento, el tema puede cambiar durante la visita pero no persistir. Los cambios posteriores del tema del sistema no se sincronizan automáticamente; se toma su valor inicial cuando no hay elección guardada.

## Bonus: animación de entrada

Dentro de `@theme`, `--animate-entrada` registra `@keyframes entrada`: opacity y translateY durante 650 ms.
Hero usa `motion-safe:animate-entrada` y `motion-reduce:animate-none`.
La preferencia `prefers-reduced-motion` también desactiva el scroll suave. No se depende de la animación para acceder al contenido.

## Accesibilidad y funcionalidad

- Idioma es, un h1 y secciones con títulos asociados.
- Enlace Saltar al contenido, landmarks, focos visibles en ambos temas.
- Botón de tema con etiqueta estable y estado aria-pressed.
- FAQ con details/summary nativos, operables con teclado, sin recrear ese comportamiento.
- Estados Permitido/Denegado del ejemplo expresados con texto además de color.
- CTA y navegación son anclas reales a secciones existentes; no hay botones que simulen un envío.
- Texto principal desde 16 px; tamaños menores reservados a etiquetas y metadatos.
- El panel, nombres y movimientos son explícitamente ilustrativos.

## Estructura

| Archivo | Responsabilidad |
| --- | --- |
| `src/main.tsx` | Monta React, StrictMode y CSS global. |
| `src/App.tsx` | Compone la página y coordina el tema. |
| `src/index.css` | Tailwind, tokens, oscuro, animación y accesibilidad base. |
| `src/components/Cabecera.tsx` | Identidad, navegación y botón de tema. |
| `src/components/Hero.tsx` | Presentación, CTA y composición del panel. |
| `src/components/PanelAccesos.tsx` | Datos de ejemplo locales y su presentación. |
| `src/components/Beneficios.tsx` | Tres beneficios representados con map. |
| `src/components/Proceso.tsx` | Tres pasos explicados con una lista ordenada. |
| `src/components/Preguntas.tsx` | FAQ nativa. |
| `src/components/Cierre.tsx` | CTA final y footer. |
| `src/components/Icono.tsx` | SVG locales decorativos compartidos. |
| `scripts/comprobar-contraste.mjs` | Comprueba 11 pares principales frente a 4.5:1. |

## Verificación realizada

- TypeScript/Vite compilan y ESLint pasa.
- Comprobación numérica de 11 pares de color: todos superan 4.5:1; no equivale a una auditoría exhaustiva de todas las combinaciones posibles.
- Revisión visual en Chrome con emulación responsive a **360, 768 y 1280 px**, alternando claro y oscuro.
- Se observó el apilado/reorganización del contenido sin desbordamiento horizontal visible en las vistas revisadas.
- Navegación a FAQ por ancla, apertura con ratón y cierre con Enter comprobados.
- Cambio de tema y persistencia tras recargar comprobados.
- Se detectó y corrigió un título sin variante oscura y un favicon ausente; la revisión final mostró el título legible y la consola sin esos errores.
- Las pruebas son de escritorio con emulación; no se ha probado en teléfonos físicos ni todos los lectores de pantalla.
- La preferencia de reducir movimiento está cubierta por las variantes y CSS generados; no se cambió la preferencia del sistema para una prueba manual adicional.
- `node_modules`, `dist` y `build` están ignorados. Historia de cinco commits por etapas reales.

Para reproducir: abrir DevTools, activar dispositivo responsive, elegir cada ancho, recorrer la página, cambiar tema y recargar. Probar FAQ con Tab/Enter y revisar contraste/foco. El servidor de desarrollo se puede iniciar con `npm run dev -- --port 5175`.

## Uso de IA

Se utilizó **Codex (OpenAI)** para proponer, implementar y revisar esta misión. Prompts reales relevantes:

> «Tenemos ya la practica 5 que se entrega mañana, quiero que me hagas una propuesta de web que hacer, me digas que hay que hacer en la practica, y que la propuesta sea facil de defender sin embargo que logre sacar una nota mayor o igual a 90»

> «Ya me parece correcto, creame la carpeta del proyecto en entornos utad ya sabes donde exactamente realiza los 5 commits y hazlo todo, luego aprendemos como la defendemos»

El alumno eligió continuar con la propuesta Acceso BA y había proporcionado el logo para M4. Codex creó el proyecto M5 aislado, implementó componentes, Tailwind, tema, animación, comprobaciones y documentación, e hizo los cinco commits solicitados.
No se atribuye al alumno escritura manual de la implementación de M5. Se reutilizaron configuración base de React/TypeScript/ESLint y el logo del proyecto anterior; el código de M4 no fue modificado.
Lo generado se verificó con compilación, lint, comprobación de contraste y revisión en Chrome según la sección anterior.
No se garantiza una nota; queda que el alumno comprenda y defienda cada decisión. La publicación y entrega formal no se dan por hechas.

## Autopsia

1. **Tema con clase y preferencia guardada.** Se eligió una clase dark controlada por React, frente a depender exclusivamente del tema del sistema. Permite una elección explícita y persistente, manteniendo dark: en el CSS. El coste es un estado, un efecto y tolerar que localStorage pueda estar bloqueado. El panel de producto permanece oscuro como una superficie independiente también en el tema claro.

2. **Grid para bloques y Flex para filas.** Se eligió Grid en hero, beneficios y pasos, y Flex en cabecera, botones y filas del panel, frente a imponer una sola herramienta o usar posiciones absolutas. Facilita que el contenido fluya y cambie de columnas sin coordenadas rígidas. La contrapartida es justificar varios breakpoints; por eso el hero espera a lg y las tarjetas pasan a tres columnas desde md.

## Estudio y entrega

[DEFENSA.md](DEFENSA.md) contiene el mapa del código y conceptos para preparar la defensa con palabras propias.
El enunciado exige una cara A4 manuscrita con nombre, README con IA/Autopsia y la misma URL pública de GitHub en Arena y Blackboard.
Este repositorio es local hasta que se configure y publique un remoto; no contiene credenciales ni configura uno automáticamente.

