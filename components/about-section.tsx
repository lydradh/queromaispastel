import { Heart, Users, Sparkles, Award } from "lucide-react"

const features = [
  {
    icon: Heart,
    title: "Feito com Amor",
    description: "Cada pastel e preparado com dedicacao e carinho, como se fosse para a nossa familia.",
    color: "bg-rose-500/10 text-rose-500",
  },
  {
    icon: Sparkles,
    title: "Ingredientes Frescos",
    description: "Usamos apenas ingredientes de primeira qualidade, selecionados diariamente.",
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    icon: Users,
    title: "Ambiente Familiar",
    description: "Um espaco acolhedor para voce aproveitar com amigos e familia.",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Award,
    title: "Tradicao e Qualidade",
    description: "Anos de experiencia garantindo o sabor que voce merece.",
    color: "bg-emerald-500/10 text-emerald-500",
  },
]

const stats = [
  { value: "8k+", label: "Seguidores" },
  { value: "5", label: "Estrelas", suffix: true },
  { value: "100%", label: "Satisfacao" },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              <span className="text-sm font-medium text-secondary">Nossa Historia</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight">
              Mais que uma pastelaria, uma{" "}
              <span className="text-primary relative inline-block">
                experiencia
                <svg className="absolute -bottom-1 left-0 w-full h-2 text-primary/30" viewBox="0 0 200 8" preserveAspectRatio="none">
                  <path d="M0,4 Q50,0 100,4 T200,4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            
            <div className="space-y-5 text-muted-foreground text-lg leading-relaxed mb-10">
              <p>
                A <strong className="text-foreground font-semibold">Quero Mais Pastel</strong> nasceu do sonho de 
                oferecer aos moradores de Chapeco o verdadeiro sabor do pastel brasileiro: massa 
                crocante por fora, macia por dentro, e recheios que transbordam sabor.
              </p>
              <p>
                Nossa paixao esta em cada detalhe, desde a selecao dos ingredientes ate o momento 
                em que entregamos o pastel quentinho na sua mao.
              </p>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 md:gap-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <p className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</p>
                    {stat.suffix && <Star className="w-6 h-6 text-primary fill-primary" />}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-3xl p-6 hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif font-bold text-xl text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Star({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}
