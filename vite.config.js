import react from '@vitejs/plugin-react'
import process from 'node:process'
import { defineConfig } from 'vite'

const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = process.env.GITHUB_ACTIONS === 'true' && repo ? `/${repo}/` : '/'

export default defineConfig({
  base,
  plugins: [react()],
})
