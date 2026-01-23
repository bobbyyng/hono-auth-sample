/**
 * API Version management utilities
 */

export const DEFAULT_API_VERSION = 'v1'

/**
 * Get the default API version from environment variable or return default
 * @returns API version string (e.g., 'v1')
 */
export function getAPIVersion(): string {
  return process.env.API_VERSION ?? DEFAULT_API_VERSION
}

/**
 * Extract API version from URL path
 * @param path - URL path (e.g., '/api/v1/health')
 * @returns Version string (e.g., 'v1') or null if not found
 */
export function getAPIVersionFromPath(path: string): string | null {
  const match = path.match(/\/api\/(v\d+)\//)
  return match?.[1] ?? null
}

/**
 * Generate versioned API path prefix
 * @param version - API version (e.g., 'v1')
 * @returns Versioned path prefix (e.g., '/api/v1')
 */
export function getAPIVersionPath(version: string = getAPIVersion()): string {
  return `/api/${version}`
}
