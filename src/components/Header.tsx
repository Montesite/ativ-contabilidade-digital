import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/logo.png';
const navItems = [{
  href: '#inicio',
  label: 'Início'
}, {
  href: '#sobre',
  label: 'Sobre'
}, {
  href: '#servicos',
  label: 'Serviços'
}, {
  href: '#contato',
  label: 'Contato'
}];
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerHeight,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };
  return <header className={`header-fixed ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#inicio" onClick={e => handleNavClick(e, '#inicio')} className="flex items-center">
            <img src={logo} alt="Ativ Contabilidade - Logo" className="h-14 sm:h-16 lg:h-20 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            {navItems.map(item => <a key={item.href} href={item.href} onClick={e => handleNavClick(e, item.href)} className="nav-link py-2 text-sm xl:text-base">
                {item.label}
              </a>)}
          </nav>

          {/* CTA Button Desktop */}
          <a href="https://wa.me/5527997348313" target="_blank" rel="noopener noreferrer" className="hidden lg:inline-flex items-center gap-2 px-4 xl:px-6 py-2 xl:py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm xl:text-base transition-all duration-200 hover:bg-primary/90 hover:shadow-lg">
            Fale conosco
          </a>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-foreground" aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && <nav className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-3 sm:gap-4">
              {navItems.map(item => <a key={item.href} href={item.href} onClick={e => handleNavClick(e, item.href)} className="nav-link py-2 text-base sm:text-lg">
                  {item.label}
                </a>)}
              <a href="https://wa.me/5527997348313" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium text-sm sm:text-base mt-2">
                Fale conosco
              </a>
            </div>
          </nav>}
      </div>
    </header>;
};
export default Header;