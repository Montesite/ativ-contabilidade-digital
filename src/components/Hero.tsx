import { ArrowRight, Shield, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-16 sm:pt-20">
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-overlay-gradient" />

      <div className="container-custom relative z-10 py-8 sm:py-12 lg:py-0">
        <div className="max-w-3xl">
          {/* Content */}
          <div className="text-left">
            <motion.div 
              className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-accent/20 rounded-full text-accent mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Clock size={14} className="sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium">+20 anos de experiência</span>
            </motion.div>

            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Ativ Contabilidade
            </motion.h1>

            <motion.h2 
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 mb-6 sm:mb-8 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Há mais de 20 anos transformando números em tranquilidade para empresários. 
              Cuidamos da complexidade contábil, fiscal e tributária para você crescer com segurança.
            </motion.h2>

            {/* Features */}
            <motion.div 
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-6 mb-8 sm:mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="flex items-center gap-2 text-white/80 text-sm sm:text-base">
                <Shield size={18} className="text-accent flex-shrink-0 sm:w-5 sm:h-5" />
                <span>Ética e transparência</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 text-sm sm:text-base">
                <Users size={18} className="text-accent flex-shrink-0 sm:w-5 sm:h-5" />
                <span>Atendimento personalizado</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <a
                href="https://wa.me/5527997348313"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-primary group text-sm sm:text-base px-6 py-3 sm:px-8 sm:py-4"
              >
                Fale com um especialista
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1 sm:w-5 sm:h-5" />
              </a>
              <a
                href="#servicos"
                className="btn-hero-secondary text-sm sm:text-base px-6 py-3 sm:px-8 sm:py-4"
              >
                Nossos serviços
              </a>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 pt-8 sm:pt-16 border-t border-white/10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          {[
            { number: '20+', label: 'Anos de experiência' },
            { number: '500+', label: 'Clientes atendidos' },
            { number: '100%', label: 'Compromisso' },
            { number: '4', label: 'Regimes tributários' },
          ].map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-accent mb-1 sm:mb-2">{stat.number}</div>
              <div className="text-white/60 text-xs sm:text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
