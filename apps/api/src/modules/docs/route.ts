import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'
import { healthRoute } from '../health/route'

export const docsRoute = new OpenAPIHono()

const openAPIPath = `/api/openapi`

// Register health route to include its OpenAPI definitions
docsRoute.route('/', healthRoute)

// The original docs
docsRoute.doc31(openAPIPath, {
  openapi: '3.1.0',
  info: {
    title: 'Hono Auth Sample API',
    version: process.env.npm_package_version ?? '0.1.0',
  },
})

// Config See: https://scalar.com/products/api-references/configuration
docsRoute.get(
  '/docs',
  Scalar({
    url: '/docs',
    pageTitle: 'Hono Auth Sample API Docs',
    metaData: {
      title: process.env.NODE_ENV + " - API Docs",
    },
    sources: [
      {
        title: `Main`,
        url: openAPIPath,
      },
      {
        title: `Auth`,
        url: `/api/auth/open-api/generate-schema`,
      },
    ],
    defaultHttpClient: {
      targetKey: "shell",
      clientKey: "curl",
    },
  }),
)
