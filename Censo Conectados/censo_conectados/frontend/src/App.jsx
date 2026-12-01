import { useState } from 'react'
import './App.css'
import MemberList from './components/MemberList'
import MemberForm from './components/MemberForm'

function App() {
  const membrosTeste = [
    {
      id: 1,
      nome: 'João da Silva',
      bairro: 'Centro',
      participa_celula: 1
    },
    {
      id: 2,
      nome: 'Maria Oliveira',
      bairro: 'Batel',
      participa_celula: 0
    }
  ]

  // Controla a exibição do formulário
  const [modoFormulario, setModoFormulario] = useState(null)
  const [membroSelecionado, setMembroSelecionado] = useState(null)

  // Cria uma cópia da lista e ordena os membros pelo nome
  const membrosOrdenados = [...membrosTeste].sort((a, b) =>
    a.nome.localeCompare(b.nome, 'pt-BR')
  )

  function visualizarMembro(membro) {
    setMembroSelecionado(membro)
    setModoFormulario('visualizacao')
  }

  function editarMembro() {
    setModoFormulario('edicao')
  }

  function fecharFormulario() {
    setModoFormulario(null)
    setMembroSelecionado(null)
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Censo Conectados</h1>
        <p>Cadastro e acompanhamento de membros</p>
      </header>

      <section className="summary">
        <div className="summary-card">
          <h2>{membrosTeste.length}</h2>
          <p>Membros cadastrados</p>
        </div>

        <div className="summary-card">
          <div className="summary-card-actions">  
            <button
              type="button"
              title={modoFormulario === 'cadastro' ? 'Fechar cadastro' : 'Novo cadastro'}
              onClick={() => {
                if (modoFormulario === 'cadastro') {
                  setModoFormulario(null)
                } else {
                  setMembroSelecionado(null)
                  setModoFormulario('cadastro')
                }
              }}
            >
              {modoFormulario === 'cadastro' ? '✕' : '＋'}
          </button>
            <p>Novo Cadastro</p>
          </div>
        </div>
      </section>

      {modoFormulario && (
        <section className="form-section">
          <MemberForm
            modo={modoFormulario}
            membro={membroSelecionado}
            onEditar={editarMembro}
            onFechar={fecharFormulario}
          />
        </section>
      )}

      <section className="members-section">
        <h2>Membros cadastrados</h2>
        <MemberList membros={membrosOrdenados} onVisualizar={visualizarMembro} />
      </section>
    </main>
  )
}

export default App