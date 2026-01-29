import logo from '@/assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-8 sm:py-10 lg:py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Logo e descrição */}
          <div className="sm:col-span-2">
            <img 
              src={logo} 
              alt="Ativ Contabilidade" 
              className="h-12 sm:h-14 lg:h-16 w-auto mb-3 sm:mb-4 brightness-0 invert"
            />
            <p className="text-white/70 max-w-md leading-relaxed text-sm sm:text-base">
              Há mais de 20 anos transformando números em tranquilidade para empresários. 
              Serviços de contabilidade e gestão para pequenas e médias empresas no Espírito Santo.
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h4 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Links rápidos</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <a href="#inicio" className="text-white/70 hover:text-accent transition-colors text-sm sm:text-base">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-white/70 hover:text-accent transition-colors text-sm sm:text-base">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-white/70 hover:text-accent transition-colors text-sm sm:text-base">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#contato" className="text-white/70 hover:text-accent transition-colors text-sm sm:text-base">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Contato</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-white/70 text-sm sm:text-base">
              <li>(27) 99734-8313</li>
              <li className="break-all">olimpiogama2014@gmail.com</li>
              <li>Rua Felisberto Modenesi, 660</li>
            </ul>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-white/10 mt-8 sm:mt-10 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-white/60 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} Ativ Contabilidade. Todos os direitos reservados.
            </p>
            <p className="text-white/60 text-xs sm:text-sm">
              CNPJ: 09.410.430/0001-56
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
