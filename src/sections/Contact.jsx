import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Mail, MessageSquare, Bot } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Prevent default and show alert as this is a static site currently
    alert("Thanks for your message! This is a demo form.");
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Open for opportunities, collaborations, and discussions." 
        />
        
        <div className="grid md:grid-cols-5 gap-12 max-w-6xl mx-auto">
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 glass-card p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-textMain flex items-center gap-2">
                    <User size={16} className="text-primary"/> Name
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-white/50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-textMain flex items-center gap-2">
                    <Mail size={16} className="text-primary"/> Email
                  </label>
                  <input 
                    type="email" 
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    className="w-full bg-white/50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-textMain flex items-center gap-2">
                  <MessageSquare size={16} className="text-primary"/> Message
                </label>
                <textarea 
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-white/50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  placeholder="How can we work together?"
                />
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>

          {/* AI Chatbot Visual Element */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 relative"
          >
            <div className="glass-card h-full p-6 flex flex-col bg-gradient-to-br from-white/80 to-blue-50/80 border-t-4 border-t-primary">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-textMain">AI Assistant</h3>
                  <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
                  </p>
                </div>
              </div>
              
              <div className="flex-grow space-y-4 mb-4">
                <div className="bg-slate-100 rounded-2xl rounded-tl-none p-3 text-sm text-textMain max-w-[85%]">
                  Hello! I'm Fayaz's virtual assistant. How can I help you today?
                </div>
                <div className="bg-primary text-white rounded-2xl rounded-tr-none p-3 text-sm max-w-[85%] ml-auto">
                  Can I see his resume?
                </div>
                <div className="bg-slate-100 rounded-2xl rounded-tl-none p-3 text-sm text-textMain max-w-[85%]">
                  Sure! You can download his resume using the button in the navigation bar or the Hero section. He's a skilled Data Analyst!
                </div>
              </div>

              <div className="relative mt-auto">
                <input 
                  type="text" 
                  disabled
                  placeholder="Chat disabled in demo..." 
                  className="w-full bg-white border border-slate-200 rounded-full px-4 py-2 text-sm pr-10 cursor-not-allowed opacity-70"
                />
                <button disabled className="absolute right-2 top-1/2 -translate-y-1/2 text-primary p-1 cursor-not-allowed opacity-70">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
