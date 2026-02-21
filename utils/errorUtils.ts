/**
 * API error structure from Nuxt createError / ofetch FetchError.
 * When $fetch fails, error.data contains the parsed response body.
 */
interface ApiErrorData {
  message?: string
  statusMessage?: string
  statusCode?: number
}

/**
 * Type guard for error with data property (e.g. ofetch FetchError).
 */
function hasDataProperty(err: unknown): err is { data?: unknown } {
  return typeof err === 'object' && err !== null && 'data' in err
}

/**
 * Extracts a user-friendly message from various error shapes.
 * Handles: ofetch FetchError (error.data.message), Nuxt createError, network errors.
 *
 * @param err - Caught error (unknown)
 * @param fallback - Message to use when no message can be extracted
 * @returns User-friendly error message
 */
export function parseApiErrorMessage(
  err: unknown,
  fallback: string,
): string {
  if (!err) return fallback

  // ofetch FetchError / Nuxt createError: error.data.message
  if (hasDataProperty(err)) {
    const data = err.data
    if (data && typeof data === 'object' && 'message' in data) {
      const msg = (data as ApiErrorData).message
      if (typeof msg === 'string' && msg.trim()) return msg
    }
    if (data && typeof data === 'object' && 'statusMessage' in data) {
      const msg = (data as ApiErrorData).statusMessage
      if (typeof msg === 'string' && msg.trim()) return msg
    }
  }

  // Standard Error (e.g. network) - prefer fallback for user-facing messages
  if (err instanceof Error) {
    const msg = err.message?.trim()
    if (msg && !/^(failed to fetch|load failed|network error)/i.test(msg)) {
      return msg
    }
  }

  return fallback
}
