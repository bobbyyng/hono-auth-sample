import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'
import { getAPIVersion, getAPIVersionPath } from '../../lib/version'
import { healthRoute } from '../health/route'
import { authRoute } from '../auth/route'

export const docsRoute = new OpenAPIHono()

const version = getAPIVersion()
const versionPath = getAPIVersionPath(version)
const openAPIPath = `/api/openapi`

// Register routes to include their OpenAPI definitions
docsRoute.route('/', healthRoute)
docsRoute.route('/', authRoute)

// Versioned OpenAPI documentation
const versionedOpenAPIPath = `${versionPath}/openapi`
docsRoute.doc31(versionedOpenAPIPath, {
  openapi: '3.1.0',
  info: {
    title: 'Hono Auth Sample API',
    version: process.env.npm_package_version ?? '0.1.0',
  },
})

// The original docs (main entry point)
docsRoute.doc31(openAPIPath, {
  openapi: '3.1.0',
  info: {
    title: 'Hono Auth Sample API',
    version: process.env.npm_package_version ?? '0.1.0',
  },
})

// Versioned docs endpoint
docsRoute.get(
  `${versionPath}/docs`,
  Scalar({
    url: `${versionPath}/docs`,
    pageTitle: `Hono Auth Sample API Docs - ${version.toUpperCase()}`,
    metaData: {
      title: `${process.env.NODE_ENV} - API Docs (${version.toUpperCase()})`,
    },
    sources: [
      {
        title: `${version.toUpperCase()} API`,
        url: versionedOpenAPIPath,
      },
      {
        title: `${version.toUpperCase()} Auth`,
        url: `${versionPath}/auth/open-api/generate-schema`,
      },
    ],
    defaultHttpClient: {
      targetKey: "shell",
      clientKey: "curl",
    },
  }),
)

// Main docs endpoint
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
        title: `${version.toUpperCase()} API`,
        url: versionedOpenAPIPath,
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
