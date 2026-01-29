import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import contactImage from '@/assets/contact-image.jpg';
import FadeInSection from './animations/FadeInSection';

const contactItems = [
  {
    icon: MapPin,
    title: 'Endereço',
    content: 'Rua Felisberto Modenesi, 660',
    isLink: false,
  },
  {
    icon: Phone,
    title: 'Telefone / WhatsApp',
    content: '(27) 99734-8313',
    href: 'https://wa.me/5527997348313',
    isLink: true,
  },
  {
    icon: Mail,
    title: 'E-mail',
    content: 'olimpiogama2014@gmail.com',
    href: 'mailto:olimpiogama2014@gmail.com',
    isLink: true,
  },
  {
    icon: Clock,
    title: 'Horário de funcionamento',
    content: 'Segunda a Sexta: 08:00 às 17:00',
    isLink: false,
  },
  {
    icon: Instagram,
    title: 'Instagram',
    content: '@joseolimpiogama',
    href: 'https://instagram.com/joseolimpiogama',
    isLink: true,
  },
];

const Contact = () => {
  return (
    <section id="contato" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Header */}
        <FadeInSection>
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              Contato
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">Entre em contato</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Estamos prontos para atender você. Entre em contato por telefone, e-mail ou WhatsApp.
            </p>
          </div>
        </FadeInSection>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Contact Info */}
          <FadeInSection direction="left" delay={0.1}>
            <motion.div 
              className="card-service p-5 sm:p-6 lg:p-8"
              whileHover={{ boxShadow: '0 20px 40px -20px rgba(0,0,0,0.15)' }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">Informações de contato</h3>
              
              <div className="space-y-4 sm:space-y-6">
                {contactItems.map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start gap-3 sm:gap-4 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <motion.div 
                      className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                    >
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-accent transition-colors duration-300" />
                    </motion.div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-foreground mb-0.5 sm:mb-1 text-sm sm:text-base">{item.title}</h4>
                      {item.isLink ? (
                        <a 
                          href={item.href} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:text-accent transition-colors text-sm sm:text-base break-all"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-muted-foreground text-sm sm:text-base">{item.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CNPJ */}
            <motion.div 
              className="bg-card rounded-lg sm:rounded-xl p-4 sm:p-6 border border-border mt-4 sm:mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <p className="text-xs sm:text-sm text-muted-foreground">
                <strong className="text-foreground">CNPJ:</strong> 09.410.430/0001-56
              </p>
            </motion.div>
          </FadeInSection>

          {/* CTA Card with Image */}
          <FadeInSection direction="right" delay={0.2}>
            <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8">
              {/* Image */}
              <motion.div 
                className="relative overflow-hidden rounded-lg sm:rounded-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src={contactImage} 
                  alt="Consultor contábil em atendimento personalizado" 
                  className="shadow-xl w-full h-40 sm:h-48 lg:h-56 object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10" />
              </motion.div>
              
              {/* CTA */}
              <motion.div 
                className="bg-hero-gradient rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <motion.h3 
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Pronto para simplificar sua contabilidade?
                </motion.h3>
                <motion.p 
                  className="text-white/80 mb-6 sm:mb-8 max-w-md mx-auto text-sm sm:text-base"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  Fale agora com um especialista e descubra como podemos ajudar sua empresa a crescer com segurança.
                </motion.p>
                <motion.a
                  href="https://wa.me/5527997348313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero-primary inline-flex text-sm sm:text-base px-6 py-3 sm:px-8 sm:py-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Falar pelo WhatsApp
                </motion.a>
              </motion.div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;
