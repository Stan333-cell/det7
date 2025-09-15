import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-3 xs:px-4 sm:px-6 py-2 xs:py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#home" 
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src="logo.png" 
                alt="4DETAILING Logo" 
                className="w-full h-full object-contain"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
            <a href="#about" className="text-white hover:text-[#FFD329] transition-colors font-medium text-xs md:text-sm lg:text-base">Despre</a>
            <a href="#services" className="text-white hover:text-[#FFD329] transition-colors font-medium text-xs md:text-sm lg:text-base">Servicii</a>
            <a href="#gallery" className="text-white hover:text-[#FFD329] transition-colors font-medium text-xs md:text-sm lg:text-base">Galerie</a>
            <a href="#contact" className="text-white hover:text-[#FFD329] transition-colors font-medium text-xs md:text-sm lg:text-base">Contact</a>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
            <button className="bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-3 lg:px-4 xl:px-6 py-1.5 lg:py-2 rounded-lg font-semibold text-xs lg:text-sm xl:text-base transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD329]/25">
              Programare
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-1.5 xs:p-2 -mr-1.5 xs:-mr-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" /> : <Menu className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 xs:mt-4 pb-3 xs:pb-4 border-t border-[#333333]">
            <nav className="flex flex-col space-y-2 xs:space-y-3 mt-3 xs:mt-4">
              <a 
                href="#about" 
                className="text-white hover:text-[#FFD329] transition-colors py-1.5 xs:py-2 text-base xs:text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Despre
              </a>
              <a 
                href="#services" 
                className="text-white hover:text-[#FFD329] transition-colors py-1.5 xs:py-2 text-base xs:text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Servicii
              </a>
              <a 
                href="#gallery" 
                className="text-white hover:text-[#FFD329] transition-colors py-1.5 xs:py-2 text-base xs:text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Galerie
              </a>
              <a 
                href="#contact" 
                className="text-white hover:text-[#FFD329] transition-colors py-1.5 xs:py-2 text-base xs:text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <button className="bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-4 xs:px-6 py-2.5 xs:py-3 rounded-lg font-semibold transition-colors w-full mt-4 xs:mt-6 text-sm xs:text-base">
                Programare
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;