import {defineConfig} from 'vite'
import react, {reactCompilerPreset} from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig(({command}) => {
  return {
    base: './',
    plugins: [
      react(),
      babel({presets: [reactCompilerPreset()]}),
    ],
    build: {
      outDir: 'dist',
    },
    ...(command === 'serve' && {
      server: {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Private-Network': 'true'
        }
      }
    }),
  }
})
