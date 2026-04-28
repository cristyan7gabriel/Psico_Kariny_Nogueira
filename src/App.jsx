import React, { useEffect } from 'react';
import { ArrowRight, Leaf, Heart, Palette, Brain, Clock, MapPin, Phone, Instagram, ChevronDown, Star, Users, CalendarCheck, MessageCircle, Smile, Activity, Brush } from 'lucide-react';
import './index.css';

/* ════════════════════════════════════════════
   WAVE / DECORATIVE SVGs
   ════════════════════════════════════════════ */
const WaveTop = ({ fill = '#FCFBF7', className = '' }) => (
  <div className={`wave-separator ${className}`} style={{ transform: 'rotate(180deg)', top: '-1px', bottom: 'auto' }}>
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
      <path fill={fill} d="M0,64L60,58.7C120,53,240,43,360,48C480,53,600,75,720,80C840,85,960,75,1080,64C1200,53,1320,43,1380,37.3L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" />
    </svg>
  </div>
);

const WaveBottom = ({ fill = '#FCFBF7', className = '' }) => (
  <div className={`wave-separator ${className}`}>
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
      <path fill={fill} d="M0,32L80,42.7C160,53,320,75,480,74.7C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
    </svg>
  </div>
);

const OrganicBlob = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d="M420.5,338.5Q377,377,338.5,420.5Q300,464,248,437Q196,410,160.5,377Q125,344,104,297Q83,250,104.5,203.5Q126,157,163,125.5Q200,94,250,75.5Q300,57,345,84Q390,111,427,148.5Q464,186,451.5,243Q439,300,420.5,338.5Z"/>
  </svg>
);

const LeafDecor = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 5C50 5 90 30 90 60C90 85 72 95 50 95C28 95 10 85 10 60C10 30 50 5 50 5Z" fill="currentColor" opacity="0.08"/>
    <path d="M50 15C50 15 50 95 50 95" stroke="currentColor" strokeWidth="0.5" opacity="0.15"/>
    <path d="M50 30C50 30 35 50 25 60" stroke="currentColor" strokeWidth="0.3" opacity="0.1"/>
    <path d="M50 30C50 30 65 50 75 60" stroke="currentColor" strokeWidth="0.3" opacity="0.1"/>
    <path d="M50 50C50 50 30 65 20 75" stroke="currentColor" strokeWidth="0.3" opacity="0.1"/>
    <path d="M50 50C50 50 70 65 80 75" stroke="currentColor" strokeWidth="0.3" opacity="0.1"/>
  </svg>
);

/* ════════════════════════════════════════════
   INTERSECTION OBSERVER HOOK
   ════════════════════════════════════════════ */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

/* ════════════════════════════════════════════
   NAVIGATION
   ════════════════════════════════════════════ */
function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', href: '#home' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Especialidades', href: '#servicos' },
    { label: 'O Percurso', href: '#metodo' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-beige-light/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className={`font-serif text-xl md:text-2xl font-semibold tracking-wide transition-colors duration-300 ${scrolled ? 'text-graphite' : 'text-graphite'}`}>
              Kariny Nogueira
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.15em] font-medium text-graphite/70 hover:text-sage transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-sage after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={onOpenModal}
              className="ml-4 bg-graphite text-beige-light px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-graphite/90 transition-all duration-300 hover:shadow-lg hover:shadow-graphite/20"
            >
              Agendar Consulta
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`block w-6 h-[2px] bg-graphite transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
            <span className={`block w-6 h-[2px] bg-graphite transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-[2px] bg-graphite transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-beige-light/98 backdrop-blur-lg px-6 py-6 flex flex-col gap-4 border-t border-sage/10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm uppercase tracking-widest font-medium text-graphite/80 hover:text-sage transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenModal();
              }}
              className="mt-2 bg-graphite text-beige-light px-6 py-3 rounded-full text-xs uppercase tracking-widest font-semibold text-center hover:bg-graphite/90 transition-all"
            >
              Agendar Consulta
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

/* ════════════════════════════════════════════
   HERO SECTION
   ════════════════════════════════════════════ */
function HeroSection({ onOpenModal }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-beige-light overflow-hidden pt-20">
      <OrganicBlob className="absolute -right-32 -top-32 w-[500px] h-[500px] text-sage/[0.04] hidden md:block" />
      <OrganicBlob className="absolute -left-40 bottom-0 w-[400px] h-[400px] text-terracotta/[0.06] hidden md:block" />
      <LeafDecor className="absolute right-16 top-32 w-24 h-24 text-sage hidden lg:block animate-float" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">

          {/* Text content */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 pb-10 lg:pb-0">
            <div className="inline-flex items-center gap-2 bg-sage/[0.08] border border-sage/10 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-sage">Psicóloga & Psicanalista • CRP 09/9480</span>
            </div>

            <h1 className="font-serif text-[2.8rem] md:text-6xl lg:text-[5.5rem] leading-[1.05] mb-6 text-graphite break-words">
              Acolhimento,<br/> 
              <span className="italic text-sage">Psicanálise</span> e<br/> 
              Transformação
            </h1>

            <p className="text-base md:text-lg font-light text-graphite/70 max-w-lg leading-relaxed mb-8">
              Uma abordagem focada em clínica psicanalítica e psicopatologia para te guiar rumo ao autoconhecimento e uma vida mais leve. Presencial em Goiânia e Online.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={onOpenModal}
                className="group flex items-center justify-center gap-3 bg-graphite text-beige-light px-8 py-4 rounded-full font-semibold uppercase tracking-widest text-xs hover:bg-graphite/90 transition-all duration-300 shadow-lg shadow-graphite/20 hover:shadow-xl hover:shadow-graphite/30"
              >
                Agendar Consulta
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#sobre"
                className="group flex items-center justify-center gap-3 border-2 border-sage/20 text-sage px-8 py-4 rounded-full font-semibold uppercase tracking-widest text-xs hover:bg-sage/5 transition-all duration-300"
              >
                Saiba Mais
                <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-graphite/10">
              <div className="text-center">
                <p className="font-serif text-2xl md:text-3xl font-bold text-sage">Clínica</p>
                <p className="text-[9px] uppercase tracking-widest text-graphite/50 font-medium">Psicanalítica</p>
              </div>
              <div className="h-8 w-[1px] bg-graphite/10" />
              <div className="text-center">
                <p className="font-serif text-2xl md:text-3xl font-bold text-sage">Saúde</p>
                <p className="text-[9px] uppercase tracking-widest text-graphite/50 font-medium">Mental</p>
              </div>
              <div className="h-8 w-[1px] bg-graphite/10" />
              <div className="text-center">
                <p className="font-serif text-2xl md:text-3xl font-bold text-sage">Perícia</p>
                <p className="text-[9px] uppercase tracking-widest text-graphite/50 font-medium">Psicológica</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 relative order-1 lg:order-2 w-full max-w-md lg:max-w-lg">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-sage/10 to-terracotta/10 rounded-[40px] md:rounded-[60px] rotate-3" />
              <div className="absolute -inset-4 bg-gradient-to-tr from-beige-dark/5 to-transparent rounded-[40px] md:rounded-[60px] -rotate-2" />

              <img
                src="/fotos/Kariny1.png"
                alt="Kariny Nogueira - Psicóloga"
                className="relative w-full max-w-full aspect-[3/4] object-cover rounded-[30px] md:rounded-[50px] shadow-2xl shadow-graphite/10"
              />

              {/* Floating card overlay */}
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 md:p-5 shadow-xl border border-white/50 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-sage/10 rounded-full flex items-center justify-center">
                    <Activity className="w-5 h-5 text-sage" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-graphite">Psicanálise</p>
                    <p className="text-[10px] text-graphite/50">Cuidado & Escuta</p>
                  </div>
                </div>
              </div>

              {/* Floating card right */}
              <div className="absolute -top-2 -right-2 md:top-4 md:-right-6 bg-white/90 backdrop-blur-md rounded-2xl p-3 md:p-4 shadow-xl border border-white/50 animate-float" style={{ animationDelay: '-3s' }}>
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-terracotta" strokeWidth={1.5} />
                  <span className="text-[10px] font-semibold text-graphite uppercase tracking-wider">Acolhimento<br/>Especializado</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <WaveBottom fill="#E8E1D5" />
    </section>
  );
}

/* ════════════════════════════════════════════
   ABOUT SECTION
   ════════════════════════════════════════════ */
function AboutSection() {
  return (
    <section id="sobre" className="relative bg-beige py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <LeafDecor className="absolute left-8 top-12 w-20 h-20 text-sage opacity-40 hidden lg:block" />
      <OrganicBlob className="absolute -right-48 top-20 w-[500px] h-[500px] text-terracotta/[0.03] hidden md:block" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Image side */}
          <div className="flex-1 relative reveal-left w-full">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="absolute -inset-6 bg-sage/5 rounded-[50px] -rotate-3" />
              <img
                src="/fotos/Kariny2.png"
                alt="Kariny Nogueira"
                className="relative w-full max-w-full aspect-[4/5] object-cover rounded-[40px] shadow-xl"
              />
              {/* Experience badge */}
              <div className="absolute -bottom-6 right-4 md:right-0 bg-sage text-beige-light rounded-2xl p-5 shadow-xl">
                <p className="font-serif text-3xl font-bold">CRP</p>
                <p className="text-[10px] uppercase tracking-widest opacity-80">09/9480</p>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="flex-1 reveal-right">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-[1.5px] bg-sage" />
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-sage">Sobre Mim</span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] text-graphite mb-6 leading-[1.1] break-words">
              Olá, eu sou a{' '}
              <span className="italic text-sage">Kariny Nogueira</span>
            </h2>

            <p className="text-sm md:text-base font-light text-graphite/70 leading-relaxed mb-5">
              Psicóloga e Psicanalista (CRP 09/9480). Minha prática clínica é focada em oferecer um espaço ético e acolhedor para que você possa falar sobre suas angústias e elaborar questões profundas.
            </p>

            <p className="text-sm md:text-base font-light text-graphite/70 leading-relaxed mb-8">
              Especialista em Clínica Psicanalítica e Psicopatologia, atuo também como Assistente Perita Psicóloga. Para além do consultório, sou empreendedora e entusiasta do Crossfit, compreendendo a importância do movimento e do equilíbrio entre mente e corpo.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: <Activity className="w-5 h-5 text-sage" strokeWidth={1.5} />, text: 'Clínica Psicanalítica' },
                { icon: <Brain className="w-5 h-5 text-sage" strokeWidth={1.5} />, text: 'Psicopatologia' },
                { icon: <CalendarCheck className="w-5 h-5 text-sage" strokeWidth={1.5} />, text: 'Presencial & Online' },
                { icon: <Users className="w-5 h-5 text-sage" strokeWidth={1.5} />, text: 'Assistência Pericial' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-beige-light/80 rounded-xl px-4 py-3 border border-sage/5">
                  {item.icon}
                  <span className="text-xs font-medium text-graphite/80">{item.text}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/5562992043131?text=Ol%C3%A1%20Kariny%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20atendimento!"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 bg-graphite text-beige-light px-8 py-4 rounded-full font-semibold uppercase tracking-widest text-xs hover:bg-graphite/90 transition-all duration-300 shadow-lg shadow-graphite/20"
            >
              Fale Comigo
              <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
          </div>

        </div>
      </div>

      <WaveBottom fill="#FAF7F2" />
    </section>
  );
}

/* ════════════════════════════════════════════
   MARQUEE / INFINITE SCROLL TEXT
   ════════════════════════════════════════════ */
function MarqueeSection() {
  const items = ['Psicanálise', '•', 'Clínica Psicanalítica', '•', 'Psicopatologia', '•', 'Acolhimento', '•', 'Perícia Psicológica', '•'];
  return (
    <div className="bg-sage py-5 overflow-hidden relative">
      <div className="flex animate-ticker whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className={`font-serif text-xl md:text-2xl mx-4 ${item === '•' ? 'text-beige-light/50' : 'text-beige-light italic'}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════
   SERVICES SECTION
   ════════════════════════════════════════════ */
function ServicesSection() {
  const services = [
    {
      icon: <Activity className="w-8 h-8" strokeWidth={1.2} />,
      title: 'Clínica Psicanalítica',
      desc: 'Um espaço de fala livre, sem julgamentos, focado em compreender as raízes do sofrimento e permitir a reconstrução de sentidos.',
      accent: 'from-sage/10 to-beige/10',
    },
    {
      icon: <Brain className="w-8 h-8" strokeWidth={1.2} />,
      title: 'Psicopatologia',
      desc: 'Avaliação, escuta e cuidado direcionados a estados de angústia intensa, ansiedade, depressão e outros sofrimentos psíquicos.',
      accent: 'from-terracotta/10 to-beige/20',
    },
    {
      icon: <Users className="w-8 h-8" strokeWidth={1.2} />,
      title: 'Assistência Pericial',
      desc: 'Atuação como assistente técnica perita em processos das varas cível e de família, oferecendo amparo técnico e psicológico.',
      accent: 'from-beige/15 to-sage/5',
    },
    {
      icon: <Heart className="w-8 h-8" strokeWidth={1.2} />,
      title: 'Acolhimento Integral',
      desc: 'Um olhar que entende que corpo e mente estão interligados, valorizando o movimento e o equilíbrio na sua vida.',
      accent: 'from-terracotta/8 to-beige-dark/8',
    },
    {
      icon: <Smile className="w-8 h-8" strokeWidth={1.2} />,
      title: 'Autoconhecimento',
      desc: 'Investigação profunda sobre a própria história, permitindo que você assuma um novo posicionamento diante de seus desejos.',
      accent: 'from-beige/20 to-beige-light/50',
    },
    {
      icon: <CalendarCheck className="w-8 h-8" strokeWidth={1.2} />,
      title: 'Atendimento Híbrido',
      desc: 'Sessões online para todo o Brasil e presenciais no Centro Empresarial Sebba, em Goiânia, garantindo flexibilidade e conforto.',
      accent: 'from-sage/10 to-beige/5',
    },
  ];

  return (
    <section id="servicos" className="relative bg-beige-light py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <OrganicBlob className="absolute -left-32 top-20 w-[400px] h-[400px] text-terracotta/[0.04] hidden md:block" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 md:mb-20 reveal-up">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-[1.5px] bg-sage" />
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-sage">Especialidades</span>
            <div className="w-8 h-[1.5px] bg-sage" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] text-graphite mb-4 leading-tight">
            Cuidado focado <span className="italic text-sage">em você</span>
          </h2>
          <p className="text-sm md:text-base font-light text-graphite/60 max-w-xl mx-auto leading-relaxed">
            Abordagens especializadas para promover o seu bem-estar psíquico e autoconhecimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="reveal-up group relative bg-white rounded-3xl p-8 shadow-sm border border-graphite/[0.04] hover:shadow-xl hover:shadow-sage/[0.06] transition-all duration-500 hover:-translate-y-1 cursor-pointer overflow-hidden"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Gradient accent on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />

              <div className="relative">
                <div className="w-14 h-14 bg-sage/[0.08] rounded-2xl flex items-center justify-center text-sage mb-6 group-hover:bg-sage/[0.12] transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-graphite mb-3">{service.title}</h3>
                <p className="text-sm font-light text-graphite/60 leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <WaveBottom fill="#2D2926" />
    </section>
  );
}

/* ════════════════════════════════════════════
   METHOD SECTION
   ════════════════════════════════════════════ */
function MethodSection() {
  const steps = [
    {
      step: '01',
      title: 'Acolhimento',
      desc: 'Um primeiro contato para ouvir suas demandas, compreender o momento que você atravessa e explicar o método psicanalítico.',
    },
    {
      step: '02',
      title: 'Escuta Ativa',
      desc: 'Um espaço de fala livre onde, através da associação, identificamos padrões inconscientes e conflitos internos.',
    },
    {
      step: '03',
      title: 'Elaboração',
      desc: 'Processo profundo de dar sentido às vivências e sintomas, construindo novas formas de lidar com a própria história.',
    },
    {
      step: '04',
      title: 'Transformação',
      desc: 'Como resultado do percurso, a apropriação de si mesmo, alcançando maior clareza, autenticidade e qualidade de vida.',
    },
  ];

  return (
    <section id="metodo" className="relative bg-graphite py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0 topo-lines opacity-30" />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16 md:mb-20 reveal-up">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-[1.5px] bg-sage" />
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-sage">O Percurso</span>
            <div className="w-8 h-[1.5px] bg-sage" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] text-beige-light mb-4 leading-tight">
            Como funciona a <span className="italic text-sage">análise</span>
          </h2>
          <p className="text-sm md:text-base font-light text-beige-light/60 max-w-xl mx-auto leading-relaxed">
            Uma travessia guiada pela escuta ética e cuidadosa, rumo ao cerne das suas questões.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="reveal-up relative text-center group"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Step number */}
              <div className="font-serif text-6xl md:text-7xl font-bold text-beige-light/[0.08] mb-4 group-hover:text-beige-light/[0.15] transition-colors duration-500">
                {step.step}
              </div>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 right-0 translate-x-1/2 w-24 h-[1px] bg-beige-light/15" />
              )}

              <div className="w-3 h-3 bg-sage rounded-full mx-auto mb-6" />
              <h3 className="font-serif text-xl md:text-2xl text-beige-light mb-3">{step.title}</h3>
              <p className="text-sm font-light text-beige-light/60 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <WaveBottom fill="#FCFBF7" />
    </section>
  );
}

/* ════════════════════════════════════════════
   TESTIMONIALS SECTION
   ════════════════════════════════════════════ */
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'M. S.',
      text: 'O acompanhamento com a Kariny foi fundamental para eu entender minha ansiedade. A escuta atenta me ajudou a ver questões que eu nem imaginava que me afetavam tanto.',
      role: 'Paciente',
    },
    {
      name: 'L. C.',
      text: 'Iniciar a análise não é fácil, mas o profissionalismo e a condução ética da Kariny me deram muita segurança para explorar minha própria história. Sou muito grata.',
      role: 'Paciente',
    },
    {
      name: 'A. R.',
      text: 'Como perita, o trabalho da Kariny é impecável. O laudo psicológico elaborado trouxe clareza para a vara de família, sempre com um olhar técnico e empático.',
      role: 'Advogada',
    },
  ];

  return (
    <section id="depoimentos" className="relative bg-beige-light py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <OrganicBlob className="absolute -right-40 -bottom-40 w-[500px] h-[500px] text-terracotta/[0.04] hidden md:block" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 md:mb-20 reveal-up">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-[1.5px] bg-sage" />
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-sage">Depoimentos</span>
            <div className="w-8 h-[1.5px] bg-sage" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] text-graphite mb-4 leading-tight">
            A experiência da <span className="italic text-sage">Jornada</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="reveal-up bg-white rounded-3xl p-8 shadow-sm border border-charcoal/[0.04] flex flex-col hover:shadow-lg transition-shadow duration-500"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-sage fill-sage" />
                ))}
              </div>

              <p className="text-sm font-light text-graphite/70 leading-relaxed mb-6 flex-1 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-graphite/5">
                <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center">
                  <span className="font-serif text-sm font-bold text-sage">{t.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-graphite">{t.name}</p>
                  <p className="text-[10px] uppercase tracking-wider text-graphite/40 font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   CTA / APPOINTMENT SECTION
   ════════════════════════════════════════════ */
function CtaSection() {
  return (
    <section className="relative bg-beige py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-5xl mx-auto reveal-scale">
        <div className="relative bg-gradient-to-br from-sage to-sage-dark rounded-[30px] md:rounded-[40px] p-10 md:p-16 overflow-hidden text-center shadow-2xl shadow-sage/20">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-terracotta/10 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-beige-dark/10 rounded-full translate-y-1/3 -translate-x-1/4" />
          <LeafDecor className="absolute right-8 bottom-8 w-24 h-24 text-graphite/5 hidden md:block" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-graphite/5 border border-graphite/10 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-graphite/80">Pronta(o) para começar?</span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] text-beige-light mb-6 leading-tight max-w-2xl mx-auto">
              Dê o primeiro passo{' '}
              <span className="italic text-beige-light/70">para o seu bem-estar</span>
            </h2>

            <p className="text-sm md:text-base font-light text-beige-light/70 max-w-lg mx-auto leading-relaxed mb-10">
              Agende sua sessão para iniciarmos um processo psicanalítico. Atendimento presencial no Setor Nova Suiça (Goiânia) ou Online.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5562992043131?text=Ol%C3%A1%20Kariny%2C%20gostaria%20de%20agendar%20uma%20consulta!"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-beige-light text-graphite px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-beige-light/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Phone className="w-4 h-4" />
                Agendar via WhatsApp
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8 text-beige-light/50 text-xs font-medium">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Horários flexíveis mediante agendamento</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   CONTACT / LOCATION SECTION
   ════════════════════════════════════════════ */
function ContactSection() {
  return (
    <section id="contato" className="relative bg-beige-light py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 md:mb-20 reveal-up">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-[1.5px] bg-sage" />
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-sage">Localização & Contato</span>
            <div className="w-8 h-[1.5px] bg-sage" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] text-graphite mb-4 leading-tight">
            Onde me <span className="italic text-sage">encontrar</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 reveal-up">
          {/* Contact info cards */}
          <div className="flex flex-col gap-5">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-graphite/[0.04] flex items-start gap-5 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-sage/10 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-sage" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-graphite mb-1">Consultório</h3>
                <p className="text-sm font-light text-graphite/60 leading-relaxed">
                  Centro Empresarial Sebba<br />
                  Av. C-255, 271 - Sala 1005 - Nova Suiça<br />
                  Goiânia - GO, 74280-010
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-graphite/[0.04] flex items-start gap-5 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-sage/10 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-sage" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-graphite mb-1">Atendimento Online</h3>
                <p className="text-sm font-light text-graphite/60 leading-relaxed">
                  Sessões online com sigilo e segurança<br />
                  para pacientes em todo o Brasil e exterior.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-graphite/[0.04] flex items-start gap-5 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-sage/10 rounded-2xl flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-sage" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-graphite mb-1">WhatsApp</h3>
                <a href="https://wa.me/5562992043131" target="_blank" rel="noreferrer" className="text-sm font-light text-sage hover:text-sage-dark transition-colors">
                  (62) 99204-3131
                </a>
                <p className="text-xs text-graphite/40 mt-1">Clique para agendar sua consulta</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-graphite/[0.04] flex items-start gap-5 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-sage/10 rounded-2xl flex items-center justify-center shrink-0">
                <Instagram className="w-6 h-6 text-sage" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-graphite mb-1">Instagram</h3>
                <a href="https://www.instagram.com/karinysnogueira/" target="_blank" rel="noreferrer" className="text-sm font-light text-sage hover:text-sage-dark transition-colors">
                  @karinysnogueira
                </a>
                <p className="text-xs text-graphite/40 mt-1">Siga para mais conteúdos sobre saúde mental</p>
              </div>
            </div>
          </div>

          {/* Map Image / Component */}
          <div className="rounded-3xl overflow-hidden shadow-xl h-[350px] md:h-full border border-graphite/5 min-h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.5791225028445!2d-49.2783687!3d-16.7029532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef1604a4dfdb1%3A0x67dbdb5db45ed0e2!2sCentro%20Empresarial%20Sebba!5e0!3m2!1spt-BR!2sbr!4v1714227300000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Centro Empresarial Sebba"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   FOOTER
   ════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="bg-graphite text-beige-light py-16 md:py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0">

          {/* Logo & description */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-serif text-2xl font-semibold">Kariny Nogueira</span>
            </div>
            <p className="text-sm font-light text-beige-light/50 leading-relaxed mb-6">
              Psicóloga e Psicanalista — CRP 09/9480<br />
              Atendimento presencial no Centro Empresarial Sebba (Nova Suiça, Goiânia) e online.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/karinysnogueira/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-beige-light/10 rounded-full flex items-center justify-center hover:bg-beige-light/20 transition-colors"
              >
                <Instagram className="w-4 h-4 text-beige-light" strokeWidth={1.5} />
              </a>
              <a
                href="https://wa.me/5562992043131"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-beige-light/10 rounded-full flex items-center justify-center hover:bg-beige-light/20 transition-colors"
              >
                <Phone className="w-4 h-4 text-beige-light" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-lg font-semibold mb-2">Navegação</h4>
            <a href="#home" className="text-sm text-beige-light/60 hover:text-sage transition-colors">Início</a>
            <a href="#sobre" className="text-sm text-beige-light/60 hover:text-sage transition-colors">Sobre Mim</a>
            <a href="#servicos" className="text-sm text-beige-light/60 hover:text-sage transition-colors">Especialidades</a>
            <a href="#metodo" className="text-sm text-beige-light/60 hover:text-sage transition-colors">O Percurso</a>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-lg font-semibold mb-2">Contato</h4>
            <p className="text-sm text-beige-light/60">(62) 99204-3131</p>
            <p className="text-sm text-beige-light/60">karinysnogueira@gmail.com</p>
          </div>
        </div>

        <div className="border-t border-beige-light/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-beige-light/40">
            © {new Date().getFullYear()} Kariny Nogueira. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1 text-xs text-beige-light/40">
            Desenvolvido com <Heart className="w-3 h-3 text-sage fill-sage" />
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ════════════════════════════════════════════
   MAIN APP
   ════════════════════════════════════════════ */
function App() {
  useReveal();
  const [modalOpen, setModalOpen] = React.useState(false);

  return (
    <div className="font-sans text-graphite min-h-screen bg-beige selection:bg-sage selection:text-white">
      <Navbar onOpenModal={() => setModalOpen(true)} />
      <HeroSection onOpenModal={() => setModalOpen(true)} />
      <AboutSection />
      <MarqueeSection />
      <ServicesSection />
      <MethodSection />
      <TestimonialsSection />
      <CtaSection />
      <ContactSection />
      <Footer />

      {/* Pre-scheduling Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-graphite/60 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative bg-beige-light w-full max-w-md rounded-3xl p-8 shadow-2xl animate-fade-up">
            <button 
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-graphite/5 hover:bg-graphite/10 text-graphite/60 transition-colors"
            >
              ✕
            </button>
            
            <div className="w-12 h-12 bg-sage/10 rounded-full flex items-center justify-center mb-6">
              <CalendarCheck className="w-6 h-6 text-sage" />
            </div>
            
            <h3 className="font-serif text-2xl font-semibold text-graphite mb-4">Pré-Agendamento</h3>
            
            <div className="space-y-4 text-sm font-light text-graphite/70 mb-8">
              <p>Você será redirecionado para a nossa agenda para escolher um horário disponível.</p>
              <div className="bg-sage/5 p-4 rounded-xl border border-sage/10">
                <p className="font-medium text-graphite mb-1">Atenção Importante:</p>
                <p>Esta etapa é um <strong>pré-agendamento</strong>. É fundamental que você preencha seu <strong>número de WhatsApp corretamente</strong>, pois entrarei em contato por ele para confirmar a sua consulta.</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-3">
              <a 
                href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0Lg5ObHe6jZ2KBmLsKgj7gjjLhGW96RRIlItSNJBzEFm1GB0aNA1qTHC5pzYJV9lDja48pO-ZM?gv=true"
                target="_blank"
                rel="noreferrer"
                onClick={() => setModalOpen(false)}
                className="bg-graphite text-beige-light w-full py-4 rounded-xl text-sm uppercase tracking-widest font-semibold flex items-center justify-center gap-2 hover:bg-graphite/90 transition-colors shadow-lg"
              >
                Entendi, ir para a agenda <ArrowRight className="w-4 h-4" />
              </a>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-xs uppercase tracking-widest font-semibold text-graphite/60 hover:text-graphite transition-colors py-2"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
