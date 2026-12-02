
import MemberCard from './MemberCard'

function MemberList({ membros, onVisualizar }) {
  return (
    <div className="members-table-container">
      <table className="members-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Bairro</th>
            <th>Participa de célula</th>
            <th>Ação</th>
          </tr>
        </thead>

        <tbody>
          {membros.map((membro) => (
            <MemberCard
              key={membro.id}
              membro={membro}
              onVisualizar={onVisualizar}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default MemberList
