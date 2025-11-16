"use client"

import { useState } from "react"
import { Play, Check, Star, Moon, Volume2, Clock, Sparkles, Heart, ChevronRight, Menu, X } from "lucide-react"

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">("monthly")

  const features = [
    {
      icon: Volume2,
      title: "Biblioteca Completa de Sons",
      description: "Acesso a mais de 50 sons relaxantes, incluindo natureza, música e ruídos coloridos",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Heart,
      title: "Playlists Personalizadas",
      description: "Crie e organize suas próprias playlists para diferentes momentos do dia",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Sparkles,
      title: "Interpretador de Sonhos",
      description: "Descubra o significado dos seus sonhos com nosso dicionário completo",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Clock,
      title: "Temporizador Inteligente",
      description: "Configure sessões de relaxamento com notificações automáticas",
      color: "from-orange-500 to-red-500"
    }
  ]

  const testimonials = [
    {
      name: "Maria Silva",
      role: "Executiva",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      rating: 5,
      text: "Mudou completamente minha rotina de sono. Durmo melhor e acordo mais disposta!"
    },
    {
      name: "João Santos",
      role: "Estudante",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      rating: 5,
      text: "Perfeito para estudar e relaxar. Os sons da natureza me ajudam a focar muito mais."
    },
    {
      name: "Ana Costa",
      role: "Terapeuta",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      rating: 5,
      text: "Recomendo para todos os meus pacientes. Uma ferramenta incrível para bem-estar mental."
    }
  ]

  const plans = {
    monthly: {
      basic: { price: "20,00", period: "/mês" },
      premium: { price: "39,90", period: "/mês" },
      family: { price: "59,90", period: "/mês" }
    },
    yearly: {
      basic: { price: "199,00", period: "/ano", save: "Economize 17%" },
      premium: { price: "399,00", period: "/ano", save: "Economize 17%" },
      family: { price: "599,00", period: "/ano", save: "Economize 17%" }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-2 rounded-2xl">
                <Moon className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Relaxa & Sonha</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Recursos</a>
              <a href="#benefits" className="text-gray-300 hover:text-white transition-colors">Benefícios</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Preços</a>
              <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">Depoimentos</a>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <button className="px-6 py-2 text-white hover:text-blue-300 transition-colors">
                Entrar
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all hover:scale-105">
                Começar Grátis
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a href="#features" className="block text-gray-300 hover:text-white transition-colors">Recursos</a>
              <a href="#benefits" className="block text-gray-300 hover:text-white transition-colors">Benefícios</a>
              <a href="#pricing" className="block text-gray-300 hover:text-white transition-colors">Preços</a>
              <a href="#testimonials" className="block text-gray-300 hover:text-white transition-colors">Depoimentos</a>
              <button className="w-full px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium">
                Começar Grátis
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Mais de 100.000 usuários relaxando melhor</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Durma Melhor,
                <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Viva Melhor
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Transforme suas noites com sons relaxantes, meditações guiadas e ferramentas de bem-estar. 
                Melhore sua qualidade de sono e saúde mental hoje mesmo.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold text-lg shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all hover:scale-105 flex items-center justify-center gap-2">
                  Começar Gratuitamente
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                  <Play className="w-5 h-5" />
                  Ver Demonstração
                </button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-400">4.9/5 de 12.000+ avaliações</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1511295742362-92c96b1cf484?w=600&h=800&fit=crop" 
                  alt="Pessoa relaxando"
                  className="rounded-2xl w-full h-auto shadow-2xl"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl" />
              <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Tudo que você precisa para relaxar
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Recursos completos para melhorar sua qualidade de sono e bem-estar mental
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Por que escolher o Relaxa & Sonha?
              </h2>
              
              <div className="space-y-4">
                {[
                  "Sons de alta qualidade gravados profissionalmente",
                  "Funciona offline - relaxe em qualquer lugar",
                  "Sem anúncios ou interrupções",
                  "Atualizações constantes com novos conteúdos",
                  "Suporte técnico dedicado 24/7",
                  "Compatível com todos os dispositivos"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-lg text-gray-300">{benefit}</p>
                  </div>
                ))}
              </div>

              <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-semibold text-lg shadow-lg shadow-green-500/30 hover:shadow-xl transition-all hover:scale-105">
                Experimente Agora
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=500&fit=crop" 
                alt="Relaxamento"
                className="rounded-2xl shadow-2xl"
              />
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=500&fit=crop" 
                alt="Meditação"
                className="rounded-2xl shadow-2xl mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Escolha seu plano ideal
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Comece grátis por 7 dias. Cancele quando quiser.
            </p>

            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/20">
              <button
                onClick={() => setSelectedPlan("monthly")}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedPlan === "monthly"
                    ? "bg-white text-slate-900"
                    : "text-white hover:text-blue-300"
                }`}
              >
                Mensal
              </button>
              <button
                onClick={() => setSelectedPlan("yearly")}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedPlan === "yearly"
                    ? "bg-white text-slate-900"
                    : "text-white hover:text-blue-300"
                }`}
              >
                Anual
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Basic Plan */}
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Básico</h3>
              <p className="text-gray-400 mb-6">Para começar sua jornada</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">R$ {plans[selectedPlan].basic.price}</span>
                <span className="text-gray-400">{plans[selectedPlan].basic.period}</span>
                {plans[selectedPlan].basic.save && (
                  <div className="inline-block ml-2 px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                    {plans[selectedPlan].basic.save}
                  </div>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "20 sons relaxantes",
                  "3 playlists personalizadas",
                  "Temporizador básico",
                  "Interpretador de sonhos"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <Check className="w-5 h-5 text-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full px-6 py-3 bg-white/10 text-white rounded-full font-medium border border-white/20 hover:bg-white/20 transition-all">
                Começar Grátis
              </button>
            </div>

            {/* Premium Plan */}
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-8 border-2 border-blue-400/50 relative transform scale-105 shadow-2xl">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-full">
                Mais Popular
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
              <p className="text-gray-300 mb-6">Para relaxamento completo</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">R$ {plans[selectedPlan].premium.price}</span>
                <span className="text-gray-300">{plans[selectedPlan].premium.period}</span>
                {plans[selectedPlan].premium.save && (
                  <div className="inline-block ml-2 px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                    {plans[selectedPlan].premium.save}
                  </div>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "50+ sons relaxantes",
                  "Playlists ilimitadas",
                  "Temporizador avançado",
                  "Interpretador completo",
                  "Modo offline",
                  "Sem anúncios"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-white">
                    <Check className="w-5 h-5 text-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105">
                Começar Grátis
              </button>
            </div>

            {/* Family Plan */}
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Família</h3>
              <p className="text-gray-400 mb-6">Para toda a família relaxar</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">R$ {plans[selectedPlan].family.price}</span>
                <span className="text-gray-400">{plans[selectedPlan].family.period}</span>
                {plans[selectedPlan].family.save && (
                  <div className="inline-block ml-2 px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                    {plans[selectedPlan].family.save}
                  </div>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Tudo do Premium",
                  "Até 6 contas",
                  "Perfis individuais",
                  "Controle parental",
                  "Suporte prioritário"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <Check className="w-5 h-5 text-purple-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full px-6 py-3 bg-white/10 text-white rounded-full font-medium border border-white/20 hover:bg-white/20 transition-all">
                Começar Grátis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              O que nossos usuários dizem
            </h2>
            <p className="text-xl text-gray-400">
              Milhares de pessoas já transformaram suas noites
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Pronto para dormir melhor?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Junte-se a mais de 100.000 pessoas que já melhoraram sua qualidade de sono
              </p>
              <button className="px-10 py-5 bg-white text-blue-600 rounded-full font-bold text-lg shadow-2xl hover:shadow-white/50 transition-all hover:scale-105">
                Começar Gratuitamente Agora
              </button>
              <p className="text-blue-100 text-sm mt-4">
                7 dias grátis • Sem cartão de crédito • Cancele quando quiser
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-white/10 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-2 rounded-2xl">
                  <Moon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Relaxa & Sonha</span>
              </div>
              <p className="text-gray-400 text-sm">
                Transformando noites em experiências relaxantes desde 2024
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Produto</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Preços</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Download</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Atualizações</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Suporte</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Relaxa & Sonha. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
