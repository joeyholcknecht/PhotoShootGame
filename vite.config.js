import react from '@vitejs/plugin-react'
import { defineConfig, transformWithOxc } from 'vite'


const allowJsxInJsFiles = {
  name: 'allow-jsx-in-js-files',
  enforce: 'pre',
  transform(code, id) {
    if (!/\/src\/.*\.js$/.test(id)) return null
    return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'automatic' } })
  },
}

export default defineConfig({
  base: './',
  plugins: [allowJsxInJsFiles, react()],
})