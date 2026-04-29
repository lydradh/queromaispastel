"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const checkIfOpen = () => {
      const now = new Date()
      const day = now.getDay()
      const hour = now.getHours()
      const minutes = now.getMinutes()
      const currentTime = hour + minutes / 60

      if (day === 0) {
        setIsOpen(false)
      } else if (day === 6) {
        setIsOpen(currentTime >= 17.5 && currentTime < 22)
      } else {
        setIsOpen(currentTime >= 10.5 && currentTime < 22)
      }
    }

    checkIfOpen()
    const interval = setInterval(checkIfOpen, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-16 md:pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-pastel.jpg"
          alt="Pastel crocante e delicioso"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C1810]/95 via-[#2C1810]/75 to-[#2C1810]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/60 via-transparent to-[#2C1810]/20" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 ${isOpen ? 'bg-green-500/20 border-green-500/40' : 'bg-red-500/20 border-red-500/40'} border backdrop-blur-sm rounded-full px-5 py-2.5 mb-8`}>
            <span className={`w-2.5 h-2.5 ${isOpen ? 'bg-green-500' : 'bg-red-500'} rounded-full animate-pulse`} />
            <span className="text-sm font-medium text-white">
              {isOpen ? 'Aberto agora' : 'Fechado no momento'}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[1.1]">
            O melhor pastel de{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary">Chapeco</span>
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/40" viewBox="0 0 200 12" preserveAspectRatio="none">
                <path d="M0,8 Q50,0 100,8 T200,8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            esta aqui!
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl md:text-2xl text-white/80 mb-10 max-w-2xl leading-relaxed">
            Massa crocante, recheios generosos e aquele sabor que voce so encontra na{" "}
            <strong className="text-primary font-semibold">Quero Mais Pastel</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-secondary font-bold text-lg px-10 py-7 rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Link href="/CARDÁPIO QUERO MAIS PASTEL 03.2026.pdf" target="_blank" rel="noopener noreferrer">
                Ver Cardapio
              </Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline" 
              className="border-2 border-white/30 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:border-white/50 font-semibold text-lg px-10 py-7 rounded-full transition-all duration-300"
            >
              <Link href="#contato">
                Como Chegar
              </Link>
            </Button>
          </div>

          {/* Info Cards */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/10">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-xs text-white/60 uppercase tracking-wider">Segunda a Sexta</p>
                <p className="font-bold text-white text-lg">10h30 as 22h</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/10">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-xs text-white/60 uppercase tracking-wider">Sabado</p>
                <p className="font-bold text-white text-lg">17h30 as 22h</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <Link href="#cardapio" className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors">
          <span className="text-xs uppercase tracking-widest">Explorar</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </Link>
      </div>
    </section>
  )
}
