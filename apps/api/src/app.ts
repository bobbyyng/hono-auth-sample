import { OpenAPIHono } from '@hono/zod-openapi'
import { errorHandler } from './middleware/error-handler'
import { notFoundHandler } from './middleware/not-found'
import { docsRoute } from './modules/docs/route'
import { healthRoute } from './modules/health/route'
import { authRoute } from './modules/auth/route'

export const app = new OpenAPIHono()

app.onError(errorHandler)
app.notFound(notFoundHandler)

app.route('/', docsRoute)
app.route('/', healthRoute)
app.route('/', authRoute)

