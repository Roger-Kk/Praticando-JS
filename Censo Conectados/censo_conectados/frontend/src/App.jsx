import { useState, useEffect } from 'react'
import './App.css'
import MemberList from './components/MemberList'
import MemberForm from './components/MemberForm'

function App() {
  
  //VARIÁVEIS: 
  // useState para armazenar a lista de membros inicia com um array vazio
  const [membros, setMembros] = useState([]); 

  // useState para criar um estado de carregamento, inicia com true
  const [carregando, setCarregando] = useState(true)

  //useState para armazenar erros se necessário, inicia com uma string vazia
  const [erro, setErro] = useState('')

   // Controla a exibição do formulário
  const [modoFormulario, setModoFormulario] = useState(null)
  const [membroSelecionado, setMembroSelecionado] = useState(null)

  // Cria uma cópia da lista e ordena os membros pelo nome
  const membrosOrdenados = [...membros].sort((a, b) =>
    a.nome.localeCompare(b.nome, 'pt-BR')
  )

  //FUNÇÕES: 
  //Função para carregar os membros da API, trata erros e atualiza o estado de carregamento
  async function carregarMembros() {
    try {
      const resposta = await fetch('http://localhost:3000/membros')

      if (!resposta.ok) {
        throw new Error('Não foi possível carregar os membros.')
      }

      const dados = await resposta.json()

      setMembros(dados)
    } catch (error) {
      setErro(error.message)
    } finally {
      setCarregando(false)
    }
  }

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

  // Chamada da API para buscar os membros cadastrados, useEffect é usado para executar a função apenas 
  // uma vez após o componente ser montado
  useEffect(() => {
    carregarMembros()
  }, []) // O array vazio [] garante que o efeito seja executado apenas uma vez, após a montagem do componente


  return (
    <main className="container">
      <header className="header">
        <img
          src="/conectados_logo.webp"
          alt="Conectados"
          className="header-logo"
        />

        <div className="header-title">
          <h1>Censo</h1>
          <p>Cadastro e acompanhamento de membros</p>
        </div>
    </header>

      <section className="summary">
        <div className="summary-card">
          <h2>{membros.length}</h2>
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
            onMembroCadastrado={carregarMembros}
          />
        </section>
      )}

      <section className="members-section">
        <h2>Membros cadastrados</h2>
        {carregando && <p>Carregando membros...</p>}
        {erro && <p>{erro}</p>}
        {!carregando && !erro && (
          <MemberList
            membros={membrosOrdenados}
            onVisualizar={visualizarMembro}
          />
        )}
    </section>
    </main>
  )
}

export default App