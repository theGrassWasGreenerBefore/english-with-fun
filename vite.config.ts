import react from '@vitejs/plugin-react'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

const BASE = '/english-with-fun/'
const BASE_WITHOUT_TRAILING_SLASH = BASE.slice(0, -1)

// React Router drops the trailing slash when it builds a link to the base root
// (`to="/"` becomes `/english-with-fun`), and the browser keeps that URL on
// refresh. Vite only serves the app under the base with the trailing slash and
// answers with a base-mismatch hint otherwise, so redirect the slash-less base
// to the canonical URL instead of showing that hint.
function redirectBaseWithoutTrailingSlash(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
): void {
  const url = req.url ?? ''
  const queryIndex = url.indexOf('?')
  const pathname = queryIndex === -1 ? url : url.slice(0, queryIndex)
  if (pathname !== BASE_WITHOUT_TRAILING_SLASH) {
    next()
    return
  }
  const search = queryIndex === -1 ? '' : url.slice(queryIndex)
  res.statusCode = 302
  res.setHeader('Location', `${BASE}${search}`)
  res.end()
}

function trailingSlashRedirect(): Plugin {
  return {
    name: 'base-trailing-slash-redirect',
    configureServer(server) {
      server.middlewares.use(redirectBaseWithoutTrailingSlash)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirectBaseWithoutTrailingSlash)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), trailingSlashRedirect()],
  base: BASE,
  publicDir: 'public',
  // Vite's default "localhost" can resolve to ::1 only, which the in-app
  // browser cannot reach (it connects over IPv4). Binding to 127.0.0.1 keeps
  // every local client able to open the dev and preview servers.
  server: {
    host: '127.0.0.1',
  },
  preview: {
    host: '127.0.0.1',
  },
})
