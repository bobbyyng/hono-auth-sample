import { OpenAPIHono } from '@hono/zod-openapi'
import { auth } from '../../lib/auth'

export const authRoute = new OpenAPIHono()

authRoute.on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw));

