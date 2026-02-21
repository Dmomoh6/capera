interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: Record<string, unknown>
  query?: Record<string, string | number | undefined>
}

const MAX_RETRIES = 2
const RETRY_DELAY_MS = 500

function toQueryRecord(
  params?: Record<string, string | number | undefined>,
): Record<string, string> | undefined {
  if (!params) return undefined
  const result: Record<string, string> = {}
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      result[key] = String(value)
    }
  })
  return Object.keys(result).length ? result : undefined
}

function isRetryableError(err: unknown): boolean {
  if (typeof err !== 'object' || err === null) return false
  const e = err as { statusCode?: number; status?: number; message?: string }
  const status = e.statusCode ?? e.status
  const message = e.message ?? ''
  if (status && status >= 500 && status < 600) return true
  if (/^(failed to fetch|load failed|network error|network request failed)/i.test(message)) return true
  return false
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

class ApiClient {
  private baseURL: string

  constructor(baseURL = '/api') {
    this.baseURL = baseURL
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { method = 'GET', body, query } = options
    const url = `${this.baseURL}${path}`

    let lastError: unknown
    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      try {
        const response = await $fetch<T>(url, {
          method,
          query: method === 'GET' ? toQueryRecord(query) : undefined,
          body: method !== 'GET' && body ? body : undefined,
          headers: { 'Content-Type': 'application/json' },
          retry: false,
        })
        return response as T
      }
      catch (err) {
        lastError = err
        if (attempt < MAX_RETRIES && isRetryableError(err)) {
          await sleep(RETRY_DELAY_MS * (attempt + 1))
        }
        else {
          throw err
        }
      }
    }
    throw lastError
  }

  get<T>(path: string, query?: Record<string, string | number | undefined>): Promise<T> {
    return this.request<T>(path, { method: 'GET', query })
  }

  post<T>(path: string, body?: Record<string, unknown>): Promise<T> {
    return this.request<T>(path, { method: 'POST', body })
  }
}

export const apiClient = new ApiClient()
