"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "/CARDÁPIO QUERO MAIS PASTEL 03.2026.pdf", label: "Cardapio", target: "_blank" },
    { href: "#sobre", label: "Sobre" },
    { href: "#contato", label: "Contato" },
  ]

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 bg-primary rounded-full flex items-center justify-center overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/Captura de tela 2026-04-12 193359.png"
                alt="Quero Mais Pastel Logo"
                width={48}
                height={48}
                className="object-contain p-1"
              />
            </div>
            <div className="hidden sm:block">
              <span className={`font-serif font-bold text-xl transition-colors duration-300 ${isScrolled ? 'text-foreground' : 'text-white'}`}>
                Quero Mais Pastel
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  isScrolled 
                    ? "text-foreground/70 hover:text-primary hover:bg-primary/10" 
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="https://instagram.com/queromaispasteloficial"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                isScrolled 
                  ? "text-foreground/70 hover:text-primary hover:bg-primary/10" 
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              <Instagram className="w-5 h-5" />
            </Link>
            <Button 
              asChild 
              className="bg-primary hover:bg-primary/90 text-secondary font-bold rounded-full px-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/CARDÁPIO QUERO MAIS PASTEL 03.2026.pdf" target="_blank" rel="noopener noreferrer">
                Ver Cardapio
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              isScrolled ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-0 top-20 bg-background/98 backdrop-blur-lg transition-all duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="container mx-auto px-4 py-8 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/80 hover:text-primary hover:bg-primary/10 transition-colors font-medium py-4 px-4 rounded-xl text-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-4 pt-6 mt-4 border-t border-border">
            <Link
              href="https://instagram.com/queromaispasteloficial"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center text-white"
            >
              <Instagram className="w-6 h-6" />
            </Link>
            <Button asChild className="bg-primary hover:bg-primary/90 text-secondary font-bold flex-1 rounded-full py-6">
              <Link href="/CARDÁPIO QUERO MAIS PASTEL 03.2026.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)}>
                Ver Cardapio
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
