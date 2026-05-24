import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, GitBranch, Cloud, Server, Lock, Zap } from 'lucide-react';

const projects = [
  {
    title: 'Multi-Cloud Infrastructure',
    description: 'Designed and deployed a multi-cloud architecture using AWS and GCP with Terraform, achieving 99.9% uptime.',
    problem: 'Client needed redundant infrastructure across cloud providers',
    solution: 'Implemented IaC with Terraform modules for consistent deployments',
    techStack: ['AWS', 'GCP', 'Terraform', 'CloudWatch'],
    impact: '99.9% uptime, 40% cost reduction',
    icon: Cloud,
    color: 'primary',
  },
  {
    title: 'Kubernetes CI/CD Pipeline',
    description: 'Built a complete CI/CD pipeline with GitHub Actions deploying to EKS with automated testing and rollbacks.',
    problem: 'Manual deployments causing delays and errors',
    solution: 'Automated pipeline with canary deployments and auto-rollback',
    techStack: ['Kubernetes', 'GitHub Actions', 'Docker', 'ArgoCD'],
    impact: '80% faster deployments, zero downtime releases',
    icon: GitBranch,
    color: 'secondary',
  },
  {
    title: 'Serverless API Platform',
    description: 'Developed a serverless API platform using AWS Lambda and API Gateway with auto-scaling capabilities.',
    problem: 'Scaling issues during traffic spikes',
    solution: 'Serverless architecture with Lambda and DynamoDB',
    techStack: ['Lambda', 'API Gateway', 'DynamoDB', 'Python'],
    impact: 'Handles 10K+ requests/sec, pay-per-use model',
    icon: Zap,
    color: 'accent',
  },
  {
    title: 'Security & Compliance Automation',
    description: 'Implemented automated security scanning and compliance checks across AWS infrastructure.',
    problem: 'Manual security audits were time-consuming',
    solution: 'Automated AWS Config rules and Security Hub integration',
    techStack: ['AWS Config', 'Security Hub', 'Lambda', 'SNS'],
    impact: '100% compliance coverage, real-time alerts',
    icon: Lock,
    color: 'neon-green',
  },
  {
    title: 'Container Orchestration Platform',
    description: 'Set up a production-grade Kubernetes cluster with monitoring, logging, and auto-scaling.',
    problem: 'Complex microservices needed orchestration',
    solution: 'EKS cluster with Prometheus, Grafana, and HPA',
    techStack: ['EKS', 'Prometheus', 'Grafana', 'Helm'],
    impact: '50% resource optimization, full observability',
    icon: Server,
    color: 'neon-purple',
  },
];

const getColorClasses = (color: string) => {
  const colorMap: Record<string, { border: string; text: string; bg: string; glow: string }> = {
    primary: {
      border: 'border-primary/30 hover:border-primary/60',
      text: 'text-primary',
      bg: 'bg-primary/10',
      glow: 'shadow-[0_0_30px_hsl(var(--primary)/0.3)]',
    },
    secondary: {
      border: 'border-secondary/30 hover:border-secondary/60',
      text: 'text-secondary',
      bg: 'bg-secondary/10',
      glow: 'shadow-[0_0_30px_hsl(var(--secondary)/0.3)]',
    },
    accent: {
      border: 'border-accent/30 hover:border-accent/60',
      text: 'text-accent',
      bg: 'bg-accent/10',
      glow: 'shadow-[0_0_30px_hsl(var(--accent)/0.3)]',
    },
    'neon-green': {
      border: 'border-neon-green/30 hover:border-neon-green/60',
      text: 'text-neon-green',
      bg: 'bg-neon-green/10',
      glow: 'shadow-[0_0_30px_hsl(var(--neon-green)/0.3)]',
    },
    'neon-purple': {
      border: 'border-neon-purple/30 hover:border-neon-purple/60',
      text: 'text-neon-purple',
      bg: 'bg-neon-purple/10',
      glow: 'shadow-[0_0_30px_hsl(var(--neon-purple)/0.3)]',
    },
  };
  return colorMap[color] || colorMap.primary;
};

const ProjectCard = ({ 
  project, 
  index 
}: { 
  project: typeof projects[0];
  index: number;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const colors = getColorClasses(project.color);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      onClick={() => setIsExpanded(!isExpanded)}
      className={`
        glass-card p-6 cursor-pointer transition-all duration-500
        border ${colors.border}
        ${isExpanded ? colors.glow : ''}
        hover:scale-[1.02]
      `}
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className={`p-3 rounded-xl ${colors.bg} ${colors.text}`}>
          <project.icon size={24} />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-xl font-semibold mb-1">{project.title}</h3>
          <p className="text-muted-foreground text-sm">{project.description}</p>
        </div>
        <ExternalLink className="text-muted-foreground hover:text-foreground transition-colors" size={20} />
      </div>

      {/* Expanded Content */}
      <motion.div
        initial={false}
        animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="pt-4 border-t border-border/50 space-y-4">
          <div>
            <h4 className="text-sm font-semibold text-primary mb-1">Problem</h4>
            <p className="text-muted-foreground text-sm">{project.problem}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-secondary mb-1">Solution</h4>
            <p className="text-muted-foreground text-sm">{project.solution}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-accent mb-1">Impact</h4>
            <p className="text-muted-foreground text-sm">{project.impact}</p>
          </div>
        </div>
      </motion.div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mt-4">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className={`px-2 py-1 text-xs font-mono rounded ${colors.bg} ${colors.text}`}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Click hint */}
      <p className="text-xs text-muted-foreground mt-4 text-center">
        {isExpanded ? 'Click to collapse' : 'Click for details'}
      </p>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="relative py-24 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 mb-4 text-sm font-mono text-accent 
                         bg-accent/10 rounded-full border border-accent/30">
            Portfolio
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-foreground">Featured </span>
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-world cloud solutions and infrastructure projects delivered to clients
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
