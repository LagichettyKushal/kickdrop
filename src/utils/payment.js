function result(valid, message = '') { return { valid, message } }

export function validateUpiId(value) {
  const trimmed = value.trim()
  if (!trimmed) return result(false, 'Enter your UPI ID.')
  return /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(trimmed) ? result(true) : result(false, "That doesn't look like a UPI ID. Try name@bank.")
}

export function formatCardNumber(value) { return value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim() }

export function detectCardBrand(digits) {
  const value = digits.replace(/\D/g, '')
  if (value.startsWith('4')) return 'Visa'
  if (/^(5[1-5]|2(2[2-9][1-9]|2[3-6][0-9]{2}|7[0-1][0-9]{2}|720))/.test(value)) return 'Mastercard'
  if (/^(60|65|81|82|508)/.test(value)) return 'RuPay'
  return null
}

function passesLuhn(digits) {
  let sum = 0
  let doubleDigit = false
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index])
    if (doubleDigit) { digit *= 2; if (digit > 9) digit -= 9 }
    sum += digit
    doubleDigit = !doubleDigit
  }
  return sum % 10 === 0
}

export function validateCardNumber(value) {
  const digits = value.replace(/\D/g, '')
  if (digits.length < 16) return result(false, 'Enter all 16 digits of your card number.')
  if (!passesLuhn(digits)) return result(false, 'That card number failed its security check.')
  return detectCardBrand(digits) ? result(true) : result(false, 'This card type is not supported. Try Visa, Mastercard or RuPay.')
}

export function formatExpiry(value) { const digits = value.replace(/\D/g, '').slice(0, 4); return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits }

export function validateExpiry(value, now = new Date()) {
  const match = /^(\d{2})\/(\d{2})$/.exec(value.trim())
  if (!match) return result(false, 'Enter expiry as MM/YY.')
  const month = Number(match[1])
  if (month < 1 || month > 12) return result(false, 'Enter a valid expiry month.')
  const year = 2000 + Number(match[2])
  const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999)
  return endOfMonth < now ? result(false, 'This card has expired.') : result(true)
}

export function validateCvv(value) { return /^\d{3}$/.test(value) ? result(true) : result(false, 'Enter the 3-digit CVV.') }
export function validateCardName(value) { return /^[A-Za-z ]{2,}$/.test(value.trim()) ? result(true) : result(false, 'Enter the name on your card.') }
export function validatePhone(value) { return /^[6-9]\d{9}$/.test(value.trim()) ? result(true) : result(false, 'Enter a valid 10-digit phone number.') }
export function validatePincode(value) { return /^[1-9]\d{5}$/.test(value.trim()) ? result(true) : result(false, 'Enter a valid 6-digit pincode.') }
export function isCodAllowed(payable) { return payable < 5000 }

export function mockPay({ method, upiId }) {
  return new Promise((resolve) => {
    globalThis.setTimeout(() => {
      if (method === 'upi' && upiId.trim().toLowerCase() === 'fail@upi') resolve({ ok: false, message: 'Your bank declined this payment. Please retry or pick another method.' })
      else resolve({ ok: true })
    }, 1800)
  })
}
