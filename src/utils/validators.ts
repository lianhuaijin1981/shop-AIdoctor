export function validatePhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone)
}

export function validateAddress(address: string): boolean {
  return address.length >= 5 && address.length <= 100
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePositiveNumber(value: number): boolean {
  return typeof value === 'number' && value > 0 && !isNaN(value)
}

export function validateRequired(value: string): boolean {
  return value.trim().length > 0
}

export function validateRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max
}
