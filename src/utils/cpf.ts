// utility functions related to CPF formatting and validation

/**
 * Apply typical CPF punctuation to a string of digits. Non-digits are removed
 * first; the result is limited to 11 characters.
 *
 * Examples:
 *   formatCpf('3333') === '333.3'
 *   formatCpf('12345678901') === '123.456.789-01'
 */
export function formatCpf(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)

  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`
  if (digits.length <= 9)
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`

  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`
}
