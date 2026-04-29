import Link from "next/link"
import Image from "next/image"
import { Instagram, Heart, MapPin, Clock } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1a1207] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-14 h-14 bg-primary rounded-full flex items-center justify-center overflow-hidden">
                <Image
                  src="/Captura de tela 2026-04-12 193359.png"
                  alt="Quero Mais Pastel Logo"
                  width={56}
                  height={56}
                  className="object-contain p-1"
                />
              </div>
              <span className="font-serif font-bold text-2xl text-white">
                Quero Mais Pastel
              </span>
            </Link>
            <p className="text-white/60 leading-relaxed">
              O melhor pastel de Chapeco, feito com amor e ingredientes de qualidade.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-primary">Links Rapidos</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#inicio" className="text-white/60 hover:text-primary transition-colors">
                Inicio
              </Link>
              <Link href="/CARDÁPIO QUERO MAIS PASTEL 03.2026.pdf" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition-colors">
                Cardapio
              </Link>
              <Link href="#sobre" className="text-white/60 hover:text-primary transition-colors">
                Sobre Nos
              </Link>
              <Link href="#contato" className="text-white/60 hover:text-primary transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-primary">Horarios</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Seg a Sex: 10h30 - 22h</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Sabado: 17h30 - 22h</span>
              </div>
              <div className="flex items-center gap-3 text-white/40">
                <Clock className="w-4 h-4 text-white/30 shrink-0" />
                <span>Domingo: Fechado</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-primary">Endereco</h4>
            <div className="flex items-start gap-3 text-white/60 mb-6">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
              <div>
                <p>Rua Joao XXIII, 68d</p>
                <p>Bairro Saic</p>
                <p>Chapeco - SC, 89802-180</p>
              </div>
            </div>
            <Link 
              href="https://instagram.com/queromaispasteloficial"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-white/60 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Instagram className="w-5 h-5 text-white" />
              </div>
              <span>@queromaispasteloficial</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            {currentYear} Quero Mais Pastel. Todos os direitos reservados.
          </p>
          <p className="text-sm text-white/40 flex items-center gap-2">
            Feito com <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> em Chapeco
          </p>
        </div>
      </div>
    </footer>
  )
}
