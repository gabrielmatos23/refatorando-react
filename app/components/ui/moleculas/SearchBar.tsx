import { Input } from "../atomos/input"
import { Button } from "../atomos/button"

export function SearchBar() {
  return (
    <div className="flex gap-2">
      <Input placeholder="Buscar..." />
      <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold">
        Buscar
      </Button>
    </div>
  )
}