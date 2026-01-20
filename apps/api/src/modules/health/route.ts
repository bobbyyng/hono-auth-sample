import { Hono } from 'hono'
import { healthHandler } from './handler'

export const healthRoute = new Hono()

healthRoute.get('/health', healthHandler())

