import { useState, type FormEvent } from 'react'
import { Header } from '../../components/header/Header'
import { useIdentifier } from '../../hooks/useIdentifier'

type LoginFormData = {
  password: string
}

const initialData: LoginFormData = {
  password: '',
}

export function LoginPage() {
  const [formData, setFormData] = useState<LoginFormData>(initialData)

  // delegate identifier handling to a reusable hook
  const { identifier, onChange: onIdentifierChange } = useIdentifier()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    console.log('Login attempt:', { identifier, password: formData.password })
  }

  return (
    <>
      <Header />
      <main className="login-page">
        <section className="login-card">
          <h1>Login</h1>

          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="identifier">E-mail ou CPF</label>
            <input
              id="identifier"
              type="text"
              placeholder="Digite seu e-mail ou CPF"
              value={identifier}
              onChange={onIdentifierChange}
              required
            />

            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              placeholder="Digite sua senha"
              value={formData.password}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, password: event.target.value }))
              }
              required
            />

            <button type="submit">Entrar</button>
          </form>
        </section>
      </main>
    </>
  )
}
