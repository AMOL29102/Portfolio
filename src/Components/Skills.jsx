import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Code2,
  Database,
  Server,
  Workflow,
  Cpu,
  Terminal,
  Box,
  Globe,
  Layers,
  ShieldCheck,
  Network,
  Repeat,
  Github,
  Radio,
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const skillGroups = [
  {
    category: 'Languages',
    skills: [
      { name: 'C++', LucideIcon: Code2 },
      { name: 'Java', LucideIcon: Code2 },
      { name: 'SQL', LucideIcon: Database },
      { name: 'HTML5', icon: '/images/html.png' },
      { name: 'CSS', icon: '/images/css.png' },
      { name: 'JavaScript', icon: '/images/javascript.png' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'Spring Boot', LucideIcon: Server },
      { name: 'JPOS', LucideIcon: Cpu },
      { name: 'Apache Airflow', LucideIcon: Workflow },
      { name: 'Solidity', icon: '/images/solidity.png' },
      { name: 'React.js', icon: '/images/react.png' },
      { name: 'Node', icon: '/images/node.png' },
      { name: 'Express', icon: '/images/express.png' },
    ],
  },
  {
    category: 'Database & Cloud',
    skills: [
      { name: 'MySQL', LucideIcon: Database },
      { name: 'PostgreSQL', icon: '/images/pg.png' },
      { name: 'MongoDB', icon: '/images/mongodb.png' },
      { name: 'Redis', LucideIcon: Layers },
      { name: 'AWS (EC2, S3, IAM, CloudWatch, AWS Batch)', icon: '/images/aws.png' },
    ],
  },
  {
    category: 'Tools & Practices',
    skills: [
      { name: 'Git', icon: '/images/git.png' },
      { name: 'GitHub', LucideIcon: Github },
      { name: 'Postman', icon: '/images/postman.png' },
      { name: 'Docker', LucideIcon: Box },
      { name: 'Shell Scripting', LucideIcon: Terminal },
      { name: 'REST APIs', LucideIcon: Globe },
      { name: 'Batch Processing', LucideIcon: Workflow },
      { name: 'Kafka', LucideIcon: Radio },
      { name: 'Multithreading', LucideIcon: Cpu },
      { name: 'Idempotency', LucideIcon: ShieldCheck },
      { name: 'System Design', LucideIcon: Network },
      { name: 'Agile/Scrum', LucideIcon: Repeat },
    ],
  },
];

function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const { isDarkMode } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        duration: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className={`min-h-screen py-20 ${isDarkMode ? '' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold text-center mb-16 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Skills</h2>
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className={`text-2xl font-semibold mb-6 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                {group.category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-8">
                {group.skills.map((skill) => {
                  const IconComponent = skill.LucideIcon;
                  return (
                    <motion.div
                      key={skill.name}
                      variants={itemVariants}
                      whileHover={{ scale: 1.1 }}
                      className="flex flex-col items-center"
                    >
                      <div className={`relative w-32 h-32 rounded-[20%] flex items-center justify-center text-4xl mb-4 transition-all ${
                        isDarkMode 
                          ? 'bg-gray-800 bg-opacity-50 border-2 border-blue-500 shadow-lg hover:shadow-blue-500/50' 
                          : 'bg-gray-100 bg-opacity-50 border-2 border-[#8fb6d6] shadow-md hover:shadow-lg hover:border-[#6c9ac6]'
                      }`}>
                        {skill.icon ? (
                          <img
                            src={skill.icon}
                            alt={`${skill.name} icon`}
                            className="w-16 h-16 object-contain"
                          />
                        ) : (
                          <IconComponent
                            aria-hidden="true"
                            className={`w-14 h-14 ${isDarkMode ? 'text-blue-400' : 'text-[#4a8dc9]'}`}
                          />
                        )}
                      </div>
                      <span className={`text-base md:text-lg font-medium text-center ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Skills;
