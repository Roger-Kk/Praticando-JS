import './App.css'
import MemberCard from './components/MemberCard'

function App() {
  const membroTeste = {
  nome: 'João da Silva',
  bairro: 'Centro',
  participa_celula: 1
}
  return (
    <main className="container">

      <header className="header">
        <h1>Censo Conectados</h1>
        <p>Cadastro e acompanhamento de membros</p>
      </header>

      <section className="summary">
        <div className="summary-card">
          <h2>—</h2>
          <p>Membros cadastrados</p>
        </div>

        <div className="summary-card">
          <h2>+</h2>
          <p>Novo cadastro</p>
        </div>
      </section>

      <section className="members-section">
        <h2>Membros cadastrados</h2>

        <div className="members-list">
          <MemberCard membro={membroTeste} />
        </div>
      </section>

    </main>
  )
}

export default App