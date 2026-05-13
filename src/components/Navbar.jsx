import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, BrainCircuit } from 'lucide-react';
import { cn } from '../utils/cn';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Experience', to: 'experience' },
  { name: 'Contact', to: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <BrainCircuit className="w-8 h-8 text-primary group-hover:text-secondary transition-colors" />
          <span className="text-xl font-bold text-gradient">M. Fayaz</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              activeClass="text-primary font-semibold"
              className="text-textMain hover:text-primary cursor-pointer transition-colors text-sm uppercase tracking-wider"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="/resume.pdf"
            download="Mohammed_Fayaz_Resume.pdf"
            className="btn-primary text-sm py-2 px-6"
          >
            Resume
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-textMain"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full glass flex flex-col items-center py-6 gap-6 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              onClick={() => setIsOpen(false)}
              className="text-textMain hover:text-primary cursor-pointer transition-colors text-lg font-medium"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="/resume.pdf"
            download="Mohammed_Fayaz_Resume.pdf"
            className="btn-primary"
            onClick={() => setIsOpen(false)}
          >
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
