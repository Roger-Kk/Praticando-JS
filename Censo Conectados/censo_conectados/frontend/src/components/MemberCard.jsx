function MemberCard({ membro, onVisualizar }) {
  return (
    <article className="member-card">

      <div className="member-info">
        <h3>{membro.nome}</h3>

        <p>
          Bairro: {membro.bairro}
        </p>

        <p>
          Participa de célula: {membro.participa_celula === 1 ? 'Sim' : 'Não'}
        </p>
      </div>

      <div className="member-actions">
        <button
            type="button"
            onClick={() => onVisualizar(membro)}
        >
            Visualizar
        </button>
        </div>
    </article>
  )
}

export default MemberCard