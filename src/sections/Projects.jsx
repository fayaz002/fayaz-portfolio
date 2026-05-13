import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';

const projects = [
  {
    title: "AI Wildlife Monitoring System",
    description: "An AI-powered wildlife monitoring solution developed to detect, monitor and analyze wildlife activities using intelligent technologies. Focused on improving wildlife safety, tracking and environmental monitoring.",
    tags: ["Artificial Intelligence", "Python", "Data Analysis", "Computer Vision"],
    github: "https://github.com",
    demo: "#",
    color: "from-green-400 to-emerald-600"
  },
  {
    title: "Data Analytics Dashboard",
    description: "Built interactive dashboards using Power BI and Excel for business insights, visualization and performance tracking. Included KPI monitoring, data cleaning and reporting.",
    tags: ["Power BI", "Excel", "SQL", "Data Visualization"],
    github: "https://github.com",
    demo: "#",
    color: "from-blue-400 to-indigo-600"
  },
  {
    title: "Automation & Analytics System",
    description: "Developed workflow automation concepts and analytics systems to improve operational efficiency and reporting processes.",
    tags: ["Automation", "Python", "Analytics", "Workflows"],
    github: "https://github.com",
    demo: "#",
    color: "from-purple-400 to-pink-600"
  },
  {
    title: "Mobile Application Concepts",
    description: "Created mobile application concepts and projects focused on user-friendly design, functionality and scalable solutions.",
    tags: ["Mobile Dev", "Firebase", "UI/UX", "Scalable Apps"],
    github: "https://github.com",
    demo: "#",
    color: "from-orange-400 to-red-600"
  }
];

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group glass-card overflow-hidden flex flex-col h-full"
  >
    <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} />
    <div className="p-8 flex flex-col flex-grow">
      <h3 className="text-2xl font-bold text-textMain mb-3 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-textMuted mb-6 flex-grow leading-relaxed">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag, i) => (
          <span key={i} className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
            {tag}
          </span>
        ))}
      </div>
      
      <div className="flex gap-4 mt-auto">
        <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-textMain hover:text-primary transition-colors">
          <FaGithub size={18} /> Code
        </a>
        <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-textMain hover:text-primary transition-colors">
          <ExternalLink size={18} /> Live Demo
        </a>
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-white/50 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Showcasing my work in AI, Data Analytics, and Application Development." 
        />
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
