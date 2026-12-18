// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)
// Atividade: Cadastro de Docentes (CRUD com renderização condicional)

import { useState } from 'react'
import Login from './components/Login'
import Menu from './components/Menu'
import Welcome from './components/Welcome'
import DocenteForm from './components/DocenteForm'
import ListDocentes from './components/ListDocentes'

function App() {
  const [logged, setLogged] = useState(false)
  const [docentes, setDocentes] = useState([])
  const [activeScreen, setActiveScreen] = useState('welcome')
  const [docenteToEdit, setDocenteToEdit] = useState(null)

  // Create e Update usam a mesma função
  const handleSubmit = (docente) => {
    if (docenteToEdit) {
      setDocentes(docentes.map((d) => (d.id === docenteToEdit.id ? { ...docente, id: d.id } : d)))
    } else {
      setDocentes([...docentes, { ...docente, id: Date.now() }])
    }
    setDocenteToEdit(null)
    setActiveScreen('list')
  }

  const handleEditDocente = (docente) => {
    setDocenteToEdit(docente)
    setActiveScreen('form')
  }

  // Delete com filter, sem mexer no array original
  const handleDeleteDocente = (id) => {
    setDocentes(docentes.filter((d) => d.id !== id))
  }

  const handleNavigate = (screen) => {
    // ao ir para "Cadastrar" pelo menu, limpa a edição
    if (screen === 'form') setDocenteToEdit(null)
    setActiveScreen(screen)
  }

  const handleLogout = () => {
    setLogged(false)
    setActiveScreen('welcome')
    setDocenteToEdit(null)
  }

  if (!logged) {
    return <Login onLogin={() => setLogged(true)} />
  }

  return (
    <div>
      <Menu onNavigate={handleNavigate} onLogout={handleLogout} activeScreen={activeScreen} />

      <div className="container mt-4">
        {activeScreen === 'welcome' && <Welcome total={docentes.length} />}

        {activeScreen === 'form' && (
          <DocenteForm docenteToEdit={docenteToEdit} onSubmit={handleSubmit} />
        )}

        {activeScreen === 'list' && (
          <ListDocentes
            docentes={docentes}
            onEdit={handleEditDocente}
            onDelete={handleDeleteDocente}
          />
        )}
      </div>
    </div>
  )
}

export default App
