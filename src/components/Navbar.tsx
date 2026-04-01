import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
    } else {
      const element = document.querySelector(hash);
      if (element) {
        const yOffset = -80;
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-sand/90 backdrop-blur-md py-4 border-b border-ink/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif font-semibold tracking-tight z-50">
          Bali<span className="italic text-sun">Escape</span>.
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#destinasi" onClick={(e) => handleNavClick(e, '#destinasi')} className="text-sm uppercase tracking-widest font-medium hover:text-sun transition-colors">Destinasi</a>
          <a href="#paket" onClick={(e) => handleNavClick(e, '#paket')} className="text-sm uppercase tracking-widest font-medium hover:text-sun transition-colors">Paket</a>
          <a href="#cerita" onClick={(e) => handleNavClick(e, '#cerita')} className="text-sm uppercase tracking-widest font-medium hover:text-sun transition-colors">Cerita</a>
          <button className="bg-ink text-sand px-6 py-2 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-sun transition-colors">
            Pesan Sekarang
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50 p-2 -mr-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div 
          className={`fixed inset-0 bg-sand z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-300 ease-in-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          } md:hidden`}
        >
          <a href="#destinasi" onClick={(e) => handleNavClick(e, '#destinasi')} className="text-2xl font-serif hover:text-sun transition-colors">Destinasi</a>
          <a href="#paket" onClick={(e) => handleNavClick(e, '#paket')} className="text-2xl font-serif hover:text-sun transition-colors">Paket</a>
          <a href="#cerita" onClick={(e) => handleNavClick(e, '#cerita')} className="text-2xl font-serif hover:text-sun transition-colors">Cerita</a>
          <button className="bg-ink text-sand px-8 py-3 rounded-full text-lg font-serif mt-4 hover:bg-sun transition-colors">
            Pesan Sekarang
          </button>
        </div>
      </div>
    </nav>
  );
}
