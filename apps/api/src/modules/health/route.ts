import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { getAPIVersionPath } from '../../lib/version'
import { healthHandler } from './handler'

const HealthDataSchema = z.object({
  status: z.literal('ok'),
  uptime_ms: z.number().int().nonnegative(),
  timestamp: z.string(),
})

const HealthResponseSchema = z.object({
  status_code: z.number().openapi({ example: 200, description: 'Status code' }),
  data: HealthDataSchema.openapi({ example: { status: 'ok', uptime_ms: 1000, timestamp: '2021-01-01T00:00:00.000Z' } }),
  message: z.string().openapi({ example: 'OK', description: 'Message' }),
  meta: z.record(z.string(), z.unknown()).nullable().openapi({ example: { version: '0.1.0' }, description: 'Meta data' }),
})

const getHealthRoute = createRoute({
  method: 'get',
  summary: 'HealthCheck',
  description: 'Check the health of the service',
  path: `${getAPIVersionPath()}/health`,
  tags: ['Health'],
  responses: {
    200: {
      description: 'Service health check',
      content: {
        'application/json': {
          schema: HealthResponseSchema,
        },
      },
    },
  },
})

export const healthRoute = new OpenAPIHono()

healthRoute.openapi(getHealthRoute, healthHandler())

