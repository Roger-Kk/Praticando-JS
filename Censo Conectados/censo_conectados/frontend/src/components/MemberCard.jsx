
function MemberCard({ membro, onVisualizar }) {
  return (
    <tr>
      <td>{membro.nome}</td>
      <td>{membro.bairro}</td>
      <td>
        {membro.participa_celula === 1 ? 'Sim' : 'Não'}
      </td>
      <td>
        <button
          type="button"
          onClick={() => onVisualizar(membro)}
        >
          Visualizar
        </button>
      </td>
    </tr>
  )
}

export default MemberCard
