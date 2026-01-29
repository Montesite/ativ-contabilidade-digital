import { Target, Eye, Heart } from 'lucide-react';
import aboutImage from '@/assets/about-image.jpg';

const About = () => {
  return (
    <section id="sobre" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Header with Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Quem somos
            </span>
            <h2 className="section-title text-left">Sobre a Ativ Contabilidade</h2>
            <p className="section-subtitle text-left">
              Criada há mais de 20 anos com o objetivo de ser referência no atendimento contábil, 
              oferecendo proximidade junto ao cliente com uma parceria contador × cliente auxiliando na gestão da empresa.
            </p>
          </div>
          <div className="relative">
            <img 
              src={aboutImage} 
              alt="Escritório de contabilidade moderno com análises financeiras" 
              className="rounded-2xl shadow-2xl w-full object-cover"
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Missão */}
          <div className="card-service text-center group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6 group-hover:bg-accent/20 transition-colors duration-300">
              <Target className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">Nossa missão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Cuidar de toda a complexidade contábil, fiscal e tributária para que você tenha tempo e segurança para crescer seu negócio.
            </p>
          </div>

          {/* Visão */}
          <div className="card-service text-center group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6 group-hover:bg-accent/20 transition-colors duration-300">
              <Eye className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">Nossa visão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser referência em excelência contábil na região do Espírito Santo, reconhecida pela fidelização de longo prazo e pela capacidade de antecipar soluções tributárias.
            </p>
          </div>

          {/* Valores */}
          <div className="card-service text-center group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6 group-hover:bg-accent/20 transition-colors duration-300">
              <Heart className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">Nossos valores</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ética, excelência técnica, proximidade, agilidade e longevidade nos relacionamentos com nossos clientes.
            </p>
          </div>
        </div>

        {/* Values List */}
        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">O que nos diferencia</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { title: 'Ética', desc: 'Transparência total em todos os processos fiscais e contábeis' },
              { title: 'Excelência técnica', desc: 'Atualização constante em legislação e melhores práticas' },
              { title: 'Proximidade', desc: 'Atendimento personalizado, conhecendo cada cliente pelo nome' },
              { title: 'Agilidade', desc: 'Respostas rápidas e soluções dentro dos prazos legais' },
              { title: 'Longevidade', desc: 'Compromisso com relacionamentos de longo prazo' },
            ].map((value, index) => (
              <div key={index} className="text-center p-4">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-accent font-bold">{index + 1}</span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
