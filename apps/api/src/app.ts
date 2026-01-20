import { Hono } from 'hono'
import { errorHandler } from './middleware/error-handler'
import { notFoundHandler } from './middleware/not-found'
import { healthRoute } from './modules/health/route'

export const app = new Hono()

app.onError(errorHandler)
app.notFound(notFoundHandler)

app.route('/', healthRoute)

