import { OpenAPIHono } from '@hono/zod-openapi'
import { getAPIVersionPath } from '../../lib/version'
import { auth } from '../../lib/auth'

export const authRoute = new OpenAPIHono()



authRoute.on(["POST", "GET"], `${getAPIVersionPath()}/auth/*`, (c) => auth.handler(c.req.raw));

