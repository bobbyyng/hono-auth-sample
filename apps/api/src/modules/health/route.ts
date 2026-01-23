import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { getAPIVersionPath } from '../../lib/version'
import { healthHandler } from './handler'

const HealthDataSchema = z.object({
  status: z.literal('ok'),
  uptime_ms: z.number().int().nonnegative(),
  timestamp: z.string(),
})

const HealthResponseSchema = z.object({
  status_code: z.number(),
  data: HealthDataSchema,
  message: z.string(),
  meta: z.record(z.string(), z.unknown()).nullable(),
})

const getHealthRoute = createRoute({
  method: 'get',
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

