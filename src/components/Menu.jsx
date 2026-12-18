// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)

function Menu({ onNavigate, onLogout, activeScreen }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand mb-0 h1">Cadastro de Docentes</span>

      <div className="d-flex gap-2">
        <button
          className={`btn btn-sm ${activeScreen === 'welcome' ? 'btn-light' : 'btn-outline-light'}`}
          onClick={() => onNavigate('welcome')}
        >
          Início
        </button>
        <button
          className={`btn btn-sm ${activeScreen === 'form' ? 'btn-light' : 'btn-outline-light'}`}
          onClick={() => onNavigate('form')}
        >
          Cadastrar
        </button>
        <button
          className={`btn btn-sm ${activeScreen === 'list' ? 'btn-light' : 'btn-outline-light'}`}
          onClick={() => onNavigate('list')}
        >
          Listar
        </button>
        <button className="btn btn-sm btn-danger" onClick={onLogout}>
          Sair
        </button>
      </div>
    </nav>
  )
}

export default Menu
