// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)

function Welcome({ total }) {
  return (
    <div className="text-center mt-5">
      <h2>Bem-vindo ao sistema de docentes</h2>
      <p className="lead">
        Use o menu para cadastrar um novo docente ou ver a lista dos já cadastrados.
      </p>
      <p className="text-muted">Docentes cadastrados: {total}</p>
    </div>
  )
}

export default Welcome
