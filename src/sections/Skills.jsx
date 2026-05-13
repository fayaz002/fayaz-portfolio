import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

const skillsData = [
  { category: "Core Technical", skills: [
    { name: "MS Excel", level: 90 },
    { name: "SQL", level: 85 },
    { name: "Power BI", level: 80 },
    { name: "Python", level: 75 },
    { name: "Artificial Intelligence", level: 70 },
  ]},
  { category: "Tools & Development", skills: [
    { name: "Mobile App Development", level: 70 },
    { name: "Firebase", level: 65 },
    { name: "UI/UX Basics", level: 70 },
    { name: "Automation", level: 75 },
    { name: "GitHub", level: 80 },
  ]},
  { category: "Soft Skills", skills: [
    { name: "Analytical Thinking", level: 95 },
    { name: "Problem Solving", level: 90 },
    { name: "Attention to Detail", level: 95 },
    { name: "Communication Skills", level: 85 },
    { name: "Teamwork", level: 85 },
  ]}
];

const SkillBar = ({ name, level, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="mb-4"
  >
    <div className="flex justify-between mb-1">
      <span className="text-sm font-medium text-textMain">{name}</span>
      <span className="text-sm font-medium text-primary">{level}%</span>
    </div>
    <div className="w-full bg-slate-200 rounded-full h-2">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
      />
    </div>
  </motion.div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="My Skills" 
          subtitle="Technical expertise and interpersonal skills acquired through education and projects." 
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((group, groupIndex) => (
            <motion.div 
              key={groupIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: groupIndex * 0.2 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-bold text-textMain mb-6 border-b border-slate-200 pb-3">
                {group.category}
              </h3>
              <div>
                {group.skills.map((skill, index) => (
                  <SkillBar key={index} name={skill.name} level={skill.level} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
