export const REFRESH_INTERVAL = 30_000

export const QUOTE_EXPIRY_SECONDS = 120

export const DEFAULT_PAGE_SIZE = 10

export const SUPPORTED_CURRENCIES = {
  fiat: ['USD', 'EUR', 'GBP', 'NGN', 'KES', 'GHS', 'ZAR', 'CAD', 'AUD'],
  stablecoin: ['USDT', 'USDC', 'DAI'],
} as const

/** ISO 3166-1 alpha-2 country codes for FlagCDN. EUR uses 'eu' for European Union. */
export const CURRENCY_COUNTRY_CODES: Record<string, string> = {
  USD: 'us',
  EUR: 'eu',
  GBP: 'gb',
  NGN: 'ng',
  KES: 'ke',
  GHS: 'gh',
  ZAR: 'za',
  CAD: 'ca',
  AUD: 'au',
}

const FLAGCDN_BASE = 'https://flagcdn.com'

/** Supported FlagCDN sizes (width x height in px). */
export const FLAGCDN_SIZES = ['16x12', '24x18', '32x24', '48x36'] as const

export type FlagSize = (typeof FLAGCDN_SIZES)[number]

/**
 * Returns FlagCDN URL for a currency. Returns null for stablecoins (no country flag).
 */
export function getCurrencyFlagUrl(currencyCode: string, size: FlagSize = '24x18'): string | null {
  const countryCode = CURRENCY_COUNTRY_CODES[currencyCode]
  if (!countryCode) return null
  return `${FLAGCDN_BASE}/${size}/${countryCode}.png`
}

/** True if the currency has a country flag (fiat), false for stablecoins. */
export function hasCurrencyFlag(currencyCode: string): boolean {
  return currencyCode in CURRENCY_COUNTRY_CODES
}

export const STATUS_COLORS: Record<string, string> = {
  pending: 'yellow',
  processing: 'blue',
  completed: 'green',
  failed: 'red',
  cancelled: 'gray',
}

export const NAV_ITEMS = [
  { label: 'Dashboard', to: '/', icon: 'dashboard' },
  { label: 'Convert', to: '/convert', icon: 'convert' },
  { label: 'Send Money', to: '/send', icon: 'send' },
  { label: 'History', to: '/history', icon: 'history' },
] as const
