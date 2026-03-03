import { useState } from 'react'
import type { FormEvent } from 'react'
import './RegisterPage.css'

type RegisterFormData = {
  name: string
  email: string
  cpf: string
  password: string
}

const initialData: RegisterFormData = {
  name: '',
  email: '',
  cpf: '',
  password: '',
}

function formatCpf(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)

  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`

  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`
}

export function RegisterPage() {
  const [formData, setFormData] = useState<RegisterFormData>(initialData)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    console.log('Dados enviados:', formData)
  }

  return (
    <main className="register-page">
      <section className="register-card" aria-labelledby="register-title">
        <h1 id="register-title">Criar Conta</h1>
        <p>Preencha seus dados para acessar o sistema de estoque.</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            type="text"
            placeholder="Digite seu nome completo"
            value={formData.name}
            onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
            required
          />

          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            value={formData.email}
            onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
            required
          />

          <label htmlFor="cpf">CPF</label>
          <input
            id="cpf"
            type="text"
            inputMode="numeric"
            placeholder="000.000.000-00"
            value={formData.cpf}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, cpf: formatCpf(event.target.value) }))
            }
            required
          />

          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            placeholder="Digite sua senha"
            value={formData.password}
            onChange={(event) => setFormData((prev) => ({ ...prev, password: event.target.value }))}
            required
          />

          <button type="submit">Cadastrar</button>
        </form>
      </section>
    </main>
  )
}
