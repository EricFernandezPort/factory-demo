export const HEALTH_BODY = { status: 'ok' }

const PAYLOAD = JSON.stringify(HEALTH_BODY)

const normalizeBase = (basePath = '/') => {
  const path = basePath.startsWith('/') ? basePath : `/${basePath}`
  return path.endsWith('/') ? path : `${path}/`
}

// Connect-style middleware answering GET/HEAD <basePath>health; other methods get 405.
export const healthMiddleware = (basePath = '/') => {
  const route = `${normalizeBase(basePath)}health`
  return (req, res, next) => {
    const { pathname } = new URL(req.originalUrl ?? req.url, 'http://localhost')
    if (pathname !== route) return next()

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.statusCode = 405
      res.setHeader('Allow', 'GET, HEAD')
      res.end()
      return
    }
    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Content-Length', Buffer.byteLength(PAYLOAD))
    res.setHeader('Cache-Control', 'no-store')
    res.end(req.method === 'HEAD' ? undefined : PAYLOAD)
  }
}

// Serves /health from `vite` and `vite preview`, and emits health.json for static hosts.
export const healthPlugin = () => {
  let base = '/'
  return {
    name: 'port-shop-health',
    configResolved(config) {
      base = config.base
    },
    configureServer(server) {
      server.middlewares.use(healthMiddleware(base))
    },
    configurePreviewServer(server) {
      server.middlewares.use(healthMiddleware(base))
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'health.json', source: PAYLOAD })
    },
  }
}
