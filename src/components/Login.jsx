// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)

import { useState } from 'react'

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // login fixo só para a atividade
    if (usuario === 'admin' && senha === '1234') {
      setErro('')
      onLogin()
    } else {
      setErro('Usuário ou senha inválidos.')
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <form className="card p-4 shadow-sm w-100 login-card" onSubmit={handleSubmit}>
        <h3 className="text-center mb-3">Login</h3>

        <div className="mb-3">
          <label className="form-label">Usuário</label>
          <input
            type="text"
            className="form-control"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Senha</label>
          <input
            type="password"
            className="form-control"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        {erro && <div className="alert alert-danger py-2">{erro}</div>}

        <button type="submit" className="btn btn-primary w-100">
          Entrar
        </button>
        <small className="text-muted text-center mt-3">Teste: admin / 1234</small>
      </form>
    </div>
  )
}

export default Login
