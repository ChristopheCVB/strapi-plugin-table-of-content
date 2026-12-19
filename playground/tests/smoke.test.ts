import type { Core } from '@strapi/strapi'
import type { Config } from 'strapi-plugin-table-of-content/strapi-server'
import { randomBytes } from 'node:crypto'
import { once } from 'node:events'
import { mkdtemp, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { expect, it, vi } from 'vitest'

it('boots the playground with the local plugin, Page schema, and built admin', async () => {
  const appDir = path.resolve(import.meta.dirname, '..')
  const directory = await mkdtemp(path.join(tmpdir(), 'table-of-content-'))
  const environment = {
    NODE_ENV: 'production',
    STRAPI_TELEMETRY_DISABLED: 'true',
    DATABASE_FILENAME: path.join(directory, 'smoke.db'),
    HOST: '127.0.0.1',
    PORT: '0',
    APP_KEYS: `${randomBytes(32).toString('hex')},${randomBytes(32).toString('hex')}`,
    ...Object.fromEntries(
      ['ADMIN_JWT_SECRET', 'API_TOKEN_SALT', 'TRANSFER_TOKEN_SALT', 'ENCRYPTION_KEY']
        .map(key => [key, randomBytes(32).toString('hex')]),
    ),
  }
  for (const [key, value] of Object.entries(environment)) vi.stubEnv(key, value)

  let app: Core.Strapi | undefined
  try {
    const require = createRequire(path.join(appDir, 'package.json'))
    const requireFromPlugin = createRequire(require.resolve('strapi-plugin-table-of-content/package.json'))
    expect(requireFromPlugin.resolve('@strapi/strapi/admin')).toBe(require.resolve('@strapi/strapi/admin'))
    const { createStrapi }: typeof import('@strapi/strapi') = require('@strapi/strapi')
    app = createStrapi({ appDir, distDir: path.join(appDir, 'dist') })
    await app.load()

    const pageUid = 'api::page.page'
    const plugin = app.plugin('table-of-content')
    expect(plugin.config<Config['contentTypes']>('contentTypes')).toEqual([
      expect.objectContaining({ uid: pageUid }),
    ])
    const page = app.contentTypes[pageUid]
    expect(page.attributes.title.type).toBe('string')
    for (const field of ['content', 'extraContent']) {
      expect(page.attributes[field]).toMatchObject({
        type: 'dynamiczone',
        components: ['content.heading', 'content.paragraph'],
      })
    }

    const { httpServer } = app.server
    const listening = once(httpServer, 'listening')
    app.server.listen(0, '127.0.0.1')
    await listening
    const address = httpServer.address()
    if (!address || typeof address === 'string') throw new Error('Expected a TCP listener')
    const base = `http://127.0.0.1:${address.port}`
    expect((await fetch(`${base}/_health`, { signal: AbortSignal.timeout(10000) })).status).toBe(204)
    const admin = await fetch(`${base}/admin`, { signal: AbortSignal.timeout(10000) })
    expect(admin.status).toBe(200)
    expect(await admin.text()).toContain('id="strapi"')
    expect((await fetch(`${base}/favicon.ico`, { signal: AbortSignal.timeout(10000) })).status).toBe(200)
  } finally {
    try {
      await app?.destroy()
    } finally {
      vi.unstubAllEnvs()
      await rm(directory, { recursive: true, force: true })
    }
  }
})
