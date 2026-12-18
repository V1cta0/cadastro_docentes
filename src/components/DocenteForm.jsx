// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)

import { useState } from 'react'

const ESTADOS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA',
  'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
]

// ---------- máscaras ----------
const maskCpf = (v) =>
  v
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')

const maskTelefone = (v) =>
  v
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})$/, '$1-$2')

const maskCep = (v) =>
  v
    .replace(/\D/g, '')
    .slice(0, 8)
    .replace(/(\d{5})(\d{1,3})$/, '$1-$2')

// ---------- validação de CPF (dígitos verificadores) ----------
const cpfValido = (cpf) => {
  const nums = cpf.replace(/\D/g, '')
  if (nums.length !== 11 || /^(\d)\1+$/.test(nums)) return false

  for (let t = 9; t < 11; t++) {
    let soma = 0
    for (let i = 0; i < t; i++) soma += Number(nums[i]) * (t + 1 - i)
    const dig = ((soma * 10) % 11) % 10
    if (dig !== Number(nums[t])) return false
  }
  return true
}

function DocenteForm({ docenteToEdit, onSubmit }) {
  // um useState para cada campo, já começando preenchido se for alteração
  const [nome, setNome] = useState(docenteToEdit ? docenteToEdit.nome : '')
  const [cpf, setCpf] = useState(docenteToEdit ? docenteToEdit.cpf : '')
  const [formacao, setFormacao] = useState(docenteToEdit ? docenteToEdit.formacao : '')
  const [emailInstitucional, setEmailInstitucional] = useState(
    docenteToEdit ? docenteToEdit.emailInstitucional : ''
  )
  const [emailParticular, setEmailParticular] = useState(
    docenteToEdit ? docenteToEdit.emailParticular : ''
  )
  const [telefone, setTelefone] = useState(docenteToEdit ? docenteToEdit.telefone : '')
  const [endereco, setEndereco] = useState(docenteToEdit ? docenteToEdit.endereco : '')
  const [numero, setNumero] = useState(docenteToEdit ? docenteToEdit.numero : '')
  const [cidade, setCidade] = useState(docenteToEdit ? docenteToEdit.cidade : '')
  const [cep, setCep] = useState(docenteToEdit ? docenteToEdit.cep : '')
  const [uf, setUf] = useState(docenteToEdit ? docenteToEdit.uf : '')
  const [erros, setErros] = useState({})

  const validar = () => {
    const novosErros = {}

    if (nome.trim().length < 3) novosErros.nome = 'O nome deve ter no mínimo 3 caracteres.'

    if (!cpf) novosErros.cpf = 'O CPF é obrigatório.'
    else if (!cpfValido(cpf)) novosErros.cpf = 'CPF inválido.'

    if (!formacao.trim()) novosErros.formacao = 'A formação/área de atuação é obrigatória.'

    if (!emailInstitucional.trim()) novosErros.emailInstitucional = 'O email institucional é obrigatório.'
    else if (!emailInstitucional.includes('@'))
      novosErros.emailInstitucional = 'O email deve conter "@".'

    if (emailParticular.trim() && !emailParticular.includes('@'))
      novosErros.emailParticular = 'O email deve conter "@".'

    if (!telefone) novosErros.telefone = 'O telefone celular é obrigatório.'
    else if (telefone.replace(/\D/g, '').length !== 11)
      novosErros.telefone = 'Telefone incompleto.'

    if (!endereco.trim()) novosErros.endereco = 'O endereço é obrigatório.'
    if (!String(numero).trim()) novosErros.numero = 'O número é obrigatório.'
    if (!cidade.trim()) novosErros.cidade = 'A cidade é obrigatória.'

    if (!cep) novosErros.cep = 'O CEP é obrigatório.'
    else if (cep.replace(/\D/g, '').length !== 8) novosErros.cep = 'CEP incompleto.'

    if (!uf) novosErros.uf = 'Selecione um estado.'

    return novosErros
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const novosErros = validar()
    setErros(novosErros)

    // se tem algum erro, não envia
    if (Object.keys(novosErros).length > 0) return

    onSubmit({
      nome: nome.trim(),
      cpf,
      formacao: formacao.trim(),
      emailInstitucional: emailInstitucional.trim(),
      emailParticular: emailParticular.trim(),
      telefone,
      endereco: endereco.trim(),
      numero,
      cidade: cidade.trim(),
      cep,
      uf,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="mb-4">{docenteToEdit ? 'Alterar Docente' : 'Cadastrar Novo Docente'}</h2>

      {/* Grupo 1 */}
      <fieldset className="border rounded p-3 mb-4">
        <legend className="float-none w-auto px-2 fs-5">Dados Pessoais</legend>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Nome Completo</label>
            <input
              type="text"
              className={`form-control ${erros.nome ? 'is-invalid' : ''}`}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
            <div className="invalid-feedback">{erros.nome}</div>
          </div>

          <div className="col-md-3">
            <label className="form-label">CPF</label>
            <input
              type="text"
              placeholder="000.000.000-00"
              className={`form-control ${erros.cpf ? 'is-invalid' : ''}`}
              value={cpf}
              onChange={(e) => setCpf(maskCpf(e.target.value))}
            />
            <div className="invalid-feedback">{erros.cpf}</div>
          </div>

          <div className="col-md-3">
            <label className="form-label">Formação/Área de Atuação</label>
            <input
              type="text"
              className={`form-control ${erros.formacao ? 'is-invalid' : ''}`}
              value={formacao}
              onChange={(e) => setFormacao(e.target.value)}
            />
            <div className="invalid-feedback">{erros.formacao}</div>
          </div>
        </div>
      </fieldset>

      {/* Grupo 2 */}
      <fieldset className="border rounded p-3 mb-4">
        <legend className="float-none w-auto px-2 fs-5">Contatos</legend>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Email Institucional</label>
            <input
              type="email"
              className={`form-control ${erros.emailInstitucional ? 'is-invalid' : ''}`}
              value={emailInstitucional}
              onChange={(e) => setEmailInstitucional(e.target.value)}
            />
            <div className="invalid-feedback">{erros.emailInstitucional}</div>
          </div>

          <div className="col-md-4">
            <label className="form-label">Email Particular (opcional)</label>
            <input
              type="email"
              className={`form-control ${erros.emailParticular ? 'is-invalid' : ''}`}
              value={emailParticular}
              onChange={(e) => setEmailParticular(e.target.value)}
            />
            <div className="invalid-feedback">{erros.emailParticular}</div>
          </div>

          <div className="col-md-4">
            <label className="form-label">Telefone Celular</label>
            <input
              type="tel"
              placeholder="(00) 00000-0000"
              className={`form-control ${erros.telefone ? 'is-invalid' : ''}`}
              value={telefone}
              onChange={(e) => setTelefone(maskTelefone(e.target.value))}
            />
            <div className="invalid-feedback">{erros.telefone}</div>
          </div>
        </div>
      </fieldset>

      {/* Grupo 3 */}
      <fieldset className="border rounded p-3 mb-4">
        <legend className="float-none w-auto px-2 fs-5">Endereço</legend>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Endereço Residencial</label>
            <input
              type="text"
              className={`form-control ${erros.endereco ? 'is-invalid' : ''}`}
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
            />
            <div className="invalid-feedback">{erros.endereco}</div>
          </div>

          <div className="col-md-2">
            <label className="form-label">Número</label>
            <input
              type="text"
              className={`form-control ${erros.numero ? 'is-invalid' : ''}`}
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
            />
            <div className="invalid-feedback">{erros.numero}</div>
          </div>

          <div className="col-md-4">
            <label className="form-label">Cidade</label>
            <input
              type="text"
              className={`form-control ${erros.cidade ? 'is-invalid' : ''}`}
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
            />
            <div className="invalid-feedback">{erros.cidade}</div>
          </div>

          <div className="col-md-3">
            <label className="form-label">CEP</label>
            <input
              type="text"
              placeholder="00000-000"
              className={`form-control ${erros.cep ? 'is-invalid' : ''}`}
              value={cep}
              onChange={(e) => setCep(maskCep(e.target.value))}
            />
            <div className="invalid-feedback">{erros.cep}</div>
          </div>

          <div className="col-md-3">
            <label className="form-label">UF (Estado)</label>
            <select
              className={`form-select ${erros.uf ? 'is-invalid' : ''}`}
              value={uf}
              onChange={(e) => setUf(e.target.value)}
            >
              <option value="">Selecione...</option>
              {ESTADOS.map((sigla) => (
                <option key={sigla} value={sigla}>
                  {sigla}
                </option>
              ))}
            </select>
            <div className="invalid-feedback">{erros.uf}</div>
          </div>
        </div>
      </fieldset>

      <button type="submit" className="btn btn-success">
        {docenteToEdit ? 'Salvar Alterações' : 'Cadastrar'}
      </button>
    </form>
  )
}

export default DocenteForm
