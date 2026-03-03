import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

export function Header() {
  const [login, setLogin] = useState('')

  function handleLoginSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    console.log('Login informado:', login)
  }

  return (
    <header className="topbar">
      <div className="topbar-brand">Estoque</div>

      <nav className="topbar-nav" aria-label="Navegacao principal">
        <Link to="/">Login</Link>
        <Link to="/register">Cadastro</Link>
      </nav>

    </header>
  )
}
