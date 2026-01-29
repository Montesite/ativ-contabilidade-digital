import logo from '@/assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo e descrição */}
          <div className="md:col-span-2">
            <img 
              src={logo} 
              alt="Ativ Contabilidade" 
              className="h-16 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-white/70 max-w-md leading-relaxed">
              Há mais de 20 anos transformando números em tranquilidade para empresários. 
              Serviços de contabilidade e gestão para pequenas e médias empresas no Espírito Santo.
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h4 className="font-semibold text-white mb-4">Links rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-white/70 hover:text-accent transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-white/70 hover:text-accent transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-white/70 hover:text-accent transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#contato" className="text-white/70 hover:text-accent transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <ul className="space-y-2 text-white/70">
              <li>(27) 99734-8313</li>
              <li>olimpiogama2014@gmail.com</li>
              <li>Rua Felisberto Modenesi, 660</li>
            </ul>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-white/10 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © {currentYear} Ativ Contabilidade. Todos os direitos reservados.
            </p>
            <p className="text-white/60 text-sm">
              CNPJ: 09.410.430/0001-56
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
