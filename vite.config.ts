import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tailwind v4 se configura desde CSS; este plugin lo integra con Vite.
export default defineConfig({ plugins: [react(), tailwindcss()] })

