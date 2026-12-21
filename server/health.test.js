import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { HEALTH_BODY, healthMiddleware } from './health.js'

const withServer = async (basePath, fn) => {
  const middleware = healthMiddleware(basePath)
  const server = createServer((req, res) =>
    middleware(req, res, () => {
      res.statusCode = 404
      res.end('not found')
    }),
  )
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  try {
    await fn(`http://127.0.0.1:${server.address().port}`)
  } finally {
    await new Promise((resolve) => server.close(resolve))
  }
}

test('GET /health returns 200 with {"status":"ok"} as JSON', () =>
  withServer('/', async (url) => {
    const res = await fetch(`${url}/health`)
    assert.equal(res.status, 200)
    assert.match(res.headers.get('content-type'), /^application\/json/)
    assert.deepEqual(await res.json(), { status: 'ok' })
    assert.deepEqual(HEALTH_BODY, { status: 'ok' })
  }))

test('GET /health ignores the query string', () =>
  withServer('/', async (url) => {
    const res = await fetch(`${url}/health?x=1`)
    assert.equal(res.status, 200)
    assert.deepEqual(await res.json(), { status: 'ok' })
  }))

test('HEAD /health returns the headers and no body', () =>
  withServer('/', async (url) => {
    const res = await fetch(`${url}/health`, { method: 'HEAD' })
    assert.equal(res.status, 200)
    assert.match(res.headers.get('content-type'), /^application\/json/)
    assert.equal(await res.text(), '')
  }))

test('POST /health returns 405 with Allow: GET, HEAD', () =>
  withServer('/', async (url) => {
    const res = await fetch(`${url}/health`, { method: 'POST' })
    assert.equal(res.status, 405)
    assert.equal(res.headers.get('allow'), 'GET, HEAD')
  }))

test('other paths fall through to the next handler', () =>
  withServer('/', async (url) => {
    assert.equal((await fetch(`${url}/`)).status, 404)
    assert.equal((await fetch(`${url}/healthz`)).status, 404)
  }))

test('answers on <base>health when the app is served from a sub-path', () =>
  withServer('/factory-demo/pr-1/', async (url) => {
    const res = await fetch(`${url}/factory-demo/pr-1/health`)
    assert.equal(res.status, 200)
    assert.deepEqual(await res.json(), { status: 'ok' })
    assert.equal((await fetch(`${url}/health`)).status, 404)
  }))
