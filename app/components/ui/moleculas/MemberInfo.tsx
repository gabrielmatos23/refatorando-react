import { Avatar } from "../atomos/avatar"

type MemberInfoProps = {
  name: string
  role: string
  gradient: string
}

export function MemberInfo({ name, role, gradient }: MemberInfoProps) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <Avatar gradient={gradient} />
      <div>
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-gray-400 text-sm">{role}</p>
      </div>
    </div>
  )
}