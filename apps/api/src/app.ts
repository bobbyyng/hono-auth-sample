import { OpenAPIHono } from '@hono/zod-openapi'
import { errorHandler } from './middleware/error-handler'
import { notFoundHandler } from './middleware/not-found'
import { apiRoutes } from './modules'

export const app = new OpenAPIHono()

app.onError(errorHandler)
app.notFound(notFoundHandler)

app.route('/', apiRoutes)

