
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Maximize, 
  BedDouble, 
  CheckCircle2, 
  UserCheck, 
  ShieldCheck, 
  Award, 
  ArrowRight,
  Instagram,
  Facebook,
  Linkedin,
  Menu,
  X,
  Mail,
  ChevronRight,
  Star
} from 'lucide-react';

// --- Componentes Reutilizáveis de Alta Conversão ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick = () => {} 
}: { 
  children?: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp'; 
  className?: string;
  onClick?: () => void;
}) => {
  const baseStyles = "px-8 py-4 rounded-lg font-bold transition-all duration-300 flex items-center justify-center gap-2 text-sm uppercase tracking-[0.1em] relative overflow-hidden group";
  const variants = {
    primary: "bg-primary text-white hover:bg-slate-900 shadow-xl active:scale-95",
    secondary: "bg-secondary text-white hover:brightness-110 shadow-xl active:scale-95",
    outline: "border-2 border-secondary text-secondary hover:bg-secondary hover:text-white active:scale-95",
    whatsapp: "bg-[#25D366] text-white hover:brightness-110 shadow-xl active:scale-95"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} onClick={onClick}>
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
    </button>
  );
};

const PropertyCard = ({ 
  image, 
  title, 
  price, 
  location, 
  area, 
  rooms,
  tag = "Exclusivo"
}: { 
  image: string; 
  title: string; 
  price: string; 
  location: string; 
  area: string; 
  rooms: string;
  tag?: string;
}) => (
  <div className="bg-white rounded-2xl overflow-hidden luxury-shadow hover:-translate-y-2 transition-all duration-500 border border-gray-100 group">
    <div className="relative h-72 overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" />
      <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-md text-white text-[10px] px-4 py-1.5 rounded-full font-bold uppercase tracking-widest shadow-lg">
        {tag}
      </div>
    </div>
    <div className="p-8">
      <div className="flex items-center gap-1 text-secondary mb-2">
        <MapPin size={14} />
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{location}</span>
      </div>
      <h3 className="text-xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors">{title}</h3>
      <div className="flex justify-between items-center mb-8 text-sm text-gray-500 border-y border-gray-50 py-4">
        <span className="flex items-center gap-2 font-medium"><Maximize size={16} className="text-secondary" /> {area}</span>
        <span className="flex items-center gap-2 font-medium"><BedDouble size={16} className="text-secondary" /> {rooms}</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 uppercase font-bold">Valor de Investimento</span>
          <span className="text-2xl font-black text-primary">{price}</span>
        </div>
        <button className="bg-ice p-3 rounded-full text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300">
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const WHATSAPP_LINK = "https://wa.me/554199057897";
  const PHONE_DISPLAY = "+55 (41) 9905-7897";
  const ABOUT_IMAGE = "https://i.ibb.co/xtTX8pmv/Generated-Image-February-07-2026-3-40-PM.png";
  const LIZANDRA_PNG = "https://i.ibb.co/DH09RDpR/Lizandra.png";

  return (
    <div className="min-h-screen">
      {/* Botão WhatsApp Flutuante */}
      <a 
        href={WHATSAPP_LINK} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 animate-float bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-dark text-xs font-bold px-4 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block border border-gray-100">
          Falar com Lizandra
        </span>
      </a>

      {/* Header */}
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="text-2xl font-black text-primary tracking-tighter">
              <span className="text-secondary italic group-hover:text-primary transition-colors">L</span>IZANDRA
            </div>
            <div className="ml-3 pl-3 border-l border-gray-300 hidden sm:block">
              <span className="text-[9px] uppercase tracking-[0.3em] font-extrabold text-gray-400 block leading-tight">Elite Real Estate</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            {['Sobre', 'Imóveis', 'Serviços', 'Contato'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-primary/70 font-bold hover:text-secondary transition-all text-[11px] uppercase tracking-[0.2em]"
              >
                {item}
              </button>
            ))}
            <Button variant="secondary" className="!py-2.5 !px-6" onClick={() => scrollToSection('contato')}>
              Agendar Visita
            </Button>
          </nav>

          <button className="lg:hidden text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl p-8 flex flex-col gap-6 animate-fade-in-up">
            {['Sobre', 'Imóveis', 'Serviços', 'Contato'].map((item) => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-primary font-black text-xl text-left border-b border-gray-50 pb-4">
                {item}
              </button>
            ))}
            <Button variant="secondary" onClick={() => scrollToSection('contato')}>Agendar Visita</Button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-48 overflow-hidden bg-ice">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 hidden lg:block"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            <div className="lg:w-3/5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-secondary/20 rounded-full text-secondary text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm animate-fade-in-up">
                <Star size={12} fill="#C9A86A" /> Consultoria Imobiliária Premium
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-primary leading-[1.1] mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                O endereço do seu <br />
                <span className="gold-gradient-text">novo estilo de vida.</span>
              </h1>
              <p className="text-lg lg:text-xl text-gray-500 mb-12 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Curadoria exclusiva dos imóveis mais desejados do Brasil. Atendimento Taylor-made para quem não abre mão da excelência e discrição.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <Button variant="whatsapp" className="w-full sm:w-auto" onClick={() => window.open(WHATSAPP_LINK, '_blank')}>
                  <MessageCircle size={20} /> Conversar Agora
                </Button>
                <Button variant="outline" className="w-full sm:w-auto" onClick={() => scrollToSection('imóveis')}>
                  Conhecer Portfólio
                </Button>
              </div>
            </div>

            <div className="lg:w-2/5 relative animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="relative z-10 rounded-[40px] overflow-hidden luxury-shadow border-[12px] border-white transform lg:rotate-3 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="hero.jpg" 
                  alt="Luxo" 
                  className="w-full h-[600px] object-cover"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
              </div>
              
              <div className="absolute -bottom-10 -left-10 lg:-left-20 w-48 lg:w-72 z-20 animate-float">
                <img 
                  src={LIZANDRA_PNG} 
                  alt="Lizandra Corretora" 
                  className="w-full drop-shadow-2xl filter brightness-110"
                />
                <div className="absolute bottom-10 left-0 right-0 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-xl border border-secondary/20 text-center">
                  <p className="text-[10px] font-black text-primary uppercase tracking-tighter">Lizandra S.</p>
                  <p className="text-[8px] text-secondary font-bold uppercase tracking-widest">Sua Consultora de Elite</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility Bar */}
      <section className="bg-primary py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <UserCheck />, label: "Concierge Imobiliário", desc: "Acompanhamento 360°" },
              { icon: <Award />, label: "Curadoria de Luxo", desc: "Apenas o extraordinário" },
              { icon: <ShieldCheck />, label: "Sigilo Absoluto", desc: "Privacidade garantida" },
              { icon: <CheckCircle2 />, label: "Closing Master", desc: "Negociações assertivas" },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="mb-4 p-4 bg-white/5 rounded-2xl group-hover:bg-secondary transition-all duration-500 text-secondary group-hover:text-white">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
                </div>
                <h4 className="text-white text-[12px] font-black uppercase tracking-[0.2em] mb-1">{item.label}</h4>
                <p className="text-white/40 text-[10px] uppercase font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre Lizandra */}
      <section id="sobre" className="py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-20 -left-20 w-80 h-80 bg-ice rounded-full blur-3xl opacity-50"></div>
              <div className="relative">
                <img 
                  src={ABOUT_IMAGE} 
                  alt="Lizandra - Consultoria Estratégica" 
                  className="rounded-3xl shadow-2xl w-full h-[650px] object-cover"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1000" }}
                />
                <div className="absolute -bottom-10 -right-10 bg-secondary p-12 rounded-3xl text-white shadow-2xl hidden lg:block">
                  <p className="text-5xl font-black mb-2">12+</p>
                  <p className="text-xs font-bold uppercase tracking-widest leading-relaxed">Anos de atuação no <br />mercado de alto padrão</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-secondary font-black uppercase tracking-[0.3em] text-[11px] block mb-6">Expertise & Autoridade</span>
              <h2 className="text-4xl lg:text-5xl font-black text-primary mb-10 leading-tight">Muito mais que uma corretora, uma <span className="text-secondary">aliada estratégica</span>.</h2>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                Minha trajetória é marcada pela busca incessante da perfeição em cada transação. Especializada em ativos imobiliários de alta liquidez e exclusividade, ofereço uma consultoria que entende o valor do seu tempo e do seu capital.
              </p>
              <div className="space-y-6 mb-12">
                {[
                  "Acesso exclusivo a unidades 'Off-Market'",
                  "Assessoria em estruturação de investimentos",
                  "Networking com os maiores players do mercado",
                  "Consultoria de lifestyle e localização"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 rounded-full bg-ice flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                      <ChevronRight size={16} />
                    </div>
                    <span className="text-primary font-bold text-sm tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
              <Button variant="secondary" className="w-full sm:w-auto" onClick={() => scrollToSection('contato')}>Solicitar Portfólio Completo</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Destaques (Cards) */}
      <section id="imóveis" className="py-32 bg-ice">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-secondary font-black uppercase tracking-[0.3em] text-[11px] block mb-4">Curadoria 2024</span>
              <h2 className="text-4xl lg:text-5xl font-black text-primary">Unidades de <br />Exceção.</h2>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-400 font-bold text-[11px] uppercase tracking-widest">3 Selecionados de 42</span>
              <div className="h-[2px] w-20 bg-secondary/30"></div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <PropertyCard 
              title="Penthouse Platinum"
              location="Itaim Bibi, São Paulo"
              price="R$ 14.800.000"
              area="520m²"
              rooms="5 Suítes"
              tag="Última Unidade"
              image="https://images.unsplash.com/photo-1600607687940-4e524cb35a3a?auto=format&fit=crop&q=80&w=800"
            />
            <PropertyCard 
              title="Residência Al Mare"
              location="Angra dos Reis, RJ"
              price="R$ 22.000.000"
              area="1.200m²"
              rooms="7 Suítes"
              tag="Pé na Areia"
              image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800"
            />
            <PropertyCard 
              title="Mansion Hills"
              location="Lago Sul, Brasília"
              price="R$ 18.500.000"
              area="980m²"
              rooms="6 Suítes"
              tag="Lançamento"
              image="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800"
            />
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl lg:text-5xl font-black text-primary mb-6 italic">"Padrões elevados para <br />investidores exigentes."</h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                text: "A Lizandra não vende apenas imóveis, ela entende a dinâmica do luxo. Foi a melhor experiênca de compra que já tivemos no Brasil.",
                name: "H. Bittencourt",
                role: "Empresário do Setor Têxtil"
              },
              {
                text: "Discrição era minha prioridade. O processo foi conduzido de forma impecável, sem exposições desnecessárias e com agilidade total.",
                name: "Clara S. Vianna",
                role: "Investidora Privada"
              },
              {
                text: "Surpreendente. Ela encontrou uma unidade off-market que nem sabíamos que estava à venda. Uma verdadeira hunter no mercado.",
                name: "João & Patrícia",
                role: "Family Office"
              }
            ].map((testimony, idx) => (
              <div key={idx} className="p-10 rounded-[32px] bg-ice border border-gray-100 flex flex-col justify-between hover:bg-primary hover:text-white transition-all duration-700 group">
                <p className="text-lg italic text-gray-600 mb-10 leading-relaxed group-hover:text-white/80 transition-colors font-medium">"{testimony.text}"</p>
                <div>
                  <h4 className="font-black text-primary text-lg group-hover:text-white transition-colors">{testimony.name}</h4>
                  <p className="text-[10px] text-secondary font-bold uppercase tracking-widest mt-2 group-hover:text-secondary/80">{testimony.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato (Seção Final de Conversão) */}
      <section id="contato" className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80&w=2000')] opacity-10 bg-fixed"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[700px]">
            <div className="lg:w-1/2 relative">
              <img 
                src={ABOUT_IMAGE} 
                alt="Agende uma Consultoria Privada" 
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" }}
              />
              <div className="absolute inset-0 bg-primary/60 backdrop-blur-sm flex flex-col justify-end p-16 text-white">
                <div className="mb-12">
                  <span className="text-secondary font-black uppercase tracking-[0.3em] text-[11px] block mb-4">Canal Direto</span>
                  <h3 className="text-5xl font-black mb-8 leading-tight">Privacidade e <br />Exclusividade.</h3>
                  <p className="text-white/70 mb-12 text-lg">Agende uma reunião privada no meu escritório ou via conferência segura.</p>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-5 group cursor-pointer" onClick={() => window.open(WHATSAPP_LINK, '_blank')}>
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Atendimento Direto</p>
                      <span className="text-xl font-bold">{PHONE_DISPLAY}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 group cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Consultoria via E-mail</p>
                      <span className="text-xl font-bold">privado@lizandra.com.br</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 p-10 lg:p-20 flex flex-col justify-center">
              <h3 className="text-3xl font-black text-primary mb-2">Manifeste seu interesse</h3>
              <p className="text-gray-400 mb-12 font-medium">Retornaremos em até 2 horas úteis.</p>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="relative">
                    <input type="text" className="w-full bg-transparent border-b-2 border-gray-100 py-3 focus:border-secondary outline-none transition-all font-bold text-primary placeholder:text-gray-300 uppercase text-xs" placeholder="NOME COMPLETO" />
                  </div>
                  <div className="relative">
                    <input type="tel" className="w-full bg-transparent border-b-2 border-gray-100 py-3 focus:border-secondary outline-none transition-all font-bold text-primary placeholder:text-gray-300 uppercase text-xs" placeholder="WHATSAPP / CELULAR" />
                  </div>
                </div>
                <div className="relative">
                  <input type="email" className="w-full bg-transparent border-b-2 border-gray-100 py-3 focus:border-secondary outline-none transition-all font-bold text-primary placeholder:text-gray-300 uppercase text-xs" placeholder="E-MAIL CORPORATIVO" />
                </div>
                <div className="relative">
                  <select className="w-full bg-transparent border-b-2 border-gray-100 py-3 focus:border-secondary outline-none transition-all font-bold text-primary appearance-none cursor-pointer uppercase text-[12px] tracking-widest">
                    <option>Interesse em: Comprar Imóvel</option>
                    <option>Interesse em: Vender Imóvel</option>
                    <option>Interesse em: Investimentos Off-Market</option>
                  </select>
                </div>
                <Button variant="secondary" className="w-full !py-6 !text-lg shadow-2xl">Enviar Manifestação de Interesse</Button>
                <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">Tratamento de dados em conformidade com a LGPD</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-20 border-t border-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="text-4xl font-black text-primary tracking-tighter mb-8">
                <span className="text-secondary italic">L</span>IZANDRA
              </div>
              <p className="text-gray-400 max-w-sm mb-10 font-medium leading-relaxed">
                Referência em consultoria imobiliária de luxo. Unindo inteligência de mercado, discrição absoluta e curadoria de ativos de exceção.
              </p>
              <div className="flex gap-6">
                {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-primary hover:bg-secondary hover:text-white hover:border-secondary transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[12px] font-black uppercase tracking-[0.2em] mb-8 text-primary">Navegação Elite</h4>
              <ul className="space-y-4 text-[13px] font-bold text-gray-400">
                <li><button onClick={() => scrollToSection('imóveis')} className="hover:text-secondary transition-all uppercase tracking-widest">Portfólio 2024</button></li>
                <li><button onClick={() => scrollToSection('sobre')} className="hover:text-secondary transition-all uppercase tracking-widest">Serviços Privados</button></li>
                <li><button onClick={() => scrollToSection('contato')} className="hover:text-secondary transition-all uppercase tracking-widest">Carreira</button></li>
                <li><button onClick={() => scrollToSection('contato')} className="hover:text-secondary transition-all uppercase tracking-widest">Agendar Consultoria</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[12px] font-black uppercase tracking-[0.2em] mb-8 text-primary">Conformidade</h4>
              <p className="text-gray-400 text-[13px] font-bold uppercase tracking-widest mb-4">CRECI: 202.400-F</p>
              <p className="text-gray-400 text-[11px] font-medium leading-loose">
                Curitiba | São Paulo | Rio de Janeiro <br />
                Balneário Camboriú | Miami <br />
                Contato: {PHONE_DISPLAY}
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-10 border-t border-gray-50 text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em]">
            <p>© 2024 LIZANDRA REAL ESTATE GROUP. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-secondary transition-all">Privacy Policy</a>
              <a href="#" className="hover:text-secondary transition-all">Legal Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
