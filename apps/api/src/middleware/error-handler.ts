import type { ErrorHandler } from 'hono'
import { fail } from '../lib/response.js'

export const errorHandler: ErrorHandler = (err, c) => {
  // eslint-disable-next-line no-console
  console.error(err)

  // Avoid leaking stack traces to clients; keep message generic.
  return fail(c, 500, 'Internal Server Error')
}

