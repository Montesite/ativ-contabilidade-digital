import { Target, Eye, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import aboutImage from '@/assets/about-image.jpg';
import FadeInSection from './animations/FadeInSection';
import StaggerContainer, { StaggerItem } from './animations/StaggerContainer';

const About = () => {
  return (
    <section id="sobre" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Header with Image */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 lg:mb-16">
          <FadeInSection direction="left">
            <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              Quem somos
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-left">Sobre a Ativ Contabilidade</h2>
            <p className="text-base sm:text-lg text-muted-foreground text-left max-w-xl">
              Criada há mais de 20 anos com o objetivo de ser referência no atendimento contábil, 
              oferecendo proximidade junto ao cliente com uma parceria contador × cliente auxiliando na gestão da empresa.
            </p>
          </FadeInSection>
          <FadeInSection direction="right" delay={0.2}>
            <div className="relative group">
              <motion.img 
                src={aboutImage} 
                alt="Escritório de contabilidade moderno com análises financeiras" 
                className="rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl w-full h-48 sm:h-64 lg:h-80 object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-black/10 group-hover:ring-accent/20 transition-all duration-300" />
            </div>
          </FadeInSection>
        </div>

        {/* Mission, Vision, Values */}
        <StaggerContainer className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12 lg:mb-16" staggerDelay={0.15}>
          {/* Missão */}
          <StaggerItem>
            <motion.div 
              className="card-service text-center group h-full p-6 sm:p-8"
              whileHover={{ y: -8, boxShadow: '0 20px 40px -20px rgba(0,0,0,0.2)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <Target className="w-6 h-6 sm:w-8 sm:h-8 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Nossa missão</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Cuidar de toda a complexidade contábil, fiscal e tributária para que você tenha tempo e segurança para crescer seu negócio.
              </p>
            </motion.div>
          </StaggerItem>

          {/* Visão */}
          <StaggerItem>
            <motion.div 
              className="card-service text-center group h-full p-6 sm:p-8"
              whileHover={{ y: -8, boxShadow: '0 20px 40px -20px rgba(0,0,0,0.2)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <Eye className="w-6 h-6 sm:w-8 sm:h-8 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Nossa visão</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Ser referência em excelência contábil na região do Espírito Santo, reconhecida pela fidelização de longo prazo e pela capacidade de antecipar soluções tributárias.
              </p>
            </motion.div>
          </StaggerItem>

          {/* Valores */}
          <StaggerItem>
            <motion.div 
              className="card-service text-center group h-full p-6 sm:p-8 sm:col-span-2 md:col-span-1"
              whileHover={{ y: -8, boxShadow: '0 20px 40px -20px rgba(0,0,0,0.2)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Nossos valores</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Ética, excelência técnica, proximidade, agilidade e longevidade nos relacionamentos com nossos clientes.
              </p>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>

        {/* Values List */}
        <FadeInSection delay={0.2}>
          <div className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 border border-border">
            <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-6 sm:mb-8 text-center">O que nos diferencia</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              {[
                { title: 'Ética', desc: 'Transparência total em todos os processos fiscais e contábeis' },
                { title: 'Excelência técnica', desc: 'Atualização constante em legislação e melhores práticas' },
                { title: 'Proximidade', desc: 'Atendimento personalizado, conhecendo cada cliente pelo nome' },
                { title: 'Agilidade', desc: 'Respostas rápidas e soluções dentro dos prazos legais' },
                { title: 'Longevidade', desc: 'Compromisso com relacionamentos de longo prazo' },
              ].map((value, index) => (
                <motion.div 
                  key={index} 
                  className="text-center p-2 sm:p-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="text-accent font-bold text-sm sm:text-base">{index + 1}</span>
                  </motion.div>
                  <h4 className="font-semibold text-foreground mb-1 sm:mb-2 text-sm sm:text-base">{value.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default About;
