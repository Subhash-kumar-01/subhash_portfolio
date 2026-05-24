import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Cloud, Container, GitBranch, Terminal, Server, Database, 
  Cpu, Shield, Boxes, Settings, Workflow, Bot
} from 'lucide-react';

const skillCategories = [
  {
    name: 'Cloud',
    color: 'primary',
    skills: [
      { name: 'AWS EC2', icon: Server },
      { name: 'S3', icon: Database },
      { name: 'IAM', icon: Shield },
      { name: 'Lambda', icon: Cpu },
      { name: 'VPC', icon: Cloud },
      { name: 'CloudWatch', icon: Settings },
    ],
  },
  {
    name: 'DevOps',
    color: 'secondary',
    skills: [
      { name: 'Docker', icon: Container },
      { name: 'Kubernetes', icon: Boxes },
      { name: 'Jenkins', icon: Workflow },
      { name: 'GitHub Actions', icon: GitBranch },
    ],
  },
  {
    name: 'IaC',
    color: 'accent',
    skills: [
      { name: 'Terraform', icon: Terminal },
      { name: 'Ansible', icon: Settings },
    ],
  },
  {
    name: 'AI & Automation',
    color: 'neon-purple',
    skills: [
      { name: 'Python', icon: Terminal },
      { name: 'AI APIs', icon: Bot },
      { name: 'Scripts', icon: Cpu },
    ],
  },
  {
    name: 'Virtualization',
    color: 'neon-green',
    skills: [
      { name: 'VMware', icon: Server },
      { name: 'Hyper-V', icon: Boxes },
    ],
  },
];

const getColorClasses = (color: string) => {
  const colorMap: Record<string, { bg: string; border: string; text: string; shadow: string }> = {
    primary: {
      bg: 'bg-primary/10',
      border: 'border-primary/30',
      text: 'text-primary',
      shadow: 'shadow-[0_0_20px_hsl(var(--primary)/0.3)]',
    },
    secondary: {
      bg: 'bg-secondary/10',
      border: 'border-secondary/30',
      text: 'text-secondary',
      shadow: 'shadow-[0_0_20px_hsl(var(--secondary)/0.3)]',
    },
    accent: {
      bg: 'bg-accent/10',
      border: 'border-accent/30',
      text: 'text-accent',
      shadow: 'shadow-[0_0_20px_hsl(var(--accent)/0.3)]',
    },
    'neon-purple': {
      bg: 'bg-neon-purple/10',
      border: 'border-neon-purple/30',
      text: 'text-neon-purple',
      shadow: 'shadow-[0_0_20px_hsl(var(--neon-purple)/0.3)]',
    },
    'neon-green': {
      bg: 'bg-neon-green/10',
      border: 'border-neon-green/30',
      text: 'text-neon-green',
      shadow: 'shadow-[0_0_20px_hsl(var(--neon-green)/0.3)]',
    },
  };
  return colorMap[color] || colorMap.primary;
};

const SkillCard = ({ 
  skill, 
  color, 
  index 
}: { 
  skill: { name: string; icon: React.ElementType }; 
  color: string;
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const colors = getColorClasses(color);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative p-4 rounded-xl cursor-pointer transition-all duration-300
        ${colors.bg} border ${colors.border}
        ${isHovered ? colors.shadow : ''}
        hover:scale-105 group
      `}
    >
      {/* Glow effect on hover */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 rounded-xl"
          style={{
            background: `radial-gradient(circle at center, hsl(var(--${color === 'primary' ? 'primary' : color}) / 0.1), transparent)`,
          }}
        />
      )}
      
      <div className="relative flex flex-col items-center gap-2">
        <skill.icon className={`w-8 h-8 ${colors.text} transition-transform group-hover:scale-110`} />
        <span className="text-sm font-medium text-foreground text-center">{skill.name}</span>
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-24 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 mb-4 text-sm font-mono text-secondary 
                         bg-secondary/10 rounded-full border border-secondary/30">
            Technical Arsenal
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-foreground">Skills & </span>
            <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building, deploying, and scaling cloud infrastructure
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <h3 className={`font-display text-xl font-semibold ${getColorClasses(category.color).text}`}>
                  {category.name}
                </h3>
                <div className={`flex-1 h-px ${getColorClasses(category.color).bg}`} />
              </div>

              {/* Skills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {category.skills.map((skill, index) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    color={category.color}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground text-sm font-mono">
            <span className="text-primary">+</span> Always learning new technologies
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
