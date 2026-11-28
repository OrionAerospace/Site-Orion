import { env } from 'node:process'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

const repositoryName = env.GITHUB_REPOSITORY?.split('/')[1]
const isGitHubPagesBuild = env.GITHUB_ACTIONS === 'true'
const configuredBasePath = env.VITE_BASE_PATH
const fallbackBasePath = isGitHubPagesBuild && repositoryName ? `/${repositoryName}` : ''
const basePath = configuredBasePath ?? fallbackBasePath
const base = basePath ? `${basePath.replace(/\/+$/, '')}/` : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
