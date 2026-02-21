export function isValidAmount(amount: number | string): boolean {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  return !isNaN(num) && num > 0 && isFinite(num)
}

export interface AmountValidationOptions {
  min?: number
  max?: number
  required?: boolean
}

export function validateAmount(
  value: string | number,
  options: AmountValidationOptions = {},
): string | null {
  const { min = 0.01, max = 10_000_000, required = true } = options

  if (value === '' || value === null || value === undefined) {
    return required ? 'Amount is required' : null
  }

  const num = typeof value === 'string' ? parseFloat(value) : value

  if (isNaN(num)) return 'Please enter a valid number'
  if (!isFinite(num)) return 'Amount must be a finite number'
  if (num <= 0) return 'Amount must be greater than zero'
  if (num < min) return `Minimum amount is ${min.toLocaleString()}`
  if (num > max) return `Maximum amount is ${max.toLocaleString()}`

  return null
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidAccountNumber(account: string): boolean {
  const cleaned = account.replace(/\s/g, '')
  return (
    /^\d{8,12}$/.test(cleaned) || /^[A-Za-z0-9]{15,34}$/.test(cleaned)
  )
}

export function isValidWalletAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address) || /^T[a-zA-Z0-9]{33}$/.test(address)
}

export function isValidName(name: string): boolean {
  const trimmed = name.trim()
  return (
    trimmed.length >= 2 &&
    trimmed.length <= 100 &&
    /^[\p{L}\s'\-.]{2,100}$/u.test(trimmed)
  )
}

export interface ValidationResult {
  valid: boolean
  errors: Record<string, string>
}

export function validateRecipientForm(data: {
  name: string
  type: 'bank' | 'wallet'
  email?: string
  bankName?: string
  accountNumber?: string
  walletAddress?: string
}): ValidationResult {
  const errors: Record<string, string> = {}

  if (!isValidName(data.name)) {
    errors.name = 'Please enter a valid recipient name'
  }

  if (data.email && !isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (data.type === 'bank') {
    if (!data.bankName?.trim()) {
      errors.bankName = 'Bank name is required'
    }
    if (!data.accountNumber || !isValidAccountNumber(data.accountNumber)) {
      errors.accountNumber =
        'Please enter a valid account number (8-12 digits or 15-34 chars for IBAN)'
    }
  }

  if (data.type === 'wallet') {
    if (!data.walletAddress || !isValidWalletAddress(data.walletAddress)) {
      errors.walletAddress = 'Please enter a valid wallet address'
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}
