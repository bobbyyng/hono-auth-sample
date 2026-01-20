import { ok } from '../../lib/response'
import type { Context } from 'hono'

const startedAt = Date.now()

export function healthHandler() {
  return (c: Context) => {
    const now = Date.now()
    return ok(
      c,
      {
        status: 'ok' as const,
        uptime_ms: now - startedAt,
        timestamp: new Date(now).toISOString(),
      },
      'OK',
      null,
    )
  }
}

