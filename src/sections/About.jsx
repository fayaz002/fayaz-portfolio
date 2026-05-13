import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Database, Lightbulb, Code, Target } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: <Database className="text-primary w-6 h-6" />, title: "Data Analytics", desc: "Extracting actionable insights from complex datasets." },
    { icon: <Lightbulb className="text-secondary w-6 h-6" />, title: "AI Enthusiast", desc: "Passionate about Artificial Intelligence and its real-world applications." },
    { icon: <Code className="text-primary w-6 h-6" />, title: "Problem Solver", desc: "Analytical thinking and attention to detail in dynamic environments." },
    { icon: <Target className="text-secondary w-6 h-6" />, title: "Goal-Oriented", desc: "Motivated candidate with strong communication skills." },
  ];

  return (
    <section id="about" className="py-24 bg-white/50 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="About Me" 
          subtitle="A brief introduction to who I am and what I do." 
        />
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-textMuted text-lg leading-relaxed"
          >
            <p>
              I am a detail-oriented and motivated <span className="font-semibold text-textMain">Data Analyst</span> candidate with a strong background in Excel and SQL. Currently pursuing my Bachelor of Computer Science in Engineering at Hindustan Institute of Technology and Science, specializing in Artificial Intelligence and Data Science.
            </p>
            <p>
              I am highly skilled in data cleaning, data visualization, and extracting meaningful insights from data. My interest lies in utilizing analytical skills to inform decision-making in a fast-paced, dynamic environment. 
            </p>
            <p>
              Beyond traditional analytics, I have a strong startup mindset and a deep interest in building intelligent, scalable solutions using modern technologies. I am constantly learning and adapting to new challenges.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="glass-card p-6 flex flex-col items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-textMain mb-2">{item.title}</h3>
                  <p className="text-sm text-textMuted">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
