import { useState, useRef, type ChangeEvent } from 'react'
import { formatCpf } from '../utils/cpf'

export function useIdentifier(initial = '') {
  const [identifier, setIdentifier] = useState(initial)
  const cpfMode = useRef(true)

  function processCpfMode(raw: string): string | null {
    const hasLetter = /[A-Za-z]/.test(raw)
    if (raw.includes('@') || hasLetter) {
      return hasLetter ? raw.replace(/(?<=\d)[.\-](?=\d)/g, '') : raw
    }

    const formatted = formatCpf(raw)
    if ((raw.includes('.') || raw.includes('-')) &&
        formatted === raw.replace(/[.\-]/g, '')) {
      return raw
    }
    return null
  }

  function handleChange(raw: string) {
    if (!cpfMode.current && !raw.includes('@') && !/[A-Za-z]/.test(raw)) {
      cpfMode.current = true
    }

    if (cpfMode.current) {
      const result = processCpfMode(raw)
      if (result !== null) {
        cpfMode.current = false
        setIdentifier(result)
      } else {
        setIdentifier(formatCpf(raw))
      }
    } else {
      setIdentifier(raw)
    }
  }

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    handleChange(event.target.value)
  }

  return { identifier, onChange, setIdentifier }
}
