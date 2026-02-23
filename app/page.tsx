import { Header } from "./components/ui/organismos/Header"
import { MemberCard } from "./components/ui/organismos/MemberCard"
import { Footer } from "./components/ui/organismos/Footer"

export default function ComunidadePage() {
  return (
    <div className="min-h-screen bg-gray-900 p-8 text-white">
      
      <Header />

      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MemberCard
          name="Ana Silva"
          role="Full-stack Developer"
          description="Especialista em React e Node.js. Adora café e Docker."
          gradient="from-blue-500 to-purple-500"
        />

        <MemberCard
          name="Bruno Costa"
          role="UI/UX Designer"
          description="Focado em acessibilidade e design systems escaláveis."
          gradient="from-green-500 to-teal-500"
        />

        <MemberCard
          name="Carla Dias"
          role="DevOps Engineer"
          description="Mestre em Kubernetes e automação de pipelines CI/CD."
          gradient="from-orange-500 to-red-500"
        />
      </main>

      <Footer />

    </div>
  )
}