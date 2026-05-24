import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Briefcase, Rocket, Brain } from 'lucide-react';

const timelineItems = [
  {
    year: '2024',
    title: 'Started BCA Journey',
    description: 'Began pursuing Bachelor of Computer Applications at Galgotias University',
    icon: GraduationCap,
  },
  {
    year: '2025',
    title: 'Cloud Computing Focus',
    description: 'Specialized in AWS services and cloud architecture fundamentals',
    icon: Brain,
  },
  {
    year: '2026',
    title: 'DevOps & Automation',
    description: 'Mastered Docker, Kubernetes, and CI/CD pipeline development',
    icon: Rocket,
  },
  {
    year: 'Now',
    title: 'Projects',
    description: 'Working with real-world Projects on cloud infrastructure solutions',
    icon: Briefcase,
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 mb-4 text-sm font-mono text-primary 
                         bg-primary/10 rounded-full border border-primary/30">
            About Me
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Cloud Engineer</span>
            <span className="text-foreground"> & </span>
            <span className="text-secondary">Innovator</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Holographic Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            <div className="glass-card p-8 relative overflow-hidden">
              {/* Glow effect */}
              <div 
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-30"
                style={{ background: 'hsl(var(--neon-purple))' }}
              />
              <div 
                className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full blur-3xl opacity-30"
                style={{ background: 'hsl(var(--neon-cyan))' }}
              />
              
              {/* Avatar placeholder */}
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 
                              border border-primary/30 flex items-center justify-center
                              shadow-[0_0_30px_hsl(var(--primary)/0.3)]">
                  <span className="font-display text-4xl font-bold gradient-text">SK</span>
                </div>
                {/* Status indicator */}
                <div className="absolute bottom-2 right-1/3 w-4 h-4 rounded-full bg-accent 
                              border-2 border-background animate-pulse
                              shadow-[0_0_10px_hsl(var(--accent))]" />
              </div>

              <h3 className="font-display text-2xl font-bold text-center mb-2">
                Subhash Kumar
              </h3>
              <p className="text-primary text-center font-mono text-sm mb-6">
                @GalgotiasUniversity
              </p>

              <div className="space-y-4 text-muted-foreground relative z-10">
                <p>
                  I'm a passionate <span className="text-primary">Cloud Computing</span> & 
                  <span className="text-secondary"> DevOps</span> enthusiast currently pursuing 
                  my BCA at Galgotias University with a specialization in Cloud Computing & Virtualization.
                </p>
                <p>
                  My journey involves building <span className="text-accent">scalable systems</span>, 
                  automating infrastructure, and integrating <span className="text-secondary">AI solutions</span> 
                  to solve real-world problems.
                </p>
                <p>
                  I've had the privilege of working with <span className="text-primary">multiple clients</span>, 
                  delivering production-ready cloud solutions that drive business value.
                </p>
              </div>

              {/* Tech badges */}
              <div className="flex flex-wrap gap-2 mt-6">
                {['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Python'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono rounded-full 
                             bg-primary/10 text-primary border border-primary/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="relative"
          >
            <div className="space-y-8">
              {timelineItems.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.15 }}
                  className="relative pl-12 md:pl-16"
                >
                  {/* Timeline line */}
                  {index < timelineItems.length - 1 && (
                    <div className="absolute left-5 md:left-7 top-12 w-0.5 h-full bg-gradient-to-b from-primary/50 to-transparent" />
                  )}
                  
                  {/* Icon */}
                  <div className="absolute left-0 w-10 h-10 md:w-14 md:h-14 rounded-xl 
                                bg-primary/10 border border-primary/30 
                                flex items-center justify-center
                                shadow-[0_0_20px_hsl(var(--primary)/0.2)]">
                    <item.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="glass-card p-4 md:p-6 hover:neon-border-cyan transition-all duration-300">
                    <span className="text-primary font-mono text-sm">{item.year}</span>
                    <h4 className="font-display text-lg font-semibold mt-1 mb-2">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
