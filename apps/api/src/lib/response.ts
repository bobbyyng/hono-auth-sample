import type { Context } from 'hono'
import type { ContentfulStatusCode } from 'hono/utils/http-status'

export type ApiResponse<TData> = {
  status_code: number
  data: TData
  message: string
  meta: Record<string, unknown> | null
}

export function ok<TData>(
  c: Context,
  data: TData,
  message = 'OK',
  meta: Record<string, unknown> | null = null,
) {
  const status = 200 as const
  const body: ApiResponse<TData> = { status_code: status, data, message, meta }
  return c.json(body, status)
}

export function fail(
  c: Context,
  status: ContentfulStatusCode,
  message: string,
  data: unknown = null,
  meta: Record<string, unknown> | null = null,
) {
  const body: ApiResponse<unknown> = {
    status_code: status,
    data,
    message,
    meta,
  }
  return c.json(body, status)
}

