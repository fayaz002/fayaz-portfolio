import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-8 border-t border-slate-800">
      <div className="container mx-auto px-6 text-center">
        <p className="text-slate-400 text-sm mb-2 flex items-center justify-center gap-1">
          Designed and built with <Heart size={14} className="text-red-500 fill-red-500" /> by Mohammed Fayaz M
        </p>
        <p className="text-slate-500 text-xs">
          &copy; {new Date().getFullYear()} All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
