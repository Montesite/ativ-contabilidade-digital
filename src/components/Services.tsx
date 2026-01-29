import { 
  Building2, 
  FileText, 
  Calculator, 
  Users, 
  TrendingUp, 
  Shield,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';
import servicesImage from '@/assets/services-image.jpg';
import FadeInSection from './animations/FadeInSection';
import StaggerContainer, { StaggerItem } from './animations/StaggerContainer';

const services = [
  {
    icon: Building2,
    title: 'Abertura e legalização de empresas',
    description: 'Assessoria completa para abertura, alteração e encerramento de empresas em todos os regimes tributários.',
    features: ['MEI', 'Simples Nacional', 'Lucro Presumido', 'Lucro Real'],
  },
  {
    icon: FileText,
    title: 'Contabilidade completa',
    description: 'Escrituração contábil, balanços patrimoniais, demonstrações financeiras e relatórios gerenciais.',
    features: ['Balanço patrimonial', 'DRE', 'Fluxo de caixa', 'Relatórios'],
  },
  {
    icon: Calculator,
    title: 'Departamento fiscal',
    description: 'Apuração de impostos, entrega de obrigações acessórias e planejamento tributário estratégico.',
    features: ['Apuração de tributos', 'Obrigações acessórias', 'Planejamento fiscal', 'Recuperação tributária'],
  },
  {
    icon: Users,
    title: 'Departamento pessoal',
    description: 'Gestão completa de folha de pagamento, admissões, demissões e obrigações trabalhistas.',
    features: ['Folha de pagamento', 'eSocial', 'Férias e 13º', 'Rescisões'],
  },
  {
    icon: TrendingUp,
    title: 'Gestão empresarial',
    description: 'Consultoria para tomada de decisões estratégicas baseadas em análise de dados financeiros.',
    features: ['Análise de custos', 'Precificação', 'Indicadores', 'Metas'],
  },
  {
    icon: Shield,
    title: 'Organizações sem fins lucrativos',
    description: 'Assessoria especializada para associações, fundações e entidades do terceiro setor.',
    features: ['Imunidade tributária', 'Prestação de contas', 'Certidões', 'CEBAS'],
  },
];

const Services = () => {
  return (
    <section id="servicos" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
              Nossos serviços
            </span>
            <h2 className="section-title">Soluções completas para sua empresa</h2>
            <p className="section-subtitle mx-auto">
              Serviços de contabilidade e gestão para pequenas e médias empresas, 
              com atendimento personalizado e foco em resultados.
            </p>
          </div>
        </FadeInSection>

        {/* Services Grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
          {services.map((service, index) => (
            <StaggerItem key={index}>
              <motion.div 
                className="card-service group h-full"
                whileHover={{ 
                  y: -8, 
                  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)'
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl mb-6 group-hover:bg-accent transition-colors duration-300"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <service.icon className="w-7 h-7 text-primary group-hover:text-accent-foreground transition-colors duration-300" />
                </motion.div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA with Image */}
        <FadeInSection delay={0.3}>
          <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center bg-card rounded-2xl p-8 md:p-12 border border-border overflow-hidden">
            <motion.div 
              className="relative order-2 lg:order-1"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src={servicesImage} 
                alt="Equipe de contabilidade em reunião de trabalho" 
                className="rounded-xl shadow-xl w-full object-cover"
              />
              <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-black/10" />
            </motion.div>
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <motion.h3 
                className="text-2xl font-semibold text-foreground mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Serviço personalizado para sua empresa
              </motion.h3>
              <motion.p 
                className="text-muted-foreground mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Precisa de um serviço personalizado? Fale conosco e encontraremos a melhor solução para sua empresa.
              </motion.p>
              <motion.a
                href="https://wa.me/5527997348313"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold transition-all duration-200 hover:bg-primary/90 hover:shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Solicitar orçamento
              </motion.a>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Services;
