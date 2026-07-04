import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronDown, Menu, X, Users, Wrench, TrendingUp, Briefcase, Code, Award, MapPin } from "lucide-react";


const CAROUSEL_SLIDES = [
  {
    title: "LOS MEJORES PRODUCTOS",
    subtitle: "Utilizamos productos de las mejores marcas asegurando al cliente un producto de máxima calidad"
  },
  {
    title: "TE DAMOS SOLUCIONES",
    subtitle: "Cada cliente es un mundo y cada cliente necesita su propia solución"
  },
  {
    title: "MEJORA DE RENTABILIDAD",
    subtitle: "Tu negocio más rentable. El control de materiales y la eficiencia como base"
  },
  {
    title: "EXPERTOS EN PINTURA",
    subtitle: "Dedicados a la distribución de todo tipo de productos para talleres de plancha y pintura. Expertos, porque llevamos muchos años trabajando e innovando en el sector de la automoción."
  },
  {
    title: "ESPECIALISTAS EN PINTURA PARA EL AUTOMÓVIL",
    subtitle: "En Mont-rec disponemos de una gama más amplia de productos y soluciones de pintura para su taller. Ponemos a tu disposición un equipo de profesionales altamente cualificado orientado en la consecución de dos objetivos principales: Proporcionar soluciones y Mejorar la rentabilidad de nuestros clientes"
  }
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border shadow-md py-4" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="font-serif text-2xl font-bold tracking-wider text-primary">
            MONTREC <span className="text-foreground text-sm font-sans tracking-widest font-normal uppercase hidden sm:inline-block ml-2">Automoción S.L.</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide uppercase">
            <button onClick={() => scrollTo("inicio")} className="hover:text-primary transition-colors">Inicio</button>
            <button onClick={() => scrollTo("quienes-somos")} className="hover:text-primary transition-colors">Quiénes Somos</button>
            <button onClick={() => scrollTo("servicios")} className="hover:text-primary transition-colors">Servicios</button>
            <button onClick={() => scrollTo("marcas")} className="hover:text-primary transition-colors">Nuestras Marcas</button>
            <button onClick={() => scrollTo("zonas")} className="hover:text-primary transition-colors">Zonas</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border flex flex-col py-4 px-6 space-y-4">
            <button onClick={() => scrollTo("inicio")} className="text-left font-medium hover:text-primary py-2 border-b border-border/50">Inicio</button>
            <button onClick={() => scrollTo("quienes-somos")} className="text-left font-medium hover:text-primary py-2 border-b border-border/50">Quiénes Somos</button>
            <button onClick={() => scrollTo("servicios")} className="text-left font-medium hover:text-primary py-2 border-b border-border/50">Servicios</button>
            <button onClick={() => scrollTo("marcas")} className="text-left font-medium hover:text-primary py-2 border-b border-border/50">Nuestras Marcas</button>
            <button onClick={() => scrollTo("zonas")} className="text-left font-medium hover:text-primary py-2">Zonas de Distribución</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="/logos/fachada.jpg" 
            alt="Fachada Montrec" 
            className="w-full h-full object-cover scale-105"
            style={{ filter: "blur(4px)" }}
          />
          <div className="absolute inset-0 bg-[#1C1C1C]/60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center mt-20">
          <div className="h-64 flex flex-col items-center justify-center">
            {CAROUSEL_SLIDES.map((slide, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: currentSlide === idx ? 1 : 0,
                  y: currentSlide === idx ? 0 : 20,
                  pointerEvents: currentSlide === idx ? "auto" : "none"
                }}
                transition={{ duration: 0.8 }}
                className="absolute w-full max-w-4xl mx-auto px-4"
              >
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 leading-tight drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-foreground/80 font-light max-w-3xl mx-auto drop-shadow">
                  {slide.subtitle}
                </p>
              </motion.div>
            ))}
          </div>
          
          <div className="flex justify-center space-x-3 mt-12">
            {CAROUSEL_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-12 h-1 transition-all duration-300 ${currentSlide === idx ? "bg-primary" : "bg-white/20"}`}
              />
            ))}
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-32 z-10"
        >
          <ChevronDown size={32} className="text-primary/70" />
        </motion.div>

        {/* Feature Callouts Band */}
        <div className="absolute bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border z-20">
          <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row gap-6 md:gap-12 justify-center">
            <div className="flex-1 max-w-md flex items-start gap-4">
              <Award className="text-primary flex-shrink-0" size={32} />
              <div>
                <h3 className="font-serif text-lg font-bold text-primary mb-1">GARANTÍA DE CALIDAD</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">Utilizamos productos de las mejores marcas asegurando al cliente un producto de máxima calidad</p>
              </div>
            </div>
            <div className="hidden md:block w-px bg-border"></div>
            <div className="flex-1 max-w-md flex items-start gap-4">
              <Users className="text-primary flex-shrink-0" size={32} />
              <div>
                <h3 className="font-serif text-lg font-bold text-primary mb-1">FORMACIÓN</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">Nuestros clientes reciben una formación personalizada según sus necesidades</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quienes Somos Section */}
      <section id="quienes-somos" className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-secondary font-semibold tracking-widest text-sm uppercase mb-3 block">Quiénes Somos</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">NUESTROS VALORES</h2>
              <div className="w-24 h-1 bg-secondary mx-auto mt-8"></div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-card p-10 h-full border border-border hover:border-primary/50 transition-colors group">
                <Users className="text-primary mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
                <h3 className="text-xl font-serif font-bold mb-4 text-foreground">EQUIPO HUMANO</h3>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  Es nuestro activo más valorado, se propone diariamente identificar las necesidades e inquietudes de nuestros clientes en sus negocios, para ofrecer la mejor solución para ellos, de acuerdo con nuestro amplio bagaje de experiencia, consolidado desde hace más de 20 años de permanencia en nuestro sector.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-card p-10 h-full border border-border hover:border-primary/50 transition-colors group">
                <Wrench className="text-primary mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
                <h3 className="text-xl font-serif font-bold mb-4 text-foreground">PROPORCIONAMOS SOLUCIONES</h3>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  Nuestro reto permanente, es PROPORCIONAR SOLUCIONES, más allá de la maquinaria o de nuestros productos, dedicados al tratamiento, pintado y reparación de vehículos. Cada cliente es un pequeño mundo complejo, al que contribuimos con nuestra aportación, para facilitar su trabajo y mejorar su rentabilidad.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="bg-card p-10 h-full border border-border hover:border-primary/50 transition-colors group">
                <TrendingUp className="text-primary mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
                <h3 className="text-xl font-serif font-bold mb-4 text-foreground">MEJORA DE RENTABILIDAD</h3>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  Por este motivo somos una empresa orientada, no solo a la comercialización de productos, sino también al asesoramiento integral, en cualquier materia, que nos ayude a conseguir nuestro principal objetivo: LA MEJORA DE RENTABILIDAD DEL NEGOCIO DE NUESTROS CLIENTES.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Servicios Section */}
      <section id="servicios" className="py-32 bg-[#151515] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-secondary/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-secondary font-semibold tracking-widest text-sm uppercase mb-3 block">Qué Hacemos</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">NUESTROS SERVICIOS</h2>
              <div className="w-24 h-1 bg-secondary mx-auto mt-8"></div>
            </div>
          </FadeIn>

          <div className="space-y-16">
            <FadeIn>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-16 h-16 bg-card flex items-center justify-center border border-primary/30 rounded-lg">
                    <Briefcase className="text-primary" size={32} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-4">TRABAJO EN EQUIPO</h3>
                  <p className="text-foreground/70 leading-relaxed text-lg max-w-4xl">
                    Nos adaptamos a las crecientes exigencias del mercado manteniendo procesos de mejora continua, mediante el trabajo en equipo y el apoyo de nuestros principales proveedores.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-16 h-16 bg-card flex items-center justify-center border border-primary/30 rounded-lg">
                    <Code className="text-primary" size={32} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-4">SOFTWARE PROPIO</h3>
                  <p className="text-foreground/70 leading-relaxed text-lg max-w-4xl">
                    Desarrollado por nuestros expertos informáticos, adaptado permanentemente a las necesidades del entorno, instalado en los talleres de nuestros clientes para que les permita gestionarlos con la máxima eficiencia. Nuestra constante vocación dirigida a la mejora de esta herramienta, hace que, a día de hoy, varios distribuidores de diversas marcas, e, incluso varios fabricantes, lo utilicen para dar servicio a sus clientes.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-16 h-16 bg-card flex items-center justify-center border border-primary/30 rounded-lg">
                    <TrendingUp className="text-primary" size={32} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-4">MÉTODO WIN WIN</h3>
                  <p className="text-foreground/70 leading-relaxed text-lg max-w-4xl">
                    Creación y desarrollo de nuevos sistemas de relación comercial con nuestros clientes. Somos firmes seguidores del método WIN WIN (para que nosotros ganemos, debemos de conseguir que nuestro cliente también gane). Nuestro sistema denominado Margen Garantizado, es un claro ejemplo de esta filosofía.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Marcas Section */}
      <section id="marcas" className="py-32 bg-background border-y border-border/50">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-secondary font-semibold tracking-widest text-sm uppercase mb-3 block">Calidad Asegurada</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">NUESTRAS MARCAS</h2>
              <p className="text-foreground/80 leading-relaxed text-lg">
                Nos preocupa la calidad de nuestros productos, y siempre buscamos ofrecer lo mejor a nuestros clientes. Por eso, en Mont-Rec trabajamos con marcas líderes en el sector, referencia en calidad, diseño e innovación.
              </p>
            </div>
          </FadeIn>

          <div className="mb-20">
            <FadeIn>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-8 text-center border-b border-border pb-4">DISTRIBUIDORES EXCLUSIVOS</h3>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <FadeIn delay={0.1}>
                <a href="https://www.glasurit.com" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="bg-card py-12 px-8 flex items-center justify-center border border-border hover:border-primary transition-all duration-300 min-h-[120px]">
                    <img
                      src="/logos/glasurit.png"
                      alt="Glasurit"
                      className="max-h-16 max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </a>
              </FadeIn>
              <FadeIn delay={0.2}>
                <a href="https://www.zaphiropaint.com" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="bg-card py-12 px-8 flex items-center justify-center border border-border hover:border-primary transition-all duration-300 min-h-[120px]">
                    <img src="/logos/zaphiro.jpg" alt="Zaphiro" className="max-h-16 max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </a>
              </FadeIn>
            </div>
          </div>

          <div>
            <FadeIn>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-8 text-center border-b border-border pb-4">DISTRIBUIDORES OFICIALES</h3>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FadeIn delay={0.1}>
                <a href="https://www.nortonabrasives.com" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="bg-card py-10 px-6 flex items-center justify-center border border-border hover:border-primary transition-all duration-300 min-h-[100px]">
                    <img src="/logos/norton.png" alt="Norton" className="max-h-14 max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </a>
              </FadeIn>
              <FadeIn delay={0.2}>
                <a href="https://www.iwata-airbrush.com" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="bg-card py-10 px-6 flex items-center justify-center border border-border hover:border-primary transition-all duration-300 min-h-[100px]">
                    <img src="/logos/iwata.png" alt="Iwata" className="max-h-14 max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </a>
              </FadeIn>
              <FadeIn delay={0.3}>
                <a href="https://www.devilbiss.com" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="bg-card py-10 px-6 flex items-center justify-center border border-border hover:border-primary transition-all duration-300 min-h-[100px]">
                    <img src="/logos/devilbiss.png" alt="DeVilbiss" className="max-h-14 max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </a>
              </FadeIn>
              <FadeIn delay={0.4}>
                <a href="https://www.akzonobel.com" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="bg-card py-10 px-6 flex items-center justify-center border border-border hover:border-primary transition-all duration-300 min-h-[100px]">
                    <img src="/logos/salcomix.png" alt="Akzo Salcomix" className="max-h-14 max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </a>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Zonas de Distribución Section */}
      <section id="zonas" className="py-32 bg-[#151515] relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <FadeIn>
              <span className="text-secondary font-semibold tracking-widest text-sm uppercase mb-3 block">Alcance</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">ZONAS DE DISTRIBUCIÓN</h2>
              <p className="text-foreground/80 leading-relaxed text-lg mb-8">
                Llegamos a donde su taller nos necesite. Con una logística ágil y especializada, cubrimos un amplio territorio nacional, asegurando que los materiales críticos lleguen en tiempo y forma a su negocio. 
              </p>
              <ul className="space-y-4 mb-10 text-foreground/90">
                <li className="flex items-center gap-3"><MapPin className="text-secondary" size={20} /> Envíos rápidos y seguros</li>
                <li className="flex items-center gap-3"><MapPin className="text-secondary" size={20} /> Asesoramiento en ruta</li>
                <li className="flex items-center gap-3"><MapPin className="text-secondary" size={20} /> Atención personalizada por zonas</li>
              </ul>
              <button className="bg-primary text-primary-foreground px-8 py-4 font-bold tracking-wide hover:bg-primary/90 transition-colors rounded-sm uppercase text-sm">
                Contáctanos
              </button>
            </FadeIn>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center">
            <FadeIn delay={0.2}>
              <div className="relative w-full aspect-square max-w-md border border-border bg-card/50 flex items-center justify-center p-8 overflow-hidden rounded-full">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0,transparent_70%)]"></div>
                {/* Abstract representation of connection/network since a real map SVG would be massive */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute border border-primary/20 rounded-full"
                      style={{ width: `${(i + 1) * 20}%`, height: `${(i + 1) * 20}%` }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
                    />
                  ))}
                  <MapPin size={48} className="text-primary relative z-10" />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-16 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-primary mb-4">MONTREC AUTOMOCIÓN S.L.</h2>
            <p className="text-foreground/60 max-w-md mx-auto">
              Distribuidores de productos para talleres de plancha y pintura
            </p>
          </div>
          <div className="w-24 h-px bg-border mx-auto mb-8"></div>
          <p className="text-sm text-foreground/40">
            © {new Date().getFullYear()} MONTREC AUTOMOCIÓN S.L. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
