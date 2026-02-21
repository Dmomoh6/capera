export const REFRESH_INTERVAL = 30_000

export const QUOTE_EXPIRY_SECONDS = 120

export const DEFAULT_PAGE_SIZE = 10

export const SUPPORTED_CURRENCIES = {
  fiat: ['USD', 'EUR', 'GBP', 'NGN', 'KES', 'GHS', 'ZAR', 'CAD', 'AUD'],
  stablecoin: ['USDT', 'USDC', 'DAI'],
} as const

export const CURRENCY_FLAGS: Record<string, string> = {
  USD: '🇺🇸',
  EUR: '🇪🇺',
  GBP: '🇬🇧',
  NGN: '🇳🇬',
  KES: '🇰🇪',
  GHS: '🇬🇭',
  ZAR: '🇿🇦',
  CAD: '🇨🇦',
  AUD: '🇦🇺',
  USDT: '💲',
  USDC: '💲',
  DAI: '💲',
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
