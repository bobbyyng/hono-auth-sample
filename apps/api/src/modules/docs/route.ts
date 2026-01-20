import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'

export const docsRoute = new OpenAPIHono()

docsRoute.doc31('/doc', {
  openapi: '3.1.0',
  info: {
    title: 'Hono Auth Sample API',
    version: '1.0.0',
  },
})

docsRoute.get(
  '/scalar',
  Scalar({
    url: '/doc',
    pageTitle: 'Hono Auth Sample API Docs',
  }),
)

