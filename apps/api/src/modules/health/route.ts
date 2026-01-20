import { Hono } from 'hono'
import { healthHandler } from './handler.js'

export const healthRoute = new Hono()

healthRoute.get('/health', healthHandler())

