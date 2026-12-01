function MemberCard({ membro }) {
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
        <button type="button">Visualizar</button>
        <button type="button">Editar</button>
        <button type="button">Excluir</button>
      </div>

    </article>
  )
}

export default MemberCard