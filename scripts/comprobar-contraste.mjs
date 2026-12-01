// Contraste WCAG de pares usados en el diseño. No sustituye una auditoría completa.
function luminancia(hex) {
  const valores = hex.replace('#', '').match(/../g).map((parte) => {
    const canal = parseInt(parte, 16) / 255
    return canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4
  })
  return valores[0] * 0.2126 + valores[1] * 0.7152 + valores[2] * 0.0722
}
const pares = [
  ['Texto principal claro', '#171d28', '#f6f7fa'],
  ['Texto secundario claro', '#526074', '#ffffff'],
  ['Acento claro sobre fondo', '#b73700', '#f6f7fa'],
  ['Acento claro sobre tarjeta', '#b73700', '#fff0e8'],
  ['Botón naranja', '#171d28', '#ff5000'],
  ['Texto principal oscuro', '#ffffff', '#141c2b'],
  ['Texto secundario oscuro', '#cbd5e1', '#1b2535'],
  ['Acento oscuro', '#ff9a6d', '#141c2b'],
  ['Metadatos del panel', '#94a3b8', '#141c2b'],
  ['Estado permitido', '#6ee7b7', '#141c2b'],
  ['Estado denegado', '#fdba74', '#141c2b'],
]
let fallos = 0
for (const [nombre, texto, fondo] of pares) {
  const a = luminancia(texto), b = luminancia(fondo)
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  const pasa = ratio >= 4.5
  console.log(`${pasa ? 'OK' : 'FALLO'} · ${nombre}: ${ratio.toFixed(2)}:1`)
  if (!pasa) fallos++
}
if (fallos) process.exitCode = 1

