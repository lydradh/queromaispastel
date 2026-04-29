"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Camera } from "lucide-react"

const categories = [
  "Tradicionais",
  "Especiais",
  "Doces",
  "Bebidas",
  "Bordas",
  "Adicionais",
  "Porções",
]

const menuItems = [
  {
    id: 1,
    category: "Tradicionais",
    title: "Carne",
    description: "Pastel tradicional recheado com carne temperada.",
    priceSmall: "12,00",
    priceLarge: "18,00",
  },
  {
    id: 2,
    category: "Tradicionais",
    title: "Frango",
    description: "Pastel recheado com frango desfiado e temperos.",
    priceSmall: "12,00",
    priceLarge: "18,00",
  },
  {
    id: 3,
    category: "Tradicionais",
    title: "Queijo",
    description: "Pastel cremoso de queijo minas fresco.",
    priceSmall: "12,00",
    priceLarge: "18,00",
  },
  {
    id: 4,
    category: "Tradicionais",
    title: "Presunto e Queijo",
    description: "Pastel clássico com presunto e queijo gratinado.",
    priceSmall: "12,00",
    priceLarge: "18,00",
  },
  {
    id: 5,
    category: "Tradicionais",
    title: "Vento",
    description: "Pastel leve com recheio saboroso e econômico.",
    priceSmall: "8,00",
    priceLarge: "12,00",
  },
  {
    id: 6,
    category: "Tradicionais",
    title: "Pizza",
    description: "Pastel de pizza com mussarela, tomate e orégano.",
    priceSmall: "12,00",
    priceLarge: "18,00",
  },
  {
    id: 7,
    category: "Especiais",
    title: "Calabresa",
    description: "Pastel especial com calabresa picante e queijo.",
    priceSmall: "14,00",
    priceLarge: "20,00",
  },
  {
    id: 8,
    category: "Doces",
    title: "Chocolate",
    description: "Pastel doce com recheio de chocolate derretido.",
    priceSmall: "12,00",
    priceLarge: "18,00",
  },
  {
    id: 9,
    category: "Bebidas",
    title: "Refrigerante",
    description: "Lata de refrigerante gelado para acompanhar seu pedido.",
    priceSmall: "6,00",
    priceLarge: "10,00",
  },
  {
    id: 10,
    category: "Bordas",
    title: "Borda de Cheddar",
    description: "Borda recheada com cheddar cremoso.",
    priceSmall: "5,00",
    priceLarge: "8,00",
  },
  {
    id: 11,
    category: "Adicionais",
    title: "Queijo Extra",
    description: "Adicione uma dose extra de queijo ao pastel.",
    priceSmall: "4,00",
    priceLarge: "6,00",
  },
  {
    id: 12,
    category: "Porções",
    title: "Porção de Fritas",
    description: "Porção de batata frita crocante para compartilhar.",
    priceSmall: "14,00",
    priceLarge: "18,00",
  },
]

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("Tradicionais")
  const filteredItems = menuItems.filter((item) => item.category === activeCategory)

  return (
    <section id="cardapio" className="py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <Camera className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Cardápio</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Cardápio
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Selecione os itens para adicionar ao pedido.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                activeCategory === category
                  ? "bg-primary text-white border-primary"
                  : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="border-0 bg-card shadow-lg rounded-[2rem]">
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                </div>
                <div className="flex flex-wrap gap-3 items-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">
                    P R$ {item.priceSmall}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-2 text-sm font-semibold text-secondary">
                    G R$ {item.priceLarge}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
