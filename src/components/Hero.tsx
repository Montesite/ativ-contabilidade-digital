import { ArrowRight, Shield, Clock, Users } from 'lucide-react';
import logo from '@/assets/logo.png';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-overlay-gradient" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-accent mb-6 animate-fade-up">
              <Clock size={16} />
              <span className="text-sm font-medium">+20 anos de experiência</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-up-delay-1">
              Ativ Contabilidade
            </h1>

            <h2 className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed animate-fade-up-delay-2">
              Há mais de 20 anos transformando números em tranquilidade para empresários. 
              Cuidamos da complexidade contábil, fiscal e tributária para você crescer com segurança.
            </h2>

            {/* Features */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-10 animate-fade-up-delay-3">
              <div className="flex items-center gap-2 text-white/80">
                <Shield size={20} className="text-accent" />
                <span>Ética e transparência</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Users size={20} className="text-accent" />
                <span>Atendimento personalizado</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up-delay-3">
              <a
                href="https://wa.me/5527997348313"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-primary"
              >
                Fale com um especialista
                <ArrowRight size={20} />
              </a>
              <a
                href="#servicos"
                className="btn-hero-secondary"
              >
                Nossos serviços
              </a>
            </div>
          </div>

          {/* Logo/Visual */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl scale-150" />
              <img 
                src={logo} 
                alt="Ativ Contabilidade" 
                className="relative z-10 w-80 h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white/10">
          {[
            { number: '20+', label: 'Anos de experiência' },
            { number: '500+', label: 'Clientes atendidos' },
            { number: '100%', label: 'Compromisso' },
            { number: '4', label: 'Regimes tributários' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.number}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
