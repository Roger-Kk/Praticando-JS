import MemberCard from './MemberCard'

function MemberList({ membros, onVisualizar }) {
  return (
    <div className="members-list">

      {membros.map((membro) => (
        <MemberCard
            key={membro.id}
            membro={membro}
            onVisualizar={onVisualizar}
        />
      ))}

    </div>
  )
}

export default MemberList