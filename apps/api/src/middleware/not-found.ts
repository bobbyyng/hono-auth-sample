import type { NotFoundHandler } from 'hono'
import { fail } from '../lib/response'

export const notFoundHandler: NotFoundHandler = (c) => {
  return fail(c, 404, 'Not Found')
}

