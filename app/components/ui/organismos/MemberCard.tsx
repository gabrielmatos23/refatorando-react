import { MemberInfo } from "../moleculas/MemberInfo"
import { Button } from "../atomos/button"

type MemberCardProps = {
  name: string
  role: string
  description: string
  gradient: string
}

export function MemberCard({
  name,
  role,
  description,
  gradient
}: MemberCardProps) {
  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
      <MemberInfo name={name} role={role} gradient={gradient} />

      <p className="text-gray-300 text-sm mb-4">
        {description}
      </p>

      <Button className="w-full bg-gray-700 hover:bg-gray-600 text-sm">
        Ver Perfil
      </Button>
    </div>
  )
}