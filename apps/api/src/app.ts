import { Hono } from 'hono'
import { errorHandler } from './middleware/error-handler.js'
import { notFoundHandler } from './middleware/not-found.js'
import { healthRoute } from './modules/health/route.js'

export const app = new Hono()

app.onError(errorHandler)
app.notFound(notFoundHandler)

app.route('/', healthRoute)

