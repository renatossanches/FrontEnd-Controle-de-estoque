import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from './pages/Login/LoginPage'
import { RegisterPage } from './pages/Register/RegisterPage'
import { Header } from './components/header/Header'
import './App.css'

function RegisterRoute() {
  return (
    <>
      <Header />
      <RegisterPage />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
