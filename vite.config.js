import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/unlucky/', // <--- ¡ESTA LÍNEA ES CRUCIAL! (Si tu repo se llama diferente, cámbialo aquí)
})