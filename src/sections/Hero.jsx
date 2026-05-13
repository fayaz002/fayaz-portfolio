import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import ParticleBackground from '../components/ParticleBackground';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <ParticleBackground />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto glass-card p-10 md:p-16 relative"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary rounded-t-2xl" />
          
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-primary font-semibold tracking-wide uppercase mb-4"
          >
            Hello, I am
          </motion.h2>
          
          <motion.h1 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5, type: 'spring' }}
            className="text-5xl md:text-7xl font-bold text-textMain mb-6"
          >
            Mohammed <span className="text-gradient">Fayaz</span> M
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl text-textMuted font-light mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Detail-oriented <span className="font-semibold text-textMain">Data Analyst</span> & AI Enthusiast skilled in <span className="font-semibold text-textMain">Excel, SQL, and Power BI</span>. Extracting insights to inform decision-making in dynamic environments.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            <Link to="projects" smooth={true} duration={500} className="btn-primary flex items-center gap-2 cursor-pointer">
              View Projects <ArrowRight size={18} />
            </Link>
            <a href="/resume.pdf" download="Mohammed_Fayaz_Resume.pdf" className="btn-outline flex items-center gap-2">
              Download Resume <Download size={18} />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex justify-center gap-6"
          >
            <a href="https://github.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center text-textMain hover:text-primary hover:scale-110 transition-all shadow-sm">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center text-textMain hover:text-primary hover:scale-110 transition-all shadow-sm">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:fayazynku@gmail.com" className="w-12 h-12 rounded-full glass flex items-center justify-center text-textMain hover:text-primary hover:scale-110 transition-all shadow-sm">
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
