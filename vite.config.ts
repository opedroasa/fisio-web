import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// No GitHub Pages o site fica em opedroasa.github.io/fisio-web/, não na raiz do domínio.
// Sem esse base, os caminhos dos JS/CSS/imagens quebram e a página abre em branco.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/fisio-web/' : '/',
}))
