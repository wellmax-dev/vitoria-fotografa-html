"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Camera, Heart, Users, Award, Menu, X, Star, Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react"

export default function PhotographyWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState("todos")
  const [scrolled, setScrolled] = useState(false)
  const [stats, setStats] = useState({ clients: 0, photos: 0, awards: 0 })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const animateStats = () => {
      const duration = 2000
      const steps = 60
      const increment = duration / steps

      let currentClients = 0
      let currentPhotos = 0
      let currentAwards = 0

      const interval = setInterval(() => {
        currentClients = Math.min(currentClients + 5, 300)
        currentPhotos = Math.min(currentPhotos + 167, 10000)
        currentAwards = Math.min(currentAwards + 1, 25)

        setStats({
          clients: currentClients,
          photos: currentPhotos,
          awards: currentAwards,
        })

        if (currentClients >= 300 && currentPhotos >= 10000 && currentAwards >= 25) {
          clearInterval(interval)
        }
      }, increment)
    }

    animateStats()
  }, [])

  const services = [
    {
      title: "Casamentos",
      description: "Capture cada momento especial do seu grande dia com elegância e emoção",
      icon: Heart,
    },
    {
      title: "Ensaios Fotográficos",
      description: "Sessões personalizadas para revelar sua essência e personalidade",
      icon: Camera,
    },
    {
      title: "Eventos Corporativos",
      description: "Cobertura profissional para eventos empresariais e conferências",
      icon: Users,
    },
    {
      title: "Fotografia de Produtos",
      description: "Imagens de alta qualidade para destacar seus produtos",
      icon: Award,
    },
    {
      title: "Retratos Profissionais",
      description: "Retratos corporativos e pessoais com qualidade excepcional",
      icon: Camera,
    },
    {
      title: "Fotografia Infantil",
      description: "Momentos únicos e espontâneos da infância preservados para sempre",
      icon: Heart,
    },
  ]

  const portfolio = [
    { id: 1, category: "casamento", image: "/elegant-wedding-ceremony.png" },
    { id: 2, category: "ensaio", image: "/professional-portrait-photoshoot.jpg" },
    { id: 3, category: "evento", image: "/corporate-event-networking.png" },
    { id: 4, category: "casamento", image: "/wedding-couple-romantic.jpg" },
    { id: 5, category: "ensaio", image: "/outdoor-fashion-photoshoot.jpg" },
    { id: 6, category: "evento", image: "/business-conference-photography.jpg" },
  ]

  const testimonials = [
    {
      name: "Ana Silva",
      text: "Vitória capturou nosso casamento de forma mágica! Cada foto conta uma história.",
      rating: 5,
    },
    {
      name: "Carlos Mendes",
      text: "Profissionalismo impecável. As fotos do nosso evento corporativo ficaram incríveis!",
      rating: 5,
    },
    {
      name: "Mariana Costa",
      text: "Ensaio fotográfico maravilhoso! Me senti super confortável durante toda a sessão.",
      rating: 5,
    },
  ]

  const filteredPortfolio =
    activeFilter === "todos" ? portfolio : portfolio.filter((item) => item.category === activeFilter)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-md" : "bg-transparent"}`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Vitória Resinente</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors">
                Início
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-blue-600 transition-colors">
                Sobre
              </a>
              <a href="#servicos" className="text-gray-700 hover:text-blue-600 transition-colors">
                Serviços
              </a>
              <a href="#portfolio" className="text-gray-700 hover:text-blue-600 transition-colors">
                Portfólio
              </a>
              <a href="#depoimentos" className="text-gray-700 hover:text-blue-600 transition-colors">
                Depoimentos
              </a>
              <a href="#contato">
                <Button className="bg-blue-600 hover:bg-blue-700">Contato</Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors">
                Início
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-blue-600 transition-colors">
                Sobre
              </a>
              <a href="#servicos" className="text-gray-700 hover:text-blue-600 transition-colors">
                Serviços
              </a>
              <a href="#portfolio" className="text-gray-700 hover:text-blue-600 transition-colors">
                Portfólio
              </a>
              <a href="#depoimentos" className="text-gray-700 hover:text-blue-600 transition-colors">
                Depoimentos
              </a>
              <a href="#contato">
                <Button className="bg-blue-600 hover:bg-blue-700 w-full">Contato</Button>
              </a>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight text-balance">
                Vitória Resinente
                <span className="block text-blue-600">Fotógrafa Profissional</span>
              </h1>
              <p className="text-xl text-gray-600 text-pretty">
                Transformando momentos em memórias eternas através da arte da fotografia
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Ver Portfólio
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
                >
                  Agendar Sessão
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img src="/professional-photographer.png" alt="Vitória Resinente" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-xl shadow-xl">
                <p className="text-3xl font-bold">10+</p>
                <p className="text-sm">Anos de Experiência</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">{stats.clients}+</p>
              <p className="text-blue-100">Clientes Satisfeitos</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">{stats.photos.toLocaleString()}+</p>
              <p className="text-blue-100">Fotos Capturadas</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">{stats.awards}+</p>
              <p className="text-blue-100">Prêmios Conquistados</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">Sobre Mim</h2>
            <p className="text-lg text-gray-600 text-pretty">
              Sou Vitória Resinente, fotógrafa profissional com mais de 10 anos de experiência em capturar momentos
              únicos e emocionantes. Minha paixão é contar histórias através das lentes, transformando cada sessão em
              uma experiência memorável.
            </p>
            <p className="text-lg text-gray-600 text-pretty">
              Especializada em casamentos, ensaios fotográficos e eventos corporativos, trabalho com dedicação para
              garantir que cada imagem reflita a essência e a emoção do momento. Meu objetivo é criar fotografias que
              você vai querer guardar para sempre.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Serviços</h2>
            <p className="text-lg text-gray-600">Soluções fotográficas personalizadas para cada necessidade</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300 border-none">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <service.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Portfólio</h2>
            <p className="text-lg text-gray-600 mb-8">Alguns dos meus trabalhos recentes</p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                variant={activeFilter === "todos" ? "default" : "outline"}
                onClick={() => setActiveFilter("todos")}
                className={
                  activeFilter === "todos"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border-blue-600 text-blue-600 hover:bg-blue-50"
                }
              >
                Todos
              </Button>
              <Button
                variant={activeFilter === "casamento" ? "default" : "outline"}
                onClick={() => setActiveFilter("casamento")}
                className={
                  activeFilter === "casamento"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border-blue-600 text-blue-600 hover:bg-blue-50"
                }
              >
                Casamentos
              </Button>
              <Button
                variant={activeFilter === "ensaio" ? "default" : "outline"}
                onClick={() => setActiveFilter("ensaio")}
                className={
                  activeFilter === "ensaio"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border-blue-600 text-blue-600 hover:bg-blue-50"
                }
              >
                Ensaios
              </Button>
              <Button
                variant={activeFilter === "evento" ? "default" : "outline"}
                onClick={() => setActiveFilter("evento")}
                className={
                  activeFilter === "evento"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border-blue-600 text-blue-600 hover:bg-blue-50"
                }
              >
                Eventos
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolio.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={`Portfolio ${item.id}`}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white font-semibold capitalize">{item.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Depoimentos</h2>
            <p className="text-lg text-gray-600">O que meus clientes dizem</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 italic">&ldquo;{testimonial.text}&rdquo;</p>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Entre em Contato</h2>
              <p className="text-lg text-gray-600">Vamos criar algo incrível juntos</p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Telefone</h3>
                    <p className="text-gray-600">(11) 98765-4321</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">contato@vitoriaresinente.com.br</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Localização</h3>
                    <p className="text-gray-600">São Paulo, SP - Brasil</p>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                  >
                    <Instagram className="h-6 w-6 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                  >
                    <Facebook className="h-6 w-6 text-white" />
                  </a>
                </div>
              </div>
              <Card className="border-none shadow-lg">
                <CardContent className="p-6">
                  <form className="space-y-4">
                    <div>
                      <Input placeholder="Seu Nome" className="border-gray-300" />
                    </div>
                    <div>
                      <Input type="email" placeholder="Seu Email" className="border-gray-300" />
                    </div>
                    <div>
                      <Input placeholder="Assunto" className="border-gray-300" />
                    </div>
                    <div>
                      <Textarea placeholder="Sua Mensagem" rows={4} className="border-gray-300" />
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Enviar Mensagem</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Camera className="h-6 w-6 text-blue-400" />
                <span className="text-lg font-bold">Vitória Resinente</span>
              </div>
              <p className="text-gray-400">
                Fotógrafa profissional especializada em capturar momentos únicos e emocionantes.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Links Rápidos</h3>
              <div className="space-y-2">
                <a href="#inicio" className="block text-gray-400 hover:text-blue-400 transition-colors">
                  Início
                </a>
                <a href="#sobre" className="block text-gray-400 hover:text-blue-400 transition-colors">
                  Sobre
                </a>
                <a href="#servicos" className="block text-gray-400 hover:text-blue-400 transition-colors">
                  Serviços
                </a>
                <a href="#portfolio" className="block text-gray-400 hover:text-blue-400 transition-colors">
                  Portfólio
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Horário de Atendimento</h3>
              <div className="space-y-2 text-gray-400">
                <p>Segunda - Sexta: 9h - 18h</p>
                <p>Sábado: 10h - 16h</p>
                <p>Domingo: Fechado</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Vitória Resinente Fotógrafa Profissional. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
