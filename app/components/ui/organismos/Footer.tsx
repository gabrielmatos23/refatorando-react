import { Button } from "../atomos/button"

export function Footer() {
  return (
    <footer className="mt-12 text-center text-gray-500 text-xs">
      <p>© 2026 - Engenharia de Software - Full-Stack Class</p>
      <Button className="mt-2 text-blue-400 hover:underline px-0 py-0">
        Sair do sistema
      </Button>
    </footer>
  )
}