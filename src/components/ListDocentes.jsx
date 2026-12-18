// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)

function ListDocentes({ docentes, onEdit, onDelete }) {
  if (docentes.length === 0) {
    return <div className="alert alert-info">Nenhum docente cadastrado ainda.</div>
  }

  return (
    <div>
      <h3 className="mb-3">Docentes Cadastrados</h3>

      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>Nome</th>
            <th>Formação</th>
            <th>Email Institucional</th>
            <th className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {docentes.map((docente) => (
            <tr key={docente.id}>
              <td>{docente.nome}</td>
              <td>{docente.formacao}</td>
              <td>{docente.emailInstitucional}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-warning me-2" onClick={() => onEdit(docente)}>
                  Alterar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(docente.id)}>
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ListDocentes
