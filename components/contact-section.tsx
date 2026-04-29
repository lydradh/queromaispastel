import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Instagram, Navigation } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contato" className="py-24 md:py-32 bg-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      {/* Decorative Circles */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-secondary-foreground">Venha nos visitar</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Onde nos encontrar
          </h2>
          <p className="text-secondary-foreground/70 text-lg md:text-xl">
            Estamos esperando voce com pasteis quentinhos e um atendimento especial!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Address Card */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 group">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-secondary-foreground mb-4">
              Endereco
            </h3>
            <p className="text-secondary-foreground/80 leading-relaxed mb-6">
              Rua Joao XXIII, 68d<br />
              Bairro Saic<br />
              Chapeco - SC<br />
              CEP: 89802-180
            </p>
            <Button 
              asChild 
              className="w-full bg-white/10 hover:bg-white/20 text-secondary-foreground border border-white/20 rounded-full py-6"
            >
              <Link 
                href="https://www.google.com/maps/search/?api=1&query=Rua+Joao+XXIII+68d+Saic+Chapeco+SC"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="w-4 h-4 mr-2" />
                Ver no Mapa
              </Link>
            </Button>
          </div>

          {/* Hours Card */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 group">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Clock className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-secondary-foreground mb-4">
              Horarios
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="text-secondary-foreground/70">Segunda a Sexta</span>
                <span className="font-bold text-secondary-foreground bg-white/10 px-3 py-1 rounded-full text-sm">10h30 - 22h</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="text-secondary-foreground/70">Sabado</span>
                <span className="font-bold text-secondary-foreground bg-white/10 px-3 py-1 rounded-full text-sm">17h30 - 22h</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-secondary-foreground/70">Domingo</span>
                <span className="font-bold text-secondary-foreground/50 bg-white/5 px-3 py-1 rounded-full text-sm">Fechado</span>
              </div>
            </div>
          </div>

          {/* Social Card */}
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm border border-primary/20 rounded-3xl p-8 hover:from-primary/25 hover:to-primary/10 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Instagram className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-secondary-foreground mb-4">
              Siga-nos
            </h3>
            <p className="text-secondary-foreground/80 mb-6">
              Acompanhe nosso dia a dia, promocoes e novidades no Instagram!
            </p>
            <Button 
              asChild 
              className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 hover:opacity-90 text-white rounded-full py-6 font-bold shadow-lg"
            >
              <Link 
                href="https://instagram.com/queromaispasteloficial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="w-4 h-4 mr-2" />
                @queromaispasteloficial
              </Link>
            </Button>
            <div className="mt-4 text-center">
              <p className="text-sm text-secondary-foreground/50">
                8.226 seguidores
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
