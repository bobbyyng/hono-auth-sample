import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'
import { errorHandler } from './middleware/error-handler'
import { notFoundHandler } from './middleware/not-found'
import { healthRoute } from './modules/health/route'

export const app = new OpenAPIHono()

app.onError(errorHandler)
app.notFound(notFoundHandler)

app.doc31('/doc', {
  openapi: '3.1.0',
  info: {
    title: 'Hono Auth Sample API',
    version: '1.0.0',
  },
})

app.get(
  '/scalar',
  Scalar({
    url: '/doc',
    pageTitle: 'Hono Auth Sample API Docs',
  }),
)

app.route('/', healthRoute)

