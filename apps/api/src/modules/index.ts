import { OpenAPIHono } from '@hono/zod-openapi'
import { healthRoute } from './health/route'
import { authRoute } from './auth/route'
import { docsRoute } from './docs/route'

export const apiRoutes = new OpenAPIHono()

apiRoutes.route('/', healthRoute)
apiRoutes.route('/', authRoute)
apiRoutes.route('/', docsRoute)

export { healthRoute } from './health/route'
export { authRoute } from './auth/route'
export { docsRoute } from './docs/route'