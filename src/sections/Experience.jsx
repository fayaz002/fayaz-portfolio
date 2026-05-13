import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Experience & Education" 
          subtitle="My academic background and professional journey." 
        />
        
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Work Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-primary w-8 h-8" />
              <h3 className="text-2xl font-bold text-textMain">Work Experience</h3>
            </div>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-transparent">
              
              {/* Experience 1 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow shrink-0 z-10 ml-0 md:mx-auto">
                  <Briefcase size={16} />
                </div>
                <div className="glass-card w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 ml-4 md:ml-0 md:mr-4 group-odd:ml-4 group-odd:md:ml-4 group-even:mr-4 group-even:md:mr-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-lg text-textMain">Project Manager Intern</h4>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">Currently Working</span>
                  </div>
                  <h5 className="text-sm font-medium text-textMuted mb-4">ZynKU</h5>
                  <ul className="list-disc list-inside text-sm text-textMuted space-y-2">
                    <li>Leading cross-functional teams to deliver scalable solutions.</li>
                    <li>Managing project timelines, requirements, and execution processes.</li>
                    <li>Collaborating in a startup environment to build intelligent products.</li>
                  </ul>
                </div>
              </div>

              {/* Experience 2 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow shrink-0 z-10 ml-0 md:mx-auto">
                  <Briefcase size={16} />
                </div>
                <div className="glass-card w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 ml-4 md:ml-0 md:mr-4 group-odd:ml-4 group-odd:md:ml-4 group-even:mr-4 group-even:md:mr-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-lg text-textMain">Data Analyst</h4>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">January</span>
                  </div>
                  <h5 className="text-sm font-medium text-textMuted mb-4">Analytics Career Connect</h5>
                  <ul className="list-disc list-inside text-sm text-textMuted space-y-2">
                    <li>Learned and implemented real-world Data Analytics projects.</li>
                    <li>Analyzed sales records to identify business trends.</li>
                    <li>Created interactive dashboards using Pivot Tables and charts.</li>
                    <li>Extracted insights and provided key takeaways on how to increase performance.</li>
                  </ul>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-secondary w-8 h-8" />
              <h3 className="text-2xl font-bold text-textMain">Education</h3>
            </div>
            
            <div className="space-y-6">
              <div className="glass-card p-6 border-l-4 border-secondary">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg text-textMain">B.E. Computer Science</h4>
                  <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded-full whitespace-nowrap">Aug 2022 - May 2026</span>
                </div>
                <h5 className="text-sm font-medium text-textMuted mb-2">Hindustan Institute of Technology and Science</h5>
                <p className="text-sm text-textMuted">Specialization in Artificial Intelligence and Data Science. CGPA: 8.2 (up to 7th semester).</p>
              </div>

              <div className="glass-card p-6 border-l-4 border-slate-300">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg text-textMain">Higher Secondary</h4>
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full whitespace-nowrap">Jul 2021 - May 2022</span>
                </div>
                <h5 className="text-sm font-medium text-textMuted mb-2">Dharam Hinduja Matriculation Higher Secondary School</h5>
                <p className="text-sm text-textMuted">Percentage: 79.16%.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6 mt-12">
              <Award className="text-orange-500 w-8 h-8" />
              <h3 className="text-2xl font-bold text-textMain">Achievements & Focus</h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {['Problem-Solving Mindset', 'Fast Learner', 'Startup Collaboration', 'Analytical Thinking', 'Project Leadership'].map((badge, idx) => (
                <span key={idx} className="glass px-4 py-2 rounded-full text-sm font-medium text-slate-700 border border-slate-200">
                  {badge}
                </span>
              ))}
            </div>

          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Experience;
